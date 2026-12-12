// An app install merges two same-named Outage reference lists. This restores the 1-column one.
var APP = '9d424e32e1f013107f44a0ea1d8b0fa8';
var el = new GlideRecord('sys_ui_list_element');
if (!el.get('abff8b81b94513107f44c8f7a769b9f4') || el.getValue('list_id') !== '27ff8781b94513107f44c8f7a769b97b') {
    gs.info('RESTORE: column is not on the 10-column list, nothing changed');
} else {
    if (!new GlideRecord('sys_ui_list').get('1bff8b81b94513107f44c8f7a769b9f1')) {
        var list = new GlideRecord('sys_ui_list');
        list.initialize();
        list.setNewGuidValue('1bff8b81b94513107f44c8f7a769b9f1');
        list.setValue('name', 'x_snc_outageiq_outage');
        list.setValue('view', '09f22e33292103107f44f3a98c182477');
        list.setValue('sys_domain', 'global');
        list.setValue('sys_scope', APP);
        list.setValue('sys_package', APP);
        list.setValue('sys_name', 'x_snc_outageiq_outage');
        list.setValue('sys_update_name', 'sys_ui_list_x_snc_outageiq_outage_sys_ref_list');
        list.setWorkflow(false);
        list.insert();
    }
    if (new GlideRecord('sys_ui_list').get('1bff8b81b94513107f44c8f7a769b9f1')) {
        el.setValue('list_id', '1bff8b81b94513107f44c8f7a769b9f1');
        el.setWorkflow(false);
        gs.info('RESTORE: ' + (el.update() ? 'done' : 'column update failed'));
    } else {
        gs.info('RESTORE: could not recreate the list');
    }
}
