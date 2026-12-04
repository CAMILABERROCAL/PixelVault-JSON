'use strict';
const $ = selector => document.querySelector(selector);
const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const etiquetas = {inicial:'Inicial',primaria:'Primaria',secundaria:'Secundaria'};
let catalogo = [], actualizado = '';
const safeURL = ColegiosCore.enlaceSeguro;
function imagenColegio(c) {
  const ruta = ColegiosCore.imagenSegura(c.imagenUrl);
  return `<span class="school-image-slot" role="img" aria-label="${ruta ? 'Imagen de ' : 'Imagen pendiente de '}${escapeHTML(c.nombre)}">${ruta ? `<img class="school-image" src="${escapeHTML(ruta)}" alt="${escapeHTML(c.nombre)}" loading="lazy" referrerpolicy="no-referrer">` : ''}</span>`;
}
function prepararImagenes(contenedor) {
  contenedor.querySelectorAll('.school-image').forEach(img => {
    const fallo = () => {if (!img.parentElement) return; img.parentElement.setAttribute('aria-label', 'Imagen no disponible de ' + img.alt); img.remove();};
    img.addEventListener('error', fallo, {once:true});
    if (img.complete && img.naturalWidth === 0) fallo();
  });
}
function botonEnlace(url, texto) {
  const href = safeURL(url);
  return href ? `<a class="secondary" href="${escapeHTML(href)}" target="_blank" rel="noopener noreferrer">${texto} ↗</a>` : `<span class="link-pending" aria-disabled="true">${texto} · pendiente</span>`;
}
const trazosFicha = {
  pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  libro:'<path d="M3 5q5-1 9 2 4-3 9-2v13q-5-1-9 2-4-3-9-2Zm9 2v13"/>',
  reloj:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 2v6m10-6v6M3 11h18"/>',
  enlace:'<path d="m9 15 6-6m-5-2 2-2a5 5 0 0 1 7 7l-2 2m-3 3-2 2a5 5 0 0 1-7-7l2-2"/>',
  contacto:'<path d="M21 11a8 8 0 0 1-8 8H8l-5 3 1-6a8 8 0 0 1 6-13h3a8 8 0 0 1 8 8Z"/><path d="M8 9h8m-8 4h5"/>'
};
function iconoFicha(tipo) {
  return `<svg class="glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${trazosFicha[tipo]}</svg>`;
}
function mapaColegio(c) {
  const src = ColegiosCore.mapaEmbebido(c.googleMapsUrl);
  return src ? `<div class="mapa"><iframe src="${escapeHTML(src)}" title="Mapa con la ubicación de ${escapeHTML(c.nombre)}" loading="lazy" referrerpolicy="no-referrer" allowfullscreen></iframe></div>` : '';
}
function filtros() {return {texto:$('#search').value,gestion:$('#gestion').value,nivel:$('#nivel').value,orden:$('#sort').value};}
function tarjetaColegio(c, orden) {
  const publico = c.gestion === 'publico';
  const coincidencia = orden === 'ranking'
    ? `<p class="match">${c.coincidencia.total ? `${c.coincidencia.aciertos} de ${c.coincidencia.total} criterios coinciden` : 'Selecciona tus preferencias'}</p>` : '';
  const niveles = c.niveles.length ? c.niveles.map(n => etiquetas[n]) : ['Niveles por confirmar'];
  const foto = ColegiosCore.imagenSegura(c.portadaUrl);
  return `<article class="school-card card card--${publico ? 'publico' : 'privado'}">
    <div class="campus-cover">${foto ? `<img class="campus-photo" alt="Portada de ${escapeHTML(c.nombre)}" src="${escapeHTML(foto)}" loading="lazy">` : ''}<span class="cover-caption" ${foto ? 'hidden' : ''}>Ilustración referencial</span></div>
    <div class="card-in"><div class="crest-row">${imagenColegio(c)}<span class="kind">${publico ? 'Público' : 'Privado'}</span></div>
    <h3>${escapeHTML(c.nombre)}</h3><p class="card-place"><svg class="glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg> ${escapeHTML(c.sede)}</p><p class="card-levels"><svg class="glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m2 9 10-5 10 5-10 5L2 9Zm4 2v6c4 3 8 3 12 0v-6m4-2v7"/></svg> ${niveles.map(escapeHTML).join(' · ')}</p>${coincidencia}
    <button class="detail-button" type="button" data-detail="${escapeHTML(c.id)}" aria-label="Conocer el colegio: ${escapeHTML(c.nombre)}">Conocer el colegio <span aria-hidden="true">→</span></button></div></article>`;
}
function render() {
  const f = filtros();
  $('#rankingNote').hidden = f.orden !== 'ranking';
  document.querySelectorAll('[data-quick]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.quick === 'todos' ? !f.gestion : f.gestion === b.dataset.quick)));
  const lista = ColegiosCore.seleccionar(catalogo.filter(c => !f.gestion || c.gestion === f.gestion),f);
  $('#count').textContent = `${lista.length} ${lista.length===1?'opción disponible':'opciones disponibles'} en nuestro catálogo inicial`;
  $('#cards').innerHTML = lista.length ? lista.map(c => tarjetaColegio(c, f.orden)).join('') : '<div class="empty"><h3>No encontramos coincidencias</h3><p>Prueba otro nombre o limpia los filtros.</p><button class="primary" id="emptyClear">Limpiar filtros</button></div>';
  if ($('#emptyClear')) $('#emptyClear').onclick=limpiar;
  prepararImagenes($('#cards'));
  document.querySelectorAll('.campus-photo').forEach(img => {
    const fallo = () => { if (img.nextElementSibling) img.nextElementSibling.hidden = false; img.remove(); };
    img.addEventListener('error', fallo, {once:true});
    if (img.complete && !img.naturalWidth) fallo();
  });
}
function limpiar(){['search','gestion','nivel'].forEach(id=>$('#'+id).value='');$('#sort').value='nombre';render();}
function detalle(id) {
 const c=catalogo.find(c=>c.id===id);if(!c)return;
 const gestion=c.gestion==='publico'?'Público':'Privado';
 const niveles=c.niveles.map(n=>etiquetas[n]).filter(Boolean);
 const numero=ColegiosCore.telefonoVisible(c.telefono);
 const ruta=ColegiosCore.rutaMapa(c.googleMapsUrl);
 const fuentes=c.fuentes.map(safeURL).filter(Boolean);
 const sede=c.sede && c.sede!=='Villa El Salvador' ? ` · ${escapeHTML(c.sede)}` : '';
 $('#detailContent').innerHTML=`
  <header class="pf-banner">
    ${imagenColegio(c)}
    <div class="pf-identity"><span class="pf-district">${iconoFicha('pin')} Villa El Salvador${sede}</span>
      <h2 id="detailTitle">${escapeHTML(c.nombre)}</h2>
      <div class="pf-chips"><span>${gestion}</span>${niveles.map(n=>`<span>${escapeHTML(n)}</span>`).join('')}</div>
    </div>
  </header>
  <div class="pf-columns">
    <div class="pf-stack">
      <section class="pf-panel"><h3>Conoce el colegio</h3><p>${escapeHTML(c.descripcion)}</p>
        <dl class="pf-facts">
          <div><dt>${iconoFicha('libro')} Niveles educativos</dt><dd>${escapeHTML(niveles.join(' · ')||'Por confirmar')}</dd></div>
          <div><dt>${iconoFicha('reloj')} Turnos</dt><dd>${escapeHTML(c.turno||'Consultar con el colegio')}</dd></div>
        </dl>
      </section>
      <section class="pf-panel"><h3>${iconoFicha('pin')} Ubicación</h3><p>${escapeHTML(c.direccion)}</p>
        ${c.notaUbicacion ? `<p class="location-note">${escapeHTML(c.notaUbicacion)}</p>` : ''}
        ${mapaColegio(c)}
        <div class="pf-mapfoot">${ruta ? botonEnlace(ruta,'Cómo llegar') : ''}<small>Confirma la dirección con el colegio antes de visitarlo.</small></div>
      </section>
    </div>
    <div class="pf-stack">
      <section class="pf-panel pf-contact"><h3>${iconoFicha('contacto')} Contacta al colegio</h3>
        <div class="pf-contactbody">
          ${numero ? `<p class="pf-number" aria-label="Teléfono del colegio">${escapeHTML(numero)}</p>` : ''}
          ${safeURL(c.sitioWebUrl) ? botonEnlace(c.sitioWebUrl,'Página oficial') : ''}
          ${safeURL(c.facebookUrl) ? botonEnlace(c.facebookUrl,c.facebookTipo==='grupo'?'Grupo de Facebook':'Visitar Facebook') : ''}
          <p class="pf-note">Consulta costos y vacantes directamente con el colegio.</p>
        </div>
      </section>
      <section class="pf-panel pf-tips"><h3>Antes de elegir</h3><ul><li>Consulta las vacantes</li><li>Pregunta por costos y horarios</li><li>Coordina una visita</li></ul></section>
    </div>
  </div>
  <section class="pf-sources"><span>${iconoFicha('enlace')}</span><div><h3>Fuentes de información</h3><ul>${fuentes.map(url=>`<li><a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(new URL(url).hostname)} ↗</a></li>`).join('')}</ul></div></section>`;
 prepararImagenes($('#detailContent'));
 $('#detail').showModal();
 $('#detail').scrollTop=0;
}
$('#cards').addEventListener('click',e=>{const b=e.target.closest('[data-detail]');if(b)detalle(b.dataset.detail);});
for(const id of ['search','gestion','nivel','sort']) $('#'+id).addEventListener(id==='search'?'input':'change',render);
$('#clear').onclick=limpiar;
$('#buscador').onsubmit=e=>{e.preventDefault();render();$('#directorio').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});};
document.querySelectorAll('[data-quick]').forEach(b=>b.onclick=()=>{const v=b.dataset.quick;$('#gestion').value=['publico','privado'].includes(v)?v:'';$('#nivel').value='';render();});
$('#closeDetail').onclick=()=>$('#detail').close();$('#closeAbout').onclick=()=>$('#about').close();
$('#howButton').onclick=$('#methodButton').onclick=()=>$('#about').showModal();
for(const modal of document.querySelectorAll('dialog')) modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close();}});
async function cargar(){
 $('#cards').setAttribute('aria-busy','true');
 try{const response=await fetch('./datos/colegios.json');if(!response.ok)throw new Error('No se pudo cargar el catálogo.');const data=await response.json();if(!Array.isArray(data.colegios))throw new Error('Catálogo inválido.');catalogo=data.colegios;actualizado=data.actualizado;$('#updated').textContent='Catálogo actualizado: '+actualizado;render();}
 catch(error){$('#count').textContent='El catálogo no está disponible.';$('#cards').innerHTML='<div class="empty"><h3>No pudimos cargar los colegios</h3><p>Revisa tu conexión y vuelve a intentarlo.</p><button id="retry" class="primary">Reintentar</button></div>';$('#retry').onclick=cargar;}
 finally{$('#cards').setAttribute('aria-busy','false');}
}
cargar();
