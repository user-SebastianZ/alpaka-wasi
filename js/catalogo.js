/* Catálogo dinámico con fetch (R11), filtros y favoritos (R17). Sin innerHTML. */
(function(){
const A=window.AW,$=s=>document.querySelector(s),KEY='aw_favoritos';
const lista=$('#lista'),dest=$('#destacados');if(!lista&&!dest)return;
let prods=[],favs=[];
const leer=()=>{try{return A.validarFavoritos(JSON.parse(localStorage.getItem(KEY)),prods)}catch(e){return[]}};
const guardar=()=>{try{localStorage.setItem(KEY,JSON.stringify(favs))}catch(e){}};
const el=(t,c,x)=>{const n=document.createElement(t);if(c)n.className=c;if(x!==undefined)n.textContent=x;return n};
const COL={Vino:'c-vino',Azul:'c-azul',Mostaza:'c-mostaza',Crema:'c-crema',Gris:'c-gris'};
function tarjeta(p){const c=el('article','card prod'),b=el('img','pimg'),u=`img/prod-${p.id}-`;b.src=u+'400.webp';b.srcset=`${u}400.webp 400w, ${u}800.webp 800w`;b.sizes='(min-width:1024px) 360px, (min-width:640px) 45vw, 92vw';b.width=400;b.height=300;b.loading='lazy';b.alt=`${p.nombre}, color ${p.color} (ilustración de referencia)`;
const d=el('div','body');d.append(el('h3','',p.nombre),el('p','meta',`${p.categoria} · ${p.color}`),el('p','',p.descripcion),el('p','precio',A.precio(p.precio)));
const f=el('button','btn btn-sec fav');f.type='button';const act=()=>{const s=favs.includes(p.id);f.setAttribute('aria-pressed',String(s));f.textContent=s?'♥ En favoritos':'♡ Agregar a favoritos'};act();
f.addEventListener('click',()=>{favs=favs.includes(p.id)?favs.filter(i=>i!==p.id):[...favs,p.id];guardar();act();pintarFavs()});
d.append(f);c.append(b,d);return c}
function pintar(){const cat=$('#f-cat').value,color=$('#f-color').value,r=A.filtrar(prods,{cat,color});
lista.replaceChildren(...r.map(tarjeta));$('#conteo').textContent=`${r.length} ${r.length===1?'prenda encontrada':'prendas encontradas'}`}
function pintarFavs(){const ul=$('#fav-lista');if(!ul)return;const f=prods.filter(p=>favs.includes(p.id));
ul.replaceChildren(...(f.length?f.map(p=>{const li=el('li','flex gap-3 items-center py-1',`${p.nombre} · ${A.precio(p.precio)} `);const q=el('button','btn btn-sec','Quitar');q.type='button';q.setAttribute('aria-label','Quitar '+p.nombre+' de favoritos');
q.addEventListener('click',()=>{favs=favs.filter(i=>i!==p.id);guardar();pintarFavs();if(lista)pintar()});li.append(q);return li}):[el('li','','Aún no tienes favoritos.')]))}
fetch('data/productos.json').then(r=>{if(!r.ok)throw new Error(r.status);return r.json()}).then(d=>{prods=d;favs=leer();
if(dest){dest.replaceChildren(...prods.slice(0,3).map(tarjeta));return}
const op=(s,v)=>{const o=el('option','',v);o.value=v;s.append(o)};
[...new Set(prods.map(p=>p.categoria))].forEach(v=>op($('#f-cat'),v));[...new Set(prods.map(p=>p.color))].forEach(v=>op($('#f-color'),v));
const q=new URLSearchParams(location.search).get('cat');if(q&&prods.some(p=>p.categoria===q))$('#f-cat').value=q;
$('#f-cat').addEventListener('change',pintar);$('#f-color').addEventListener('change',pintar);
$('#fav-vaciar').addEventListener('click',()=>{favs=[];guardar();pintarFavs();pintar()});pintar();pintarFavs()})
.catch(()=>{const e=$('#error');if(e)e.textContent='No se pudo cargar el catálogo. Abre el sitio con un servidor local (Live Server) o desde la URL publicada.'});
// Guía de tallas
const ft=$('#form-talla');if(ft)ft.addEventListener('submit',e=>{e.preventDefault();const v=$('#pecho').value,t=A.sugerirTalla(v),r=$('#talla-res');
r.textContent=v===''?'Ingresa tu contorno de pecho en centímetros.':t?`Para un contorno de ${v} cm te sugerimos la talla ${t}. Es una guía referencial.`:'Tu medida está fuera de la guía (80 a 118 cm). Escríbenos y te ayudamos.'});
})();
