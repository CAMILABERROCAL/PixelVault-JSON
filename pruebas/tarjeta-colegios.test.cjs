const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const core = require('../web/js/colegios-core.js');

const { colegios } = JSON.parse(fs.readFileSync('web/datos/colegios.json', 'utf8'));
const app = fs.readFileSync('web/js/app.js', 'utf8');
const html = fs.readFileSync('web/index.html', 'utf8');

test('telefonoVisible da formato a celulares y fijos de Lima', () => {
    assert.equal(core.telefonoVisible('952380771'), '952 380 771');
    assert.equal(core.telefonoVisible('017304555'), '(01) 7304555');
});

test('telefonoVisible rechaza vacíos y valores no numéricos', () => {
    for (const malo of [null, undefined, '', 'abc', '12', '95238077a', '"><script>']) {
        assert.equal(core.telefonoVisible(malo), '', `debía rechazar ${malo}`);
    }
});

test('rutaMapa construye el enlace de indicaciones para todos los colegios', () => {
    for (const c of colegios) {
        const ruta = core.rutaMapa(c.googleMapsUrl);
        assert.ok(ruta, `${c.id} no tiene ruta`);
        const url = new URL(ruta);
        assert.equal(url.protocol, 'https:');
        assert.equal(url.hostname, 'www.google.com');
        assert.ok(url.searchParams.get('destination'), `${c.id} sin destino`);
    }
});

test('rutaMapa devuelve vacío si el enlace no es válido o no es HTTPS', () => {
    for (const malo of [null, '', 'javascript:alert(1)', 'http://www.google.com/maps/search/?query=1,2', 'https://www.google.com/maps']) {
        assert.equal(core.rutaMapa(malo), '');
    }
});

test('el distrito es fijo y la tarjeta permite conocer el colegio', () => {
    assert.doesNotMatch(html, /<select[^>]*id="distrito"/);
    assert.match(html, /<strong>Villa El Salvador<\/strong>/);
    assert.ok(!app.includes('accionesColegio'));
    assert.ok(app.includes('Conocer el colegio'));
});
