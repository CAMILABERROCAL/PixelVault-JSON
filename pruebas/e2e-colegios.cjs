// Prueba de navegador: abre la página real y comprueba lo que ve una persona.
// Uso: SITIO_URL=http://localhost:8080 node pruebas/e2e-colegios.cjs
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const BASE = process.env.SITIO_URL || 'http://localhost:8080';
const { colegios } = JSON.parse(fs.readFileSync('web/datos/colegios.json', 'utf8'));
const total = colegios.length;
const publicos = colegios.filter(c => c.gestion === 'publico').length;
const privados = colegios.filter(c => c.gestion === 'privado').length;

async function paso(nombre, fn) {
    try { await fn(); console.log('OK   ' + nombre); }
    catch (e) { console.error('FALLA ' + nombre + '\n      ' + e.message); process.exitCode = 1; }
}

(async () => {
    const browser = await chromium.launch();
    const errores = [];
    try {
        const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
        page.on('pageerror', e => errores.push(e.message));
        await page.goto(BASE);
        await page.waitForSelector('.card');

        await paso(`se muestran los ${total} colegios`, async () => {
            assert.equal(await page.locator('.card').count(), total);
        });
        await paso('cada tarjeta tiene su logo, botón de detalle y "Cómo llegar"', async () => {
            assert.equal(await page.locator('.card .school-image').count(), total);
            assert.equal(await page.locator('.card .detail-button').count(), total);
            assert.equal(await page.locator('.card-actions a:has-text("Cómo llegar")').count(), total);
        });
        await paso('el filtro Públicos y Privados cuenta bien', async () => {
            await page.click('[data-quick="publico"]');
            assert.equal(await page.locator('.card').count(), publicos);
            await page.click('[data-quick="privado"]');
            assert.equal(await page.locator('.card').count(), privados);
            await page.click('[data-quick="todos"]');
            assert.equal(await page.locator('.card').count(), total);
        });
        await paso('la búsqueda por texto ignora tildes y mayúsculas', async () => {
            await page.fill('#search', 'TRILCE');
            assert.equal(await page.locator('.card').count(), 1);
            await page.fill('#search', 'MARIATEGUI');
            const sinTilde = await page.locator('.card').count();
            await page.fill('#search', 'mariátegui');
            const conTilde = await page.locator('.card').count();
            assert.ok(sinTilde >= 1 && sinTilde === conTilde, `con y sin tilde deben coincidir (${sinTilde} vs ${conTilde})`);
            await page.fill('#search', 'zzzz-no-existe');
            assert.equal(await page.locator('.empty').count(), 1);
            await page.fill('#search', '');
            assert.equal(await page.locator('.card').count(), total);
        });
        await paso('la ficha abre con su mapa de Google y se puede cerrar', async () => {
            await page.locator('.detail-button').first().click();
            assert.equal(await page.evaluate(() => document.querySelector('#detail').open), true);
            const src = await page.getAttribute('#detailContent iframe', 'src');
            assert.ok(src && src.startsWith('https://www.google.com/maps?q='), 'sin mapa: ' + src);
            await page.click('#closeDetail');
            assert.equal(await page.evaluate(() => document.querySelector('#detail').open), false);
        });
        await paso('los recuadros de confianza están visibles', async () => {
            assert.equal(await page.locator('.trust li').count(), 3);
        });

        const movil = await browser.newPage({ viewport: { width: 390, height: 844 } });
        movil.on('pageerror', e => errores.push(e.message));
        await movil.goto(BASE);
        await movil.waitForSelector('.card');
        await paso('en celular los filtros arrancan plegados y se despliegan', async () => {
            assert.equal(await movil.isVisible('#toggleFilters'), true);
            assert.equal(await movil.isVisible('#gestion'), false);
            await movil.click('#toggleFilters');
            assert.equal(await movil.getAttribute('#toggleFilters', 'aria-expanded'), 'true');
            assert.equal(await movil.isVisible('#gestion'), true);
        });
        await paso('en celular no hay desplazamiento horizontal', async () => {
            assert.equal(await movil.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
        });
        await paso('en escritorio el botón de filtros móvil no se ve', async () => {
            assert.equal(await page.isVisible('#toggleFilters'), false);
        });
        await paso('no hubo errores de JavaScript en la página', async () => {
            assert.deepEqual(errores, []);
        });
    } finally {
        await browser.close();
    }
})().catch(e => { console.error('FALLA general: la página no cargó las tarjetas.\n      ' + e.message.split('\n')[0]); process.exit(1); });