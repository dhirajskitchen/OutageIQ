// Run once: npx now-sdk exec --scope x_snc_outageiq --file scripts/set-site-coordinates.js --auth dev
// Demo values (approximate Chennai locality centres), not surveyed tower positions.
// Only fills Site records that have no coordinates yet.
(function () {
    var COORDINATES = {
        'CHN-VEL-01': ['12.9815', '80.2180'],
        'CHN-TAR-02': ['12.9863', '80.2432'],
        'CHN-GUI-03': ['13.0067', '80.2206']
    };
    for (var code in COORDINATES) {
        var site = new GlideRecord('x_snc_outageiq_site');
        if (!site.get('site_code', code)) {
            gs.info('Site not found: ' + code);
        } else if (site.getValue('latitude') || site.getValue('longitude')) {
            gs.info('Kept existing coordinates: ' + code);
        } else {
            site.setValue('latitude', COORDINATES[code][0]);
            site.setValue('longitude', COORDINATES[code][1]);
            gs.info((site.update() ? 'Set ' : 'Failed to set ') + code);
        }
    }
})();
