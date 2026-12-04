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

async function comprobarLogos(page) {
    assert.equal(await page.locator('.card img').count(), total);
    for (const img of await page.locator('.school-logo-panel img').all()) {
        await img.scrollIntoViewIfNeeded();
        const completo = await img.evaluate(async el => {
            await el.decode();
            const css = getComputedStyle(el);
            const panel = el.closest('.school-logo-panel').getBoundingClientRect();
            const rect = el.getBoundingClientRect();
            return el.naturalWidth > 0 && rect.width > 0 && rect.height > 0 &&
                css.objectFit === 'contain' && css.objectPosition === '50% 50%' &&
                !css.objectViewBox?.includes('inset') && css.borderRadius === '0px' &&
                rect.left >= panel.left && rect.right <= panel.right + 1 &&
                rect.top >= panel.top && rect.bottom <= panel.bottom + 1;
        });
        assert.ok(completo, await img.getAttribute('alt'));
    }
    assert.equal(await page.locator('.school-logo-panel img').count(), total);
}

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
        await paso('cada tarjeta tiene su logo y botón de detalle', async () => {
            await comprobarLogos(page);
            assert.equal(await page.locator('.card .detail-button').count(), total);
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
        await paso('las diez fichas muestran sus propios contactos y no ofrecen llamadas ni fecha de catálogo', async () => {
            for (const c of colegios) {
                const abrir = page.locator(`[data-detail="${c.id}"]`);
                await abrir.click();
                const ficha = page.locator('#detail');
                assert.equal(await ficha.locator('h2').innerText(), c.nombre);
                assert.equal(await ficha.locator('.pf-number').count(), c.telefono ? 1 : 0);
                if (c.telefono) assert.equal((await ficha.locator('.pf-number').innerText()).replace(/\D/g,''), c.telefono);
                assert.equal(await ficha.locator('a[href^="tel:"]').count(), 0);
                assert.doesNotMatch(await ficha.innerText(), /llamar al colegio|actualizaci[oó]n del cat[aá]logo/i);
                assert.equal(await ficha.locator('.pf-sources a').count(), c.fuentes.length);
                await page.click('#closeDetail');
                assert.equal(await abrir.evaluate(e=>e===document.activeElement),true);
            }
        });
        await paso('los recuadros de confianza están visibles', async () => {
            assert.equal(await page.locator('.trust li').count(), 3);
        });

        const movil = await browser.newPage({ viewport: { width: 390, height: 844 } });
        movil.on('pageerror', e => errores.push(e.message));
        await movil.goto(BASE);
        await movil.waitForSelector('.card');
        await paso('los logos se ven completos en móvil', () => comprobarLogos(movil));
        await paso('en celular el tipo de colegio y los botones rápidos están sincronizados', async () => {
            await movil.selectOption('#gestion','privado');
            await movil.click('#searchButton');
            assert.equal(await movil.locator('.card').count(), privados);
            assert.equal(await movil.getAttribute('[data-quick="privado"]','aria-pressed'), 'true');
            await movil.click('[data-quick="publico"]');
            assert.equal(await movil.inputValue('#gestion'), 'publico');
            assert.equal(await movil.locator('.card').count(), publicos);
        });
        await paso('la ficha móvil cabe en la pantalla y permite volver al catálogo filtrado', async () => {
            await movil.locator('.detail-button').first().click();
            assert.equal(await movil.locator('#detail').evaluate(d=>d.scrollWidth<=d.clientWidth),true);
            await movil.keyboard.press('Escape');
            assert.equal(await movil.locator('#detail').isVisible(),false);
            assert.equal(await movil.locator('.card').count(), publicos);
        });
        await paso('en celular no hay desplazamiento horizontal', async () => {
            assert.equal(await movil.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
        });
        await paso('no hubo errores de JavaScript en la página', async () => {
            assert.deepEqual(errores, []);
        });
    } finally {
        await browser.close();
    }
})().catch(e => { console.error('FALLA general: la página no cargó las tarjetas.\n      ' + e.message.split('\n')[0]); process.exit(1); });