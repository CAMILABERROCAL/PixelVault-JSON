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
function direccionColegio(c) {
  const url = safeURL(c.googleMapsUrl);
  const direccion = escapeHTML(c.direccion);
  return url ? `<a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer" aria-label="${direccion}: abrir en Google Maps">${direccion} ↗</a>` : direccion;
}
function recuadroTelefono(numero) {
    const visible = ColegiosCore.telefonoVisible(numero);
    return visible ? `<div><strong>Teléfono</strong><a href="tel:${numero}">${visible}</a></div>` : '';
}

function mapaColegio(c) {
    const src = ColegiosCore.mapaEmbebido(c.googleMapsUrl);
    if (!src) return '';
    return `<h3>Ubicación</h3><div class="mapa"><iframe src="${escapeHTML(src)}" title="Mapa con la ubicación de ${escapeHTML(c.nombre)}" loading="lazy" referrerpolicy="no-referrer" allowfullscreen></iframe></div><p class="source-note">Ubicación referencial: confirma la dirección con el colegio antes de visitarlo.</p>`;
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
 const bloques=[['Gestión',c.gestion==='publico'?'Pública':'Privada'],['Niveles documentados',c.niveles.map(n=>etiquetas[n]).join(', ')||'Por confirmar'],['Dirección',c.direccion],['Turno',c.turno||'Consultar con el colegio']];
 $('#detailContent').innerHTML=`<div class="detail-heading">${imagenColegio(c)}<div><p class="eyebrow">VILLA EL SALVADOR</p><h2 id="detailTitle">${escapeHTML(c.nombre)}</h2><p>${escapeHTML(c.sede)}</p></div></div><p>${escapeHTML(c.descripcion)}</p>${c.notaUbicacion ? `<p class="location-note">${escapeHTML(c.notaUbicacion)}</p>` : ''}<div class="detail-grid">${bloques.map(([k,v])=>`<div><strong>${escapeHTML(k)}</strong>${k==='Dirección' ? direccionColegio(c) : escapeHTML(v)}</div>`).join('')}${recuadroTelefono(c.telefono)}</div><div class="detail-actions">${safeURL(c.sitioWebUrl) ? botonEnlace(c.sitioWebUrl, 'Página oficial') : ''}${botonEnlace(c.facebookUrl, c.facebookTipo === 'grupo' ? 'Grupo de Facebook' : 'Facebook')}</div>${mapaColegio(c)}<h3>Fuentes de esta ficha</h3><ul class="sources">${c.fuentes.map((u,i)=>{const url=safeURL(u);return url?`<li><a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(new URL(url).hostname)} · fuente ${i+1} ↗</a></li>`:'';}).join('')}</ul><p class="source-note">Actualización del catálogo: ${escapeHTML(actualizado)}. Para conocer los costos y la disponibilidad de vacantes, comunícate directamente con el colegio. No se han asignado estrellas ni puntuaciones de calidad.</p>`;
 prepararImagenes($('#detailContent'));
 $('#detail').showModal();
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
