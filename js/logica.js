/* Lógica pura (sin DOM): comprobable en la consola, p. ej. AW.sugerirTalla(95) -> "M" */
window.AW=(function(){
const TALLAS=[{t:'S',min:80,max:92},{t:'M',min:93,max:100},{t:'L',min:101,max:108},{t:'XL',min:109,max:118}];
const RX={cel:/^(9\d{8}|\+\d{7,15})$/,mail:/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,nom:/^[A-Za-zÁÉÍÓÚáéíóúÑñÜü' .\-]{3,60}$/};
function sugerirTalla(cm){const n=Number(cm);if(!Number.isFinite(n))return null;const x=TALLAS.find(t=>n>=t.min&&n<t.max+1);return x?x.t:null}
function filtrar(lista,{cat='',color=''}={}){return lista.filter(p=>(!cat||p.categoria===cat)&&(!color||p.color===color))}
function validarFavoritos(raw,lista){if(!Array.isArray(raw))return[];const ids=new Set(lista.map(p=>p.id));return[...new Set(raw.filter(i=>Number.isInteger(i)&&ids.has(i)))]}
const precio=n=>'S/ '+Number(n).toLocaleString('es-PE');
return{TALLAS,RX,sugerirTalla,filtrar,validarFavoritos,precio,
esCelular:v=>RX.cel.test(v),esCorreo:v=>RX.mail.test(v),esNombre:v=>RX.nom.test(v)};
})();
