import '@servicenow/sdk/global'
import { ApplicationMenu, Record, UiPage } from '@servicenow/sdk/core'
import page from '../client/index.html'

UiPage({
    $id: Now.ID['outageiq-page'],
    endpoint: 'x_snc_outageiq_home.do',
    description: 'OutageIQ NOC workspace (React)',
    category: 'general',
    html: page,
    direct: true,
})

const menu = ApplicationMenu({
    $id: Now.ID['outageiq-workspace-menu'],
    title: 'OutageIQ Workspace',
    active: true,
})

Record({
    $id: Now.ID['outageiq-workspace-module'],
    table: 'sys_app_module',
    data: {
        title: 'NOC Command Centre',
        application: menu,
        link_type: 'DIRECT',
        query: 'x_snc_outageiq_home.do',
        active: true,
        order: 100,
    },
})
