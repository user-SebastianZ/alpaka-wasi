/* Validación del formulario con expresiones regulares y mensajes accesibles (R09) */
(function(){
const A=window.AW,f=document.getElementById('form-contacto');if(!f)return;
const MSG={nombre:'Escribe tu nombre completo (3 a 60 letras).',correo:'Escribe un correo válido, por ejemplo nombre@correo.com.',celular:'Celular de 9 dígitos que empieza con 9, o número internacional con prefijo +.',pais:'Escribe tu país o ciudad de envío.',producto:'Selecciona un producto de interés.',talla:'Selecciona una talla de la lista.',mensaje:'Escribe tu mensaje (mínimo 10 caracteres).'};
const OK={nombre:A.esNombre,correo:A.esCorreo,celular:A.esCelular,pais:v=>v.trim().length>=2,producto:v=>v!=='',talla:v=>v!=='',mensaje:v=>v.trim().length>=10};
function check(el){const v=el.value.trim(),err=document.getElementById('e-'+el.id),vacio=v==='';
const m=vacio?'Este campo es obligatorio.':(OK[el.id](v)?'':MSG[el.id]);err.textContent=m;el.setAttribute('aria-invalid',String(!!m));return!m}
const campos=[...f.querySelectorAll('[data-v]')];
campos.forEach(c=>c.addEventListener('blur',()=>check(c)));
f.addEventListener('submit',e=>{e.preventDefault();const bad=campos.filter(c=>!check(c));const r=document.getElementById('confirmacion');
if(bad.length){r.textContent='';r.className='';bad[0].focus();return}
r.className='ok';r.textContent=`Gracias, ${document.getElementById('nombre').value.trim()}. Tu consulta fue registrada (envío simulado: no se guardan ni se envían datos).`;f.reset();campos.forEach(c=>c.removeAttribute('aria-invalid'))});
// Productos de interés desde el JSON
fetch('data/productos.json').then(r=>r.json()).then(d=>{const s=document.getElementById('producto');d.forEach(p=>{const o=document.createElement('option');o.value=o.textContent=p.nombre;s.append(o)})}).catch(()=>{});
})();
