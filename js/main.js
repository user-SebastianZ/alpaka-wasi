/* Menú, acordeón, carrusel y lightbox (R09, R10) */
(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
// Menú hamburguesa
const mb=$('#menu-btn'),mn=$('#menu');
if(mb){mb.addEventListener('click',()=>{const a=mn.classList.toggle('hidden');mb.setAttribute('aria-expanded',String(!a));mb.setAttribute('aria-label',a?'Abrir menú':'Cerrar menú')});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!mn.classList.contains('hidden')&&innerWidth<768){mn.classList.add('hidden');mb.setAttribute('aria-expanded','false');mb.focus()}})}
// Acordeón
$$('.acc-btn').forEach(b=>{const p=document.getElementById(b.getAttribute('aria-controls'));b.addEventListener('click',()=>{const o=b.getAttribute('aria-expanded')==='true';b.setAttribute('aria-expanded',String(!o));p.hidden=o})});
// Carrusel
const car=$('#carrusel');
if(car){const sl=$$('.slide',car),cnt=$('#car-cnt');let i=0;
const show=n=>{i=(n+sl.length)%sl.length;sl.forEach((s,k)=>s.hidden=k!==i);cnt.textContent=`Testimonio ${i+1} de ${sl.length}`};
$('#car-prev').addEventListener('click',()=>show(i-1));$('#car-next').addEventListener('click',()=>show(i+1));
car.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1)});show(0)}
// Lightbox
const lb=$('#lb');
if(lb){const t=$$('.tile');let i=0;const vis=$('.lb-vis',lb),cap=$('#lb-cap');
const open=n=>{i=(n+t.length)%t.length;vis.src=t[i].dataset.src;vis.alt=t[i].dataset.cap+' (ilustración de referencia)';cap.textContent=t[i].dataset.cap+' · ilustración de referencia';if(!lb.open)lb.showModal()};
t.forEach((b,k)=>b.addEventListener('click',()=>open(k)));
$('#lb-prev').addEventListener('click',()=>open(i-1));$('#lb-next').addEventListener('click',()=>open(i+1));$('#lb-x').addEventListener('click',()=>lb.close());
lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});
lb.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')open(i-1);if(e.key==='ArrowRight')open(i+1)})}
})();
