var OutageApiService = Class.create();

/**
 * Backend for the React workspace. Numbers (impact, SLA, priority, ETR, scores)
 * come from the existing OutageIQ services; the browser only displays them.
 */
OutageApiService.prototype = {

    initialize: function () {
        this.P = 'x_snc_outageiq_';
        // Demo prototype policy (build plan 3.1) - validate with mentor.
        this.POLICY = { material_subscriber_threshold: 1000, critical_sla_tier: 'platinum' };
        this.WEIGHTS = { business: 40, restoration: 25, confidence: 20, speed: 15 };
        this.CORRELATION_KEY = 'CHN-FIB-07A-DEMO-001';
    },

    // ---------------------------------------------------------------- routing

    handle: function (route, request, response) {
        try {
            var id = request.pathParams.id;
            if (id && !/^[0-9a-f]{32}$/i.test(id)) {
                this._fail(400, 'Invalid outage id.');
            }
            var result;
            if (route === 'session') result = this.session();
            else {
                this._requirePersona();
                if (route === 'queue') result = this.queue();
                else if (route === 'history') result = this.history();
                else if (route === 'workspace') result = this.workspace(id);
                else if (route === 'simulate') result = this.simulate();
                else if (route === 'action') {
                    result = this.action(id, request.pathParams.action, (request.body && request.body.data) || {});
                }
            }
            response.setStatus(200);
            response.setBody(result);
        } catch (e) {
            var message = String((e && e.message) || e);
            var status = (e && e.httpStatus) || (/unauthori|access denied/i.test(message) ? 403 : 400);
            gs.error('OutageIQ API ' + route + ': ' + message);
            response.setStatus(status);
            response.setBody({ ok: false, message: message });
        }
    },

    _fail: function (status, message) {
        var error = new Error(message);
        error.httpStatus = status;
        throw error;
    },

    _has: function (role) {
        return gs.hasRole('x_snc_outageiq.' + role) || gs.hasRole('x_snc_outageiq.admin');
    },

    _isNoc: function () {
        return this._has('noc_engineer') || this._has('noc_lead');
    },

    _requirePersona: function () {
        if (!this._isNoc() && !this._has('field_engineer') && !this._has('care_agent')) {
            this._fail(403, 'Access denied. An OutageIQ role is required.');
        }
    },

    _requireNoc: function () {
        if (!this._isNoc()) this._fail(403, 'Permission denied. NOC Engineer or NOC Lead role required.');
    },

    session: function () {
        var noc = this._isNoc();
        return {
            user_id: gs.getUserID(),
            user_name: gs.getUserDisplayName(),
            permissions: {
                access: noc || this._has('field_engineer') || this._has('care_agent'),
                noc: noc,
                approve: this._has('noc_lead'),
                field: this._has('field_engineer'),
                care: this._has('care_agent')
            }
        };
    },

    // ---------------------------------------------------------------- queue

    queue: function () {
        var rows = this._isNoc() ? this._nocQueue() : this._basicQueue();
        var p1 = 0;
        var risk = 0;
        for (var i = 0; i < rows.length; i++) {
            if (rows[i].priority === '1') p1++;
            if (rows[i].sla_at_risk === true) risk++;
        }
        rows.sort(function (a, b) {
            var pa = Number(a.priority) || 9;
            var pb = Number(b.priority) || 9;
            if (pa !== pb) return pa - pb;
            var ra = a.sla_at_risk === true ? 0 : 1;
            var rb = b.sla_at_risk === true ? 0 : 1;
            if (ra !== rb) return ra - rb;
            return String(a.start_time || '') < String(b.start_time || '') ? -1 : 1; // oldest first
        });
        return {
            incidents: rows,
            kpis: {
                open: rows.length,
                p1: p1,
                sla_at_risk: this._isNoc() ? risk : null,
                mttr: this._mttr()
            },
            map: this._isNoc() ? this._siteMap(rows) : null,
            generated_at: this._now()
        };
    },

    _nocQueue: function () {
        var data = new OutageWorkspaceDataService().getIncidentQueue();
        if (!data.success) this._fail(403, data.message);
        var rows = data.incidents;
        for (var i = 0; i < rows.length; i++) {
            var gr = new GlideRecord(this.P + 'outage');
            if (gr.get(rows[i].outage_sys_id)) {
                rows[i].number = gr.getValue('number');
                rows[i].cause = gr.getValue('cause');
            }
            rows[i].service_count = null;
            try {
                rows[i].service_count = new BlastRadiusService().calculate(rows[i].outage_sys_id).service_count;
            } catch (e) {
                gs.warn('OutageIQ queue impact unavailable: ' + e);
            }
        }
        return rows;
    },

    _basicQueue: function () {
        var rows = [];
        var gr = new GlideRecordSecure(this.P + 'outage');
        gr.addQuery('status', '!=', 'resolved');
        gr.query();
        while (gr.next()) {
            rows.push({
                outage_sys_id: gr.getUniqueValue(),
                number: gr.getValue('number'),
                outage_number: gr.getValue('outage_number') || gr.getValue('number'),
                incident_number: gr.getDisplayValue('native_incident'),
                priority: gr.getValue('priority'),
                priority_reasons: this._json(gr.getValue('priority_reasons')),
                root_element: gr.getDisplayValue('root_element'),
                cause: gr.getValue('cause'),
                status: gr.getValue('status'),
                start_time: gr.getValue('start_time'),
                sla_at_risk: null,
                site_count: null,
                service_count: null,
                customer_count: null,
                subscriber_count: null
            });
        }
        return rows;
    },

    _mttr: function () {
        var gr = new GlideRecord(this.P + 'outage');
        gr.addQuery('status', 'resolved');
        gr.addNotNullQuery('start_time');
        gr.addNotNullQuery('actual_restore_time');
        gr.query();
        var count = 0;
        var total = 0;
        while (gr.next()) {
            var minutes = this._minutes(gr.getValue('start_time'), gr.getValue('actual_restore_time'));
            if (minutes > 0) {
                count++;
                total += minutes;
            }
        }
        return { count: count, minutes: count ? Math.round(total / count) : null };
    },

    history: function () {
        var rows = [];
        var gr = new GlideRecordSecure(this.P + 'outage');
        gr.addQuery('status', 'resolved');
        gr.orderByDesc('start_time');
        gr.setLimit(100);
        gr.query();
        while (gr.next()) {
            var start = gr.getValue('start_time');
            var end = gr.getValue('actual_restore_time');
            rows.push({
                outage_sys_id: gr.getUniqueValue(),
                outage_number: gr.getValue('outage_number') || gr.getValue('number'),
                region: gr.getValue('region'),
                cause: gr.getValue('cause'),
                start_time: start,
                actual_restore_time: end,
                duration_minutes: start && end ? this._minutes(start, end) : null,
                historical: String(gr.getValue('outage_number') || '').indexOf('HIST-') === 0
            });
        }
        return { outages: rows, mttr: this._mttr(), generated_at: this._now() };
    },

    // ---------------------------------------------------------------- workspace

    workspace: function (outageId) {
        if (!this._isNoc()) return this._limitedWorkspace(outageId);

        var data = new OutageWorkspaceDataService().getWorkspaceData(outageId);
        if (!data.success) this._fail(404, data.message);

        var gr = new GlideRecord(this.P + 'outage');
        gr.get(outageId);
        data.outage.number = gr.getValue('number');
        data.outage.updated_on = gr.getValue('sys_updated_on');
        data.customer_care = this._care(gr.getValue('care_status'));
        data.impact_detail = this._impactDetail(data.impact);
        data.sla_view = this._slaView(gr, data.impact, data.sla_assessments);
        this._decorateOptions(data.recovery.options);
        data.approval.detail = this._approvalDetail(gr);
        data.verification.active_alarms = this._activeAlarms(outageId);
        data.verification.block_reasons = this._blockReasons(gr);
        data.verification.resolution_allowed =
            data.verification.block_reasons.length === 0 && gr.getValue('status') !== 'resolved';
        data.site_map = this._siteMap([{
            outage_sys_id: outageId,
            incident_number: data.outage.number,
            priority: gr.getValue('priority'),
            resolved: gr.getValue('status') === 'resolved'
        }]);
        data.weights = this.WEIGHTS;
        return data;
    },

    _limitedWorkspace: function (outageId) {
        var gr = new GlideRecordSecure(this.P + 'outage');
        if (!gr.get(outageId)) this._fail(404, 'Outage not found or access denied.');
        var tasks = [];
        if (this._has('field_engineer')) {
            var service = new OutageWorkspaceDataService();
            tasks = service._getTasks(outageId);
        }
        return {
            success: true,
            limited: true,
            outage: {
                sys_id: gr.getUniqueValue(),
                number: gr.getValue('number'),
                outage_number: gr.getValue('outage_number') || gr.getValue('number'),
                root_element: gr.getDisplayValue('root_element'),
                region: gr.getValue('region'),
                cause: gr.getValue('cause'),
                start_time: gr.getValue('start_time'),
                status: gr.getValue('status'),
                updated_on: gr.getValue('sys_updated_on')
            },
            incident: null,
            priority: { value: gr.getValue('priority'), reasons: this._json(gr.getValue('priority_reasons')) },
            etr: {
                available: !!gr.getValue('etr_point'),
                point: gr.getValue('etr_point'),
                lower: gr.getValue('etr_lower'),
                upper: gr.getValue('etr_upper')
            },
            recovery_tasks: tasks,
            customer_care: this._care(gr.getValue('care_status')),
            generated_at: this._now()
        };
    },

    _lookup: function (table, id) {
        var gr = new GlideRecord(this.P + table);
        return id && gr.get(id) ? gr : null;
    },

    // Positions come from the Site record; weights come from the blast-radius calculation.
    // A cell shared by two outages is counted once.
    _siteMap: function (outages) {
        var sites = {};
        var counted = {};
        for (var i = 0; i < outages.length; i++) {
            var outage = outages[i];
            var impact;
            try {
                impact = new BlastRadiusService().calculate(outage.outage_sys_id);
            } catch (e) {
                gs.warn('OutageIQ map impact unavailable: ' + e);
                continue;
            }
            for (var j = 0; j < impact.sites.length; j++) {
                var id = impact.sites[j].sys_id;
                if (!sites[id]) sites[id] = this._mapSite(impact.sites[j]);
                sites[id].outages.push({
                    outage_sys_id: outage.outage_sys_id,
                    label: outage.incident_number || outage.outage_number || outage.number,
                    priority: outage.priority
                });
                if (!outage.resolved) sites[id].active_alarms += this._siteAlarms(outage.outage_sys_id, id);
            }
            for (var k = 0; k < impact.cells.length; k++) {
                var cell = impact.cells[k];
                if (!sites[cell.site] || counted[cell.sys_id]) continue;
                counted[cell.sys_id] = true;
                sites[cell.site].cells++;
                sites[cell.site].subscribers += cell.subscriber_count;
                if (outage.resolved) sites[cell.site].resolved = true;
            }
        }
        var list = [];
        for (var key in sites) list.push(sites[key]);
        return list;
    },

    _mapSite: function (site) {
        var gr = this._lookup('site', site.sys_id);
        var lat = gr ? parseFloat(gr.getValue('latitude')) : NaN;
        var lon = gr ? parseFloat(gr.getValue('longitude')) : NaN;
        var valid = Math.abs(lat) <= 90 && Math.abs(lon) <= 180;
        return {
            sys_id: site.sys_id,
            name: site.name,
            site_code: site.site_code,
            latitude: valid ? lat : null,
            longitude: valid ? lon : null,
            subscribers: 0,
            cells: 0,
            active_alarms: 0,
            resolved: false,
            outages: []
        };
    },

    _siteAlarms: function (outageId, siteId) {
        var gr = new GlideRecord(this.P + 'network_event');
        gr.addQuery('outage', outageId);
        gr.addQuery('network_element.site', siteId);
        gr.addQuery('state', '!=', 'cleared');
        gr.query();
        var count = 0;
        while (gr.next()) count++;
        return count;
    },

    // Groups the blast-radius payload by site and customer for display.
    _impactDetail: function (impact) {
        if (!impact || !impact.success) return null;
        var i, j, gr;

        var chain = [];
        var seen = {};
        gr = this._lookup('network_element', impact.root_element.sys_id);
        while (gr && gr.getValue('upstream_element') && !seen[gr.getValue('upstream_element')]) {
            seen[gr.getValue('upstream_element')] = true;
            gr = this._lookup('network_element', gr.getValue('upstream_element'));
            if (gr) chain.unshift(this._element(gr, 'upstream'));
        }
        var downstream = [];
        for (i = 0; i < impact.network_elements.length; i++) {
            gr = this._lookup('network_element', impact.network_elements[i].sys_id);
            if (!gr) continue;
            if (impact.network_elements[i].sys_id === impact.root_element.sys_id) {
                chain.push(this._element(gr, 'root'));
            } else {
                downstream.push(this._element(gr, 'affected'));
            }
        }

        var customerName = {};
        for (i = 0; i < impact.customers.length; i++) {
            customerName[impact.customers[i].sys_id] = impact.customers[i].name;
        }

        var sites = [];
        for (i = 0; i < impact.sites.length; i++) {
            var site = impact.sites[i];
            var entry = { name: site.name, site_code: site.site_code, subscribers: 0, cells: [], services: [] };
            for (j = 0; j < impact.cells.length; j++) {
                var cell = impact.cells[j];
                if (cell.site !== site.sys_id) continue;
                var cellGr = this._lookup('cell', cell.sys_id);
                entry.subscribers += cell.subscriber_count;
                entry.cells.push({
                    cell_id: cell.cell_id,
                    technology: cellGr ? cellGr.getDisplayValue('technology') : '',
                    subscribers: cell.subscriber_count
                });
            }
            for (j = 0; j < impact.services.length; j++) {
                var service = impact.services[j];
                if (service.site !== site.sys_id) continue;
                entry.services.push({
                    name: service.name,
                    criticality: service.criticality,
                    customer: customerName[service.customer] || null
                });
            }
            sites.push(entry);
        }

        var customers = [];
        for (i = 0; i < impact.customers.length; i++) {
            var customer = impact.customers[i];
            var row = { sys_id: customer.sys_id, name: customer.name, tier: customer.tier, circuits: [], services: [] };
            for (j = 0; j < impact.circuits.length; j++) {
                if (impact.circuits[j].customer === customer.sys_id) row.circuits.push(impact.circuits[j].circuit_id);
            }
            for (j = 0; j < impact.services.length; j++) {
                if (impact.services[j].customer === customer.sys_id) row.services.push(impact.services[j].name);
            }
            customers.push(row);
        }

        var critical = [];
        for (i = 0; i < impact.services.length; i++) {
            if (impact.services[i].criticality === 'critical') critical.push(impact.services[i].name);
        }

        return { chain: chain, downstream: downstream, sites: sites, customers: customers, critical_services: critical };
    },

    _element: function (gr, role) {
        return {
            element_id: gr.getValue('element_id'),
            name: gr.getValue('name'),
            type: gr.getDisplayValue('element_type'),
            site: gr.getDisplayValue('site'),
            role: role
        };
    },

    // One row per affected customer: contract terms plus the stored assessment.
    _slaView: function (outage, impact, assessments) {
        if (!impact || !impact.success) return [];
        var rows = [];
        for (var i = 0; i < impact.customers.length; i++) {
            var customer = impact.customers[i];
            var row = { customer: customer.name, tier: customer.tier, assessed: false };
            var contract = new GlideRecord(this.P + 'sla_contract');
            contract.addQuery('customer', customer.sys_id);
            contract.orderByDesc('effective_from');
            contract.setLimit(1);
            contract.query();
            if (contract.next()) {
                row.target_hours = Number(contract.getValue('target_hours'));
                row.credit_rate_percent = Number(contract.getValue('credit_rate_percent'));
                row.credit_cap_percent = Number(contract.getValue('credit_cap_percent'));
                for (var j = 0; j < assessments.length; j++) {
                    if (assessments[j].contract_sys_id !== contract.getUniqueValue()) continue;
                    var a = assessments[j];
                    row.assessed = true;
                    row.projected_duration = a.projected_duration;
                    row.actual_duration = a.actual_duration;
                    row.at_risk = a.at_risk;
                    row.breach = a.breach;
                    row.credit_amount = a.actual_duration === null ? null : a.credit_amount;
                    row.calculated_at = a.calculation_timestamp;
                }
            }
            rows.push(row);
        }
        return rows;
    },

    _decorateOptions: function (options) {
        for (var i = 0; i < options.length; i++) {
            var o = options[i];
            o.contributions = {};
            for (var key in this.WEIGHTS) {
                var score = o[key + '_score'];
                o.contributions[key] = score === null ? null : Math.round(score * this.WEIGHTS[key]) / 100;
            }
        }
    },

    _approvalDetail: function (outage) {
        var detail = { requested_action: this._optionName(outage.getValue('selected_option')), approvals: [] };
        try {
            var gr = new GlideRecord('sysapproval_approver');
            gr.addQuery('document_id', outage.getUniqueValue());
            gr.orderByDesc('sys_created_on');
            gr.setLimit(10);
            gr.query();
            while (gr.next()) {
                detail.approvals.push({
                    approver: gr.getDisplayValue('approver'),
                    state: gr.getValue('state'),
                    updated_on: gr.getValue('sys_updated_on'),
                    comments: gr.getValue('comments') || ''
                });
            }
        } catch (e) {
            gs.warn('OutageIQ approval records unavailable: ' + e);
        }
        return detail;
    },

    // ---------------------------------------------------------------- actions

    simulate: function () {
        this._requireNoc();
        var simulated = new OutageEventSimulator().simulateFibreCut();
        var correlated = new OutageCorrelationService().correlate(this.CORRELATION_KEY);
        var warnings = [];
        var outage = this._lookup('outage', correlated.outage_sys_id);
        if (outage && outage.getValue('status') !== 'resolved') {
            this._reassess(correlated.outage_sys_id, warnings);
        }
        return {
            ok: true,
            outage_sys_id: correlated.outage_sys_id,
            incident_number: correlated.incident_number,
            events_created: simulated.created,
            reused_existing: !correlated.created,
            resolved: !!outage && outage.getValue('status') === 'resolved',
            warnings: warnings
        };
    },

    _reassess: function (outageId, warnings) {
        try {
            new OutagePriorityService().calculateForOutage(outageId, this.POLICY);
        } catch (e) {
            warnings.push('Priority/SLA not recalculated: ' + (e.message || e));
        }
    },

    action: function (outageId, name, body) {
        var outage = this._lookup('outage', outageId);
        if (!outage) this._fail(404, 'Outage not found.');

        if (name === 'task-note') return this._taskNote(outage, body);

        this._requireNoc();
        if (outage.getValue('status') === 'resolved') this._fail(409, 'This outage is resolved and read-only.');

        var handlers = {
            'investigate': this._investigate,
            'assess': this._assess,
            'calculate-etr': this._calculateEtr,
            'revise-etr': this._reviseEtr,
            'demo-options': this._demoOptions,
            'evaluate': this._evaluate,
            'submit-approval': this._submit,
            'decide': this._decide,
            'create-task': this._retryTask,
            'clear-alarms': this._clearAlarms,
            'service-test': this._serviceTest,
            'resolve': this._resolve
        };
        if (!handlers.hasOwnProperty(name)) this._fail(404, 'Unknown action.');
        var result = handlers[name].call(this, outage, body) || {};
        result.ok = true;
        return result;
    },

    _investigate: function (outage) {
        if (outage.getValue('status') !== 'detected') this._fail(409, 'Investigation has already started.');
        outage.setValue('status', 'investigating');
        this._save(outage);
        return { message: 'Investigation started.' };
    },

    _assess: function (outage) {
        var result = new OutagePriorityService().calculateForOutage(outage.getUniqueValue(), this.POLICY);
        return { message: 'Priority ' + result.priority_label + ' and SLA exposure recalculated.' };
    },

    _calculateEtr: function (outage, body) {
        var result = new OutageETRService().calculateAndSave(
            outage.getUniqueValue(), body.fallback_minutes, body.confidence);
        if (!result.success) this._fail(400, result.errors.join(' '));
        var warnings = [];
        this._reassess(outage.getUniqueValue(), warnings);
        return { message: 'ETR calculated (' + result.method + ').', warnings: warnings };
    },

    _reviseEtr: function (outage, body) {
        var reason = String(body.reason || '').trim();
        if (!reason) this._fail(400, 'A field update reason is required.');
        if (!body.etr) this._fail(400, 'A revised restoration time is required.');
        var point = new GlideDateTime(body.etr);
        var start = new GlideDateTime(outage.getValue('start_time'));
        if (point.getNumericValue() <= start.getNumericValue()) {
            this._fail(400, 'The revised ETR must be after the outage start.');
        }
        var spread = Math.max(0, Number(body.spread_minutes) || 0);
        var lower = new GlideDateTime(point);
        var upper = new GlideDateTime(point);
        lower.addSeconds(-spread * 60);
        upper.addSeconds(spread * 60);
        outage.setValue('etr_point', point.getValue());
        outage.setValue('etr_lower', lower.getValue());
        outage.setValue('etr_upper', upper.getValue());
        outage.setValue('etr_method', ('field_update: ' + reason).substring(0, 200));
        outage.setValue('etr_calculated_at', this._now());
        this._save(outage);
        var warnings = [];
        this._incidentNote(outage, 'ETR revised to ' + point.getDisplayValue() + '. Field update: ' + reason, warnings);
        this._reassess(outage.getUniqueValue(), warnings);
        return { message: 'ETR revised.', warnings: warnings };
    },

    // Demo inputs from build plan 3.2. Component scores only; totals are calculated by the decision service.
    _demoOptions: function (outage) {
        var existing = new GlideRecord(this.P + 'recovery_option');
        existing.addQuery('outage', outage.getUniqueValue());
        existing.query();
        if (existing.hasNext()) this._fail(409, 'Recovery options already exist for this outage.');

        var options = [
            { code: 'A', type: 'dispatch', scores: [100, 100, 80, 60], minutes: 150, spread: 30,
                evidence: 'Demo input: field splice of FIB-CHN-07A restores all affected eNodeBs.' },
            { code: 'B', type: 'reroute', scores: [40, 80, 90, 100], minutes: 45, spread: 15,
                evidence: 'Demo input: partial traffic reroute over backup transmission.' }
        ];
        for (var i = 0; i < options.length; i++) {
            var o = options[i];
            var gr = new GlideRecord(this.P + 'recovery_option');
            gr.initialize();
            gr.setValue('outage', outage.getUniqueValue());
            gr.setValue('option_code', o.code);
            gr.setValue('option_type', o.type);
            gr.setValue('feasible', true);
            gr.setValue('business_score', o.scores[0]);
            gr.setValue('restoration_score', o.scores[1]);
            gr.setValue('confidence_score', o.scores[2]);
            gr.setValue('speed_score', o.scores[3]);
            gr.setValue('evidence', o.evidence);
            gr.setValue('recommendation_state', 'not_evaluated');
            var lower = new GlideDateTime(outage.getValue('start_time'));
            lower.addSeconds((o.minutes - o.spread) * 60);
            var upper = new GlideDateTime(outage.getValue('start_time'));
            upper.addSeconds((o.minutes + o.spread) * 60);
            gr.setValue('etr_lower', lower.getValue());
            gr.setValue('etr_upper', upper.getValue());
            if (!gr.insert()) this._fail(400, 'Could not create option ' + o.code + '.');
        }
        return { message: 'Demo options A and B created. Run Evaluate to score them.' };
    },

    _requireOpenDecision: function (outage) {
        var state = outage.getValue('approval_state');
        if (state === 'requested' || state === 'approved') {
            this._fail(409, 'The decision is locked: approval is ' + state + '.');
        }
    },

    _evaluate: function (outage) {
        this._requireOpenDecision(outage);
        var id = outage.getUniqueValue();
        var result = new OutageRecoveryDecisionService().evaluateAndRecommend(id);
        if (!result.success) this._fail(400, result.errors.join(' '));
        if (!result.processed) this._fail(409, 'There are no recovery options to evaluate.');

        var fresh = this._lookup('outage', id);
        var snapshot = result.decision_snapshot;
        snapshot.ranked_options = result.ranked_options;
        var stored = fresh.getValue('decision_explanation') || '';
        var previous = this._json(fresh.getValue('score_snapshot'));
        var changed = !previous || previous.selected_option_id !== snapshot.selected_option_id;
        // Keep an AI-written explanation unless the recommendation changed.
        if (!stored || changed || stored.indexOf('Rule-based:') === 0) {
            fresh.setValue('decision_explanation', this._explain(result));
        }
        fresh.setValue('score_snapshot', JSON.stringify(snapshot).substring(0, 4000));
        fresh.setValue('weights_version', snapshot.weights_version);
        this._save(fresh);
        return { message: result.recommended_option_id ?
            'Option ' + result.recommended_option_code + ' is recommended.' : snapshot.explanation };
    },

    _optionName: function (optionId) {
        var option = this._lookup('recovery_option', optionId);
        return option ? 'Option ' + option.getValue('option_code') + ' (' + option.getDisplayValue('option_type') + ')' : '';
    },

    _explain: function (result) {
        var ranked = result.ranked_options;
        if (!ranked.length) return 'Rule-based: ' + result.decision_snapshot.explanation;
        var winner = this._lookup('recovery_option', ranked[0].option_id);
        var text = 'Rule-based: option ' + ranked[0].option_code + ' (' + ranked[0].option_type +
            ') ranks first with a weighted score of ' + ranked[0].total_score + '.';
        if (ranked.length > 1) {
            var other = this._lookup('recovery_option', ranked[1].option_id);
            var labels = { business: 'Business/SLA', restoration: 'Restoration', confidence: 'Confidence', speed: 'Speed' };
            var ahead = [];
            var behind = [];
            for (var key in labels) {
                var a = Number(winner.getValue(key + '_score'));
                var b = Number(other.getValue(key + '_score'));
                if (a > b) ahead.push(labels[key] + ' (' + a + ' vs ' + b + ')');
                if (a < b) behind.push(labels[key] + ' (' + a + ' vs ' + b + ')');
            }
            text += ' Next is option ' + ranked[1].option_code + ' at ' + ranked[1].total_score + '.';
            if (ahead.length) text += ' It leads on ' + ahead.join(', ') + '.';
            if (behind.length) text += ' Trade-off: it trails on ' + behind.join(', ') + '.';
        }
        return text;
    },

    _submit: function (outage) {
        this._requireOpenDecision(outage);
        this._evaluate(outage);
        var fresh = this._lookup('outage', outage.getUniqueValue());
        if (!fresh.getValue('selected_option')) {
            this._fail(409, 'No feasible option with sufficient evidence to submit.');
        }
        fresh.setValue('approval_state', 'requested');
        fresh.setValue('status', 'pending_approval');
        // Journal fields must be assigned directly: setValue() silently drops the entry here.
        fresh.approval_history = 'Approval requested by ' + gs.getUserDisplayName() +
            ' for ' + this._optionName(fresh.getValue('selected_option')) + '.';
        this._save(fresh);
        return { message: 'Submitted to the NOC Lead for approval.' };
    },

    _decide: function (outage, body) {
        if (!this._has('noc_lead')) this._fail(403, 'Permission denied. Only a NOC Lead can approve or reject.');
        if (outage.getValue('approval_state') !== 'requested') this._fail(409, 'No approval is pending.');
        var decision = body.decision;
        if (decision !== 'approved' && decision !== 'rejected') this._fail(400, 'Decision must be approved or rejected.');
        var comment = String(body.comment || '').trim();
        if (decision === 'rejected' && !comment) this._fail(400, 'A rejection reason is required.');

        var warnings = [];
        var note = 'Recovery ' + decision + ' by ' + gs.getUserDisplayName() + (comment ? ': ' + comment : '.');

        // If the Flow has raised native approval records, answer them and let the Flow apply the outcome.
        var pending = this._pendingApprovals(outage.getUniqueValue());
        if (pending.total) {
            if (!pending.mine) this._fail(403, 'You are not an assigned approver for this request.');
            pending.mine.setValue('state', decision);
            if (comment) pending.mine.setValue('comments', comment);
            if (!pending.mine.update()) this._fail(409, 'The approval record could not be updated.');
            this._incidentNote(outage, note, warnings);
            return { message: 'Decision sent to the approval flow. State updates in a few seconds.', warnings: warnings };
        }

        outage.setValue('approval_state', decision);
        outage.setValue('status', decision);
        outage.approval_history = note;
        this._save(outage);
        if (decision === 'approved') {
            var option = this._lookup('recovery_option', outage.getValue('selected_option'));
            if (option) {
                option.setValue('recommendation_state', 'approved');
                option.update();
            }
        }
        this._incidentNote(outage, note, warnings);
        return { message: decision === 'approved' ? 'Approved. Recovery task created.' : 'Rejected. No task was created.',
            warnings: warnings };
    },

    _pendingApprovals: function (outageId) {
        var found = { total: 0, mine: null };
        try {
            var gr = new GlideRecord('sysapproval_approver');
            gr.addQuery('document_id', outageId);
            gr.addQuery('state', 'requested');
            gr.query();
            while (gr.next()) {
                found.total++;
                if (!found.mine && gr.getValue('approver') === gs.getUserID()) {
                    found.mine = new GlideRecord('sysapproval_approver');
                    found.mine.get(gr.getUniqueValue());
                }
            }
        } catch (e) {
            gs.warn('OutageIQ approval lookup failed: ' + e);
        }
        return found;
    },

    // Called by the business rule when approval_state changes to approved.
    ensureTask: function (outageId) {
        var outage = this._lookup('outage', outageId);
        if (!outage || outage.getValue('approval_state') !== 'approved') return null;
        var optionId = outage.getValue('selected_option');

        var existing = new GlideRecord(this.P + 'recovery_task');
        existing.addQuery('outage', outageId);
        existing.addQuery('task_state', '!=', 'cancelled');
        existing.setLimit(1);
        existing.query();
        if (existing.next()) return existing.getUniqueValue();

        var option = this._lookup('recovery_option', optionId);
        var reroute = option && option.getValue('option_type') === 'reroute';

        var task = new GlideRecord(this.P + 'recovery_task');
        task.initialize();
        task.setValue('outage', outageId);
        task.setValue('option', optionId);
        task.setValue('task_state', 'assigned');
        task.setValue('required_skill', reroute ? 'Transmission rerouting' : 'Fibre splicing');
        task.setValue('short_description', (reroute ? 'Reroute traffic' : 'Dispatch field repair') +
            ' - ' + (outage.getDisplayValue('root_element') || outage.getValue('number')));
        try {
            var impact = new BlastRadiusService().calculate(outageId);
            if (impact.sites.length) task.setValue('site', impact.sites[0].sys_id);
            task.setValue('description', 'Impact: ' + impact.site_count + ' sites, ' +
                impact.subscriber_count + ' subscribers. ETR: ' + (outage.getDisplayValue('etr_point') || 'not estimated'));
        } catch (e) {
            gs.warn('OutageIQ task impact unavailable: ' + e);
        }

        var group = new GlideRecord('sys_user_group');
        if (group.get('name', 'Field Engineers')) {
            task.setValue('assignment_group', group.getUniqueValue());
            var member = new GlideRecord('sys_user_grmember');
            member.addQuery('group', group.getUniqueValue());
            member.addQuery('user.active', true);
            member.setLimit(1);
            member.query();
            if (member.next()) task.setValue('assigned_to', member.getValue('user'));
        }

        var taskId = task.insert();
        if (taskId) {
            var record = this._lookup('outage', outageId);
            record.setValue('current_task', taskId);
            record.update();
        } else {
            gs.error('OutageIQ could not create the recovery task for ' + outageId);
        }
        return taskId;
    },

    _retryTask: function (outage) {
        if (outage.getValue('approval_state') !== 'approved') this._fail(409, 'Recovery is not approved.');
        if (!this.ensureTask(outage.getUniqueValue())) this._fail(400, 'The task could not be created.');
        return { message: 'Recovery task ready.' };
    },

    _taskNote: function (outage, body) {
        var note = String(body.note || '').trim();
        if (!note) this._fail(400, 'Enter a work note.');
        var task = new GlideRecordSecure(this.P + 'recovery_task');
        if (!task.get(body.task_id) || task.getValue('outage') !== outage.getUniqueValue()) {
            this._fail(404, 'Task not found or you have no access.');
        }
        if (!task.canWrite()) this._fail(403, 'Only the assigned field engineer can add work notes.');
        task.work_notes = note;
        if (!task.update()) this._fail(403, 'The work note was not saved.');
        return { ok: true, message: 'Work note added.' };
    },

    // ---------------------------------------------------------------- verification

    _activeAlarms: function (outageId) {
        var gr = new GlideRecord(this.P + 'network_event');
        gr.addQuery('outage', outageId);
        gr.addQuery('state', '!=', 'cleared');
        gr.query();
        var count = 0;
        while (gr.next()) count++;
        return count;
    },

    _completedTask: function (outageId) {
        var gr = new GlideRecord(this.P + 'recovery_task');
        gr.addQuery('outage', outageId);
        gr.addQuery('task_state', 'completed');
        gr.setLimit(1);
        gr.query();
        return gr.hasNext();
    },

    _blockReasons: function (outage) {
        var reasons = [];
        if (!this._completedTask(outage.getUniqueValue())) reasons.push('Field task is not complete');
        var active = this._activeAlarms(outage.getUniqueValue());
        if (active) reasons.push('Alarms still active (' + active + ')');
        if (outage.getValue('service_test_passed') !== '1') reasons.push('Service test has not passed');
        return reasons;
    },

    _requireCompletedTask: function (outage) {
        if (!this._completedTask(outage.getUniqueValue())) {
            this._fail(409, 'Complete the recovery task before verification.');
        }
    },

    // Simulated restoration signal: marks the correlated alarms cleared.
    _clearAlarms: function (outage) {
        this._requireCompletedTask(outage);
        var gr = new GlideRecord(this.P + 'network_event');
        gr.addQuery('outage', outage.getUniqueValue());
        gr.addQuery('state', '!=', 'cleared');
        gr.query();
        while (gr.next()) {
            gr.setValue('state', 'cleared');
            gr.update();
        }
        outage.setValue('alarms_cleared', this._activeAlarms(outage.getUniqueValue()) === 0);
        this._save(outage);
        return { message: 'Alarm clearance recorded.' };
    },

    _serviceTest: function (outage, body) {
        this._requireCompletedTask(outage);
        var passed = body.passed === true || body.passed === 'true';
        outage.setValue('service_test_passed', passed);
        this._save(outage);
        var warnings = [];
        this._incidentNote(outage, 'Service test ' + (passed ? 'passed' : 'failed') + ', recorded by ' +
            gs.getUserDisplayName() + '.', warnings);
        return { message: 'Service test recorded as ' + (passed ? 'passed.' : 'failed.'), warnings: warnings };
    },

    _resolve: function (outage, body) {
        var reasons = this._blockReasons(outage);
        if (reasons.length) this._fail(409, 'Resolution blocked: ' + reasons.join('; ') + '.');

        var restored = new GlideDateTime(body.restored_at || this._now());
        if (restored.getNumericValue() < new GlideDateTime(outage.getValue('start_time')).getNumericValue()) {
            this._fail(400, 'Restoration time cannot be before the outage start.');
        }
        outage.setValue('alarms_cleared', true);
        outage.setValue('verified_by', gs.getUserID());
        outage.setValue('verified_at', this._now());
        outage.setValue('actual_restore_time', restored.getValue());
        outage.setValue('status', 'resolved');
        this._save(outage);

        var warnings = [];
        try {
            new SLAAssessmentService().assessOutage(outage.getUniqueValue());
        } catch (e) {
            warnings.push('Final SLA outcome not calculated: ' + (e.message || e));
        }
        this._resolveIncident(outage, warnings);
        return { message: 'Outage verified and resolved.', warnings: warnings };
    },

    _resolveIncident: function (outage, warnings) {
        try {
            var incident = new GlideRecord('incident');
            if (!incident.get(outage.getValue('native_incident'))) return;
            var code = new GlideRecord('sys_choice');
            code.addQuery('name', 'incident');
            code.addQuery('element', 'close_code');
            code.addQuery('inactive', false);
            code.orderBy('sequence');
            code.setLimit(1);
            code.query();
            if (code.next()) incident.setValue('close_code', code.getValue('value'));
            incident.setValue('close_notes', 'Restoration verified in OutageIQ: alarms cleared and service test passed.');
            incident.setValue('state', '6');
            if (!incident.update()) warnings.push('The native Incident was not resolved. Resolve it manually.');
        } catch (e) {
            warnings.push('The native Incident was not resolved: ' + (e.message || e));
        }
    },

    // ---------------------------------------------------------------- care status

    // Latest approved message, built from the Outage record (flow F3).
    publishCare: function (outageId) {
        var outage = this._lookup('outage', outageId);
        if (!outage || outage.getValue('approval_state') !== 'approved') return;
        var status = outage.getValue('status');
        var message = status === 'resolved' ?
            'Service has been restored and verified.' :
            status === 'pending_verification' ?
                'Repair work is complete. We are verifying service restoration.' :
                status === 'recovery_in_progress' ?
                    'Our engineers are working on restoring service.' :
                    'A recovery plan has been approved.';
        outage.setValue('care_status', JSON.stringify({
            message: message,
            etr: status === 'resolved' ? '' : outage.getValue('etr_point') || '',
            restored_at: outage.getValue('actual_restore_time') || '',
            updated_at: this._now()
        }));
        outage.update();
    },

    _care: function (value) {
        if (!value) return null;
        var parsed = this._json(value);
        return typeof parsed === 'string' ? { message: parsed } : parsed;
    },

    // ---------------------------------------------------------------- helpers

    _incidentNote: function (outage, note, warnings) {
        try {
            var incident = new GlideRecord('incident');
            if (!incident.get(outage.getValue('native_incident'))) return;
            incident.work_notes = note;
            if (!incident.update()) warnings.push('Incident work note was not saved.');
        } catch (e) {
            warnings.push('Incident work note was not saved.');
        }
    },

    _save: function (gr) {
        if (!gr.update()) this._fail(409, 'The record update was not saved.');
    },

    _now: function () {
        return new GlideDateTime().getValue();
    },

    _minutes: function (start, end) {
        return Math.round((new GlideDateTime(end).getNumericValue() -
            new GlideDateTime(start).getNumericValue()) / 60000);
    },

    _json: function (value) {
        if (!value) return null;
        try {
            return JSON.parse(value);
        } catch (e) {
            return value;
        }
    },

    type: 'OutageApiService'
};
