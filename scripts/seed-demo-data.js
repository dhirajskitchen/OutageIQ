// Demo data for OutageIQ. Run in the app scope:
//   npx now-sdk exec --scope x_snc_outageiq --file scripts/seed-demo-data.js --auth dev
//
// Creates three open cases at different workflow stages, each on its own part of the network.
// Priority, ETR, SLA exposure and recovery scores are calculated by the app's services.
// Nothing is deleted. Safe to re-run: a case is created again only once it has been resolved.
// All names, customers, coordinates and scores are fictitious demo values.
(function () {
    var P = 'x_snc_outageiq_';
    var api = new OutageApiService();
    var run = new GlideDateTime().getValue().replace(/[^0-9]/g, '').substring(4, 12); // MMDDhhmm

    function find(table, field, value) {
        var gr = new GlideRecord(table);
        gr.addQuery(field, value);
        gr.setLimit(1);
        gr.query();
        return gr.next() ? gr : null;
    }

    function ensure(table, keyField, values) {
        var existing = find(P + table, keyField, values[keyField]);
        if (existing) return existing.getUniqueValue();
        var gr = new GlideRecord(P + table);
        gr.initialize();
        for (var field in values) gr.setValue(field, values[field]);
        var id = gr.insert();
        if (!id) throw new Error('Could not create ' + table + ' ' + values[keyField]);
        return String(id);
    }

    function ago(minutes) {
        var time = new GlideDateTime();
        time.addSeconds(-minutes * 60);
        return time.getValue();
    }

    function after(start, minutes) {
        var time = new GlideDateTime(start);
        time.addSeconds(minutes * 60);
        return time.getValue();
    }

    function update(gr, values) {
        for (var field in values) gr.setValue(field, values[field]);
        if (!gr.update()) throw new Error('Update failed on ' + gr.getTableName());
    }

    // The fibre-cut simulator reuses fixed event IDs. Once its outage is resolved, rename
    // that run so "Simulate Fibre Cut" can raise a new incident. History is kept.
    function freeSimulator() {
        var key = 'CHN-FIB-07A-DEMO-001';
        var outage = find(P + 'outage', 'correlation_key', key);
        if (!outage) return gs.info('SEED simulator already free');
        if (outage.getValue('status') !== 'resolved') return gs.info('SEED simulator case still open, left as is');

        var incident = new GlideRecord('incident');
        if (incident.get(outage.getValue('native_incident'))) update(incident, { correlation_id: key + '-R' + run });

        var event = new GlideRecord(P + 'network_event');
        event.addQuery('correlation_key', key);
        event.query();
        while (event.next()) {
            update(event, { event_id: event.getValue('event_id') + '-R' + run, correlation_key: key + '-R' + run });
        }
        update(outage, { correlation_key: key + '-R' + run });
        gs.info('SEED simulator freed; previous run kept as ' + key + '-R' + run);
    }

    var CASES = [
        {
            key: 'DEMO-ADY-FIBRE', stage: 'pending_approval', minutesAgo: 70, region: 'Chennai South',
            cause: 'Fibre Cut', title: 'Adyar fibre cut - Adyar and Thiruvanmiyur sites down',
            confidence: 78, fallback: 180,
            aggregation: ['AGG-CHN-11', 'Adyar Aggregation Node'],
            root: ['FIB-CHN-11A', 'Adyar Fibre Span', 'fibre_span', 'loss_of_signal'],
            sites: [
                ['CHN-ADY-04', 'Adyar', '13.0012', '80.2565', '600020', 'critical', [['4g', 900], ['5g', 750], ['4g', 650]]],
                ['CHN-TVM-05', 'Thiruvanmiyur', '12.9830', '80.2594', '600041', 'high', [['4g', 800], ['4g', 600]]]
            ],
            customers: [
                { code: 'CUST-DEMO-101', name: 'Coastline Health Network', tier: 'platinum', charge: 350000,
                    target: 2, rate: 5, cap: 30, site: 'CHN-ADY-04', service: 'Coastline Emergency Line', criticality: 'critical', circuit: 'CKT-CH-1101' },
                { code: 'CUST-DEMO-102', name: 'Marina Retail Group', tier: 'gold', charge: 180000,
                    target: 8, rate: 3, cap: 20, site: 'CHN-TVM-05', service: 'Marina Store Connectivity', criticality: 'high', circuit: 'CKT-MR-1102' }
            ],
            options: [
                ['A', 'dispatch', [100, 100, 80, 60], 150, 30, 'Demo input: field splice of the Adyar fibre span restores both sites.'],
                ['B', 'reroute', [50, 70, 85, 100], 45, 15, 'Demo input: partial reroute over the backup ring restores priority traffic only.']
            ]
        },
        {
            key: 'DEMO-TBM-POWER', stage: 'in_progress', minutesAgo: 115, region: 'Chennai South',
            cause: 'Power Failure', title: 'Tambaram power failure - Tambaram and Selaiyur sites down',
            confidence: 72, fallback: 240,
            aggregation: ['AGG-CHN-21', 'Tambaram Aggregation Node'],
            root: ['RTR-CHN-21', 'Tambaram Edge Router', 'router', 'link_down'],
            sites: [
                ['CHN-TBM-06', 'Tambaram', '12.9249', '80.1000', '600045', 'high', [['4g', 1100], ['4g', 850]]],
                ['CHN-SEL-07', 'Selaiyur', '12.9181', '80.1420', '600073', 'medium', [['4g', 700], ['5g', 450]]]
            ],
            customers: [
                { code: 'CUST-DEMO-201', name: 'Southgate Manufacturing', tier: 'gold', charge: 220000,
                    target: 3, rate: 4, cap: 25, site: 'CHN-TBM-06', service: 'Southgate Plant Link', criticality: 'high', circuit: 'CKT-SG-2101' },
                { code: 'CUST-DEMO-202', name: 'Lakeview Institute', tier: 'silver', charge: 90000,
                    target: 12, rate: 2, cap: 15, site: 'CHN-SEL-07', service: 'Lakeview Campus Network', criticality: 'medium', circuit: 'CKT-LV-2102' }
            ],
            options: [
                ['A', 'dispatch', [90, 95, 85, 65], 240, 45, 'Demo input: field engineer connects a portable generator and replaces the failed rectifier.'],
                ['B', 'reroute', [45, 40, 70, 90], 60, 20, 'Demo input: reroute helps transit traffic only; unpowered cells stay down.']
            ]
        },
        {
            key: 'DEMO-ANN-EQUIP', stage: 'investigating', minutesAgo: 25, region: 'Chennai North',
            cause: 'Equipment Failure', title: 'Anna Nagar eNodeB equipment failure',
            confidence: 65, fallback: 120,
            aggregation: ['AGG-CHN-31', 'Anna Nagar Aggregation Node'],
            root: ['RTR-CHN-31', 'Anna Nagar Cell Site Router', 'router', 'node_unreachable'],
            sites: [
                ['CHN-ANN-08', 'Anna Nagar', '13.0850', '80.2101', '600040', 'high', [['4g', 650], ['5g', 550]]]
            ],
            customers: [
                { code: 'CUST-DEMO-301', name: 'Northpark Media', tier: 'silver', charge: 75000,
                    target: 8, rate: 2, cap: 10, site: 'CHN-ANN-08', service: 'Northpark Studio Link', criticality: 'medium', circuit: 'CKT-NP-3101' }
            ],
            options: [
                ['A', 'dispatch', [95, 100, 75, 60], 120, 30, 'Demo input: replace the failed router card on site.'],
                ['B', 'reroute', [55, 45, 70, 95], 30, 10, 'Demo input: neighbouring cells absorb part of the traffic.']
            ]
        }
    ];

    function network(c) {
        var aggregation = ensure('network_element', 'element_id', {
            element_id: c.aggregation[0], name: c.aggregation[1], element_type: 'aggregation_node', status: 'operational'
        });
        var root = ensure('network_element', 'element_id', {
            element_id: c.root[0], name: c.root[1], element_type: c.root[2], status: 'down', upstream_element: aggregation
        });
        var sites = {};
        var nodes = [];
        for (var i = 0; i < c.sites.length; i++) {
            var s = c.sites[i];
            var suffix = s[0].substring(4);
            sites[s[0]] = ensure('site', 'site_code', {
                site_code: s[0], name: s[1], latitude: s[2], longitude: s[3], pincode: s[4],
                criticality: s[5], site_type: 'urban', region: c.region, status: 'down'
            });
            var node = ensure('network_element', 'element_id', {
                element_id: 'ENB-CHN-' + suffix, name: s[1] + ' eNodeB', element_type: 'enodeb',
                status: 'down', site: sites[s[0]], upstream_element: root
            });
            nodes.push(node);
            for (var j = 0; j < s[6].length; j++) {
                ensure('cell', 'cell_id', {
                    cell_id: 'CELL-' + suffix + '-0' + (j + 1), site: sites[s[0]], network_element: node,
                    technology: s[6][j][0], subscriber_count: s[6][j][1], status: 'down'
                });
            }
        }

        var year = new GlideDateTime().getValue().substring(0, 4);
        for (var k = 0; k < c.customers.length; k++) {
            var u = c.customers[k];
            var customer = ensure('enterprise_customer', 'customer_code', {
                customer_code: u.code, name: u.name, tier: u.tier, monthly_recurring_charge: u.charge,
                region: c.region, active: true
            });
            ensure('sla_contract', 'customer', {
                customer: customer, target_hours: u.target, credit_rate_percent: u.rate, credit_cap_percent: u.cap,
                effective_from: year + '-01-01', effective_to: (Number(year) + 1) + '-12-31'
            });
            var service = ensure('service', 'service_code', {
                service_code: u.code.replace('CUST', 'SVC'), name: u.service, customer: customer, site: sites[u.site],
                service_type: 'enterprise_connectivity', criticality: u.criticality, status: 'down'
            });
            ensure('circuit', 'circuit_id', {
                circuit_id: u.circuit, customer: customer, service: service, primary_element: root,
                a_end_site: sites[u.site], z_end_site: sites[c.sites[0][0]], status: 'down'
            });
        }
        return { aggregation: aggregation, root: root, nodes: nodes };
    }

    function openCase(c) {
        var existing = new GlideRecord(P + 'outage');
        existing.addQuery('correlation_key', 'STARTSWITH', c.key);
        existing.addQuery('status', '!=', 'resolved');
        existing.query();
        if (existing.next()) return gs.info('SEED ' + c.key + ' already open: ' + existing.getValue('outage_number'));

        var net = network(c);
        var key = c.key + '-' + run;
        var start = ago(c.minutesAgo);
        var group = find('sys_user_group', 'name', 'NOC Engineers');

        var incident = new GlideRecord('incident');
        incident.initialize();
        incident.setValue('short_description', c.title);
        incident.setValue('description', 'OutageIQ demo data (simulated network). Root element: ' + c.root[0] + '.');
        incident.setValue('impact', '1');
        incident.setValue('urgency', '1');
        if (group) incident.setValue('assignment_group', group.getUniqueValue());
        incident.setValue('correlation_id', key);
        var incidentId = incident.insert();
        if (!incidentId) throw new Error('Incident was not created');
        incident.get(incidentId);
        var number = incident.getValue('number');

        var outage = new GlideRecord(P + 'outage');
        outage.initialize();
        outage.setValue('outage_number', 'OUT-' + number);
        outage.setValue('native_incident', incidentId);
        outage.setValue('root_element', net.root);
        outage.setValue('start_time', start);
        outage.setValue('cause', c.cause);
        outage.setValue('region', c.region);
        outage.setValue('status', 'detected');
        outage.setValue('correlation_key', key);
        outage.setValue('alarms_cleared', false);
        outage.setValue('service_test_passed', false);
        var id = outage.insert();
        if (!id) throw new Error('Outage was not created');
        id = String(id);

        var alarms = [[net.aggregation, 'link_down', 'major'], [net.root, c.root[3], 'critical']];
        for (var n = 0; n < net.nodes.length; n++) alarms.push([net.nodes[n], 'node_unreachable', 'major']);
        for (var i = 0; i < alarms.length; i++) {
            var event = new GlideRecord(P + 'network_event');
            event.initialize();
            event.setValue('event_id', 'EVT-' + key + '-0' + (i + 1));
            event.setValue('source_element', alarms[i][0]);
            event.setValue('alarm_type', alarms[i][1]);
            event.setValue('severity', alarms[i][2]);
            event.setValue('event_time', after(start, i));
            event.setValue('correlation_key', key);
            event.setValue('native_incident', incidentId);
            event.setValue('outage', id);
            event.setValue('state', 'correlated');
            if (!event.insert()) throw new Error('Alarm was not created');
        }

        api.action(id, 'investigate', {});
        api.action(id, 'calculate-etr', { confidence: c.confidence, fallback_minutes: c.fallback });

        for (var o = 0; o < c.options.length; o++) {
            var option = c.options[o];
            var record = new GlideRecord(P + 'recovery_option');
            record.initialize();
            record.setValue('outage', id);
            record.setValue('option_code', option[0]);
            record.setValue('option_type', option[1]);
            record.setValue('feasible', true);
            record.setValue('business_score', option[2][0]);
            record.setValue('restoration_score', option[2][1]);
            record.setValue('confidence_score', option[2][2]);
            record.setValue('speed_score', option[2][3]);
            record.setValue('etr_lower', after(start, option[3] - option[4]));
            record.setValue('etr_upper', after(start, option[3] + option[4]));
            record.setValue('evidence', option[5]);
            record.setValue('recommendation_state', 'not_evaluated');
            if (!record.insert()) throw new Error('Recovery option was not created');
        }

        if (c.stage === 'pending_approval' || c.stage === 'in_progress') {
            api.action(id, 'submit-approval', {});
        } else {
            api.action(id, 'evaluate', {});
        }

        if (c.stage === 'in_progress') {
            api.action(id, 'decide', { decision: 'approved', comment: 'Approved for the demo scenario.' });
            api.ensureTask(id);
            var task = find(P + 'recovery_task', 'outage', id);
            if (!task) throw new Error('Recovery task was not created');
            var tasks = new OutageTaskService();
            var steps = ['accepted', 'in_progress'];
            for (var s = 0; s < steps.length; s++) {
                var moved = tasks.transitionTask(task.getUniqueValue(), steps[s]);
                if (!moved.ok) throw new Error(moved.message);
            }
            api.action(id, 'task-note', { task_id: task.getUniqueValue(), note: 'On site. Generator connected; checking the rectifier.' });
        }
        gs.info('SEED ' + c.key + ' created: ' + number + ' (' + c.stage + ')');
    }

    try {
        freeSimulator();
    } catch (e) {
        gs.error('SEED simulator: ' + (e.message || e));
    }
    for (var i = 0; i < CASES.length; i++) {
        try {
            openCase(CASES[i]);
        } catch (e) {
            gs.error('SEED ' + CASES[i].key + ' failed: ' + (e.message || e));
        }
    }

    var queue = api.queue();
    for (var q = 0; q < queue.incidents.length; q++) {
        var row = queue.incidents[q];
        gs.info('SEED queue ' + row.incident_number + ' P' + row.priority + ' ' + row.status + ' sites=' + row.site_count +
            ' customers=' + row.customer_count + ' subscribers=' + row.subscriber_count + ' slaRisk=' + row.sla_at_risk);
    }
})();
