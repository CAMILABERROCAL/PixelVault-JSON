const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const web = path.join(__dirname, '..', 'web');
const { colegios } = JSON.parse(
    fs.readFileSync(path.join(web, 'datos', 'colegios.json'), 'utf8')
);

test('cada colegio apunta a un logo que existe en web/img', () => {
    for (const c of colegios) {
        assert.ok(c.imagenUrl, `Falta imagenUrl en ${c.id}`);
        const archivo = path.join(web, c.imagenUrl);
        assert.ok(fs.existsSync(archivo), `No existe ${c.imagenUrl} (colegio ${c.id})`);
    }
});

test('ningún logo se repite entre colegios', () => {
    const rutas = colegios.map((c) => c.imagenUrl);
    assert.equal(new Set(rutas).size, rutas.length, 'Hay logos repetidos');
});

test('los enlaces externos usan HTTPS', () => {
    for (const c of colegios) {
        for (const campo of ['facebookUrl', 'googleMapsUrl', 'referenciaEquipo']) {
            if (c[campo]) {
                assert.equal(
                    new URL(c[campo]).protocol,
                    'https:',
                    `${campo} no es HTTPS en ${c.id}`
                );
            }
        }
    }
});

test('los teléfonos, si existen, tienen entre 7 y 9 dígitos', () => {
    for (const c of colegios) {
        if (c.telefono) {
            assert.match(String(c.telefono), /^\d{7,9}$/, `Teléfono inválido en ${c.id}`);
        }
    }
});