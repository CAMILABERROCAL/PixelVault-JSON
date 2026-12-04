const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const core = require('../web/js/colegios-core.js');

const { colegios } = JSON.parse(fs.readFileSync('web/datos/colegios.json', 'utf8'));
const app = fs.readFileSync('web/js/app.js', 'utf8');

test('cada colegio tiene un mapa embebible de Google Maps', () => {
    for (const c of colegios) {
        const src = core.mapaEmbebido(c.googleMapsUrl);
        assert.ok(src, `${c.id} no tiene mapa`);
        const url = new URL(src);
        assert.equal(url.protocol, 'https:');
        assert.equal(url.hostname, 'www.google.com');
        assert.equal(url.searchParams.get('output'), 'embed');
        assert.ok(url.searchParams.get('q'), `${c.id} sin lugar`);
    }
});

test('mapaEmbebido no genera mapa con enlaces inválidos o inseguros', () => {
    for (const malo of [null, '', 'javascript:alert(1)', 'http://www.google.com/maps/search/?query=1,2', 'https://www.google.com/maps']) {
        assert.equal(core.mapaEmbebido(malo), '');
    }
});

test('la ficha incluye el mapa con título accesible y carga diferida', () => {
    assert.ok(app.includes('${mapaColegio(c)}'));
    assert.match(app, /<iframe[^>]*title="Mapa con la ubicación de/);
    assert.match(app, /<iframe[^>]*loading="lazy"/);
});