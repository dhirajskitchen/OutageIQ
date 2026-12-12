import '@servicenow/sdk/global'
import { BusinessRule, CrossScopePrivilege, RestApi, ScriptInclude } from '@servicenow/sdk/core'

ScriptInclude({
    $id: Now.ID['outage-api-service'],
    name: 'OutageApiService',
    description: 'Backend for the OutageIQ React workspace',
    script: Now.include('../server/OutageApiService.js'),
    accessibleFrom: 'package_private',
    active: true,
})

RestApi({
    $id: Now.ID['workspace-api'],
    name: 'OutageIQ Workspace API',
    serviceId: 'workspace',
    routes: [
        { $id: Now.ID['route-session'], name: 'Session', method: 'GET', path: '/session', script: "(function process(request, response) { new OutageApiService().handle('session', request, response); })(request, response);" },
        { $id: Now.ID['route-queue'], name: 'Queue', method: 'GET', path: '/queue', script: "(function process(request, response) { new OutageApiService().handle('queue', request, response); })(request, response);" },
        { $id: Now.ID['route-history'], name: 'History', method: 'GET', path: '/history', script: "(function process(request, response) { new OutageApiService().handle('history', request, response); })(request, response);" },
        { $id: Now.ID['route-simulate'], name: 'Simulate', method: 'POST', path: '/simulate', script: "(function process(request, response) { new OutageApiService().handle('simulate', request, response); })(request, response);" },
        { $id: Now.ID['route-workspace'], name: 'Workspace', method: 'GET', path: '/outages/{id}', script: "(function process(request, response) { new OutageApiService().handle('workspace', request, response); })(request, response);" },
        { $id: Now.ID['route-action'], name: 'Action', method: 'POST', path: '/outages/{id}/{action}', script: "(function process(request, response) { new OutageApiService().handle('action', request, response); })(request, response);" },
    ],
})

// Creates the recovery task on approval (from the UI or the approval Flow) and keeps the care status current.
BusinessRule({
    $id: Now.ID['outage-approval-rule'],
    name: 'OutageIQ approval and care status',
    table: 'x_snc_outageiq_outage',
    when: 'after',
    action: ['update'],
    active: true,
    script: `(function executeRule(current, previous) {
    var api = new OutageApiService();
    if (current.approval_state.changesTo('approved')) {
        api.ensureTask(current.getUniqueValue());
    }
    if (current.approval_state.changesTo('approved') || current.status.changes() || current.etr_point.changes()) {
        api.publishCare(current.getUniqueValue());
    }
})(current, previous);`,
})

CrossScopePrivilege({
    $id: Now.ID['priv-incident-write'],
    operation: 'write',
    status: 'allowed',
    targetName: 'incident',
    targetScope: 'global',
    targetType: 'sys_db_object',
})

CrossScopePrivilege({
    $id: Now.ID['priv-approval-read'],
    operation: 'read',
    status: 'allowed',
    targetName: 'sysapproval_approver',
    targetScope: 'global',
    targetType: 'sys_db_object',
})

CrossScopePrivilege({
    $id: Now.ID['priv-approval-write'],
    operation: 'write',
    status: 'allowed',
    targetName: 'sysapproval_approver',
    targetScope: 'global',
    targetType: 'sys_db_object',
})
