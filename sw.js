/* SOLO PRUEBA: simula que no hay red cuando está puesta la marca */
{const real=self.fetch.bind(self);self.fetch=async(...a)=>{if(await(await caches.open('prueba')).match('https://corte.test/'))throw new TypeError('sin red');return real(...a)}}
/* Guarda una copia de los mapas en el teléfono o la computadora, para abrirlos sin internet.
   Con conexión siempre se usa lo que está publicado, así un cambio se ve apenas se sube. La copia se renueva entera cada vez que se abre la página.
   Si se suma un archivo que la página necesita, hay que agregarlo a esta lista. */
const ARCHIVOS=['index.html','manifest.webmanifest','datos/silmarillion.js','datos/tierra-media.js','datos/hobbit.js','datos/anillos.js','datos/personajes.js',
 'letras/fondamento.woff2','letras/fondamento-italica.woff2','letras/alegreya-sans-400.woff2','letras/alegreya-sans-500.woff2','letras/alegreya-sans-700.woff2',
 'iconos/icono.svg','iconos/icono-180.png','iconos/icono-192.png','iconos/icono-512.png','iconos/icono-recorte-512.png'];
const COPIA='mapas',ESPERA=4000,RAIZ=new URL('./',self.location).href,PAGINA=RAIZ+'index.html';

/* baja todo antes de guardar nada: la copia nunca mezcla archivos de dos versiones */
async function guarda(){const R=await Promise.all(ARCHIVOS.map(async a=>{const r=await fetch(RAIZ+a,{cache:'no-cache'});if(!r.ok)throw new Error(a+': '+r.status);return[RAIZ+a,r]}));
  const c=await caches.open(COPIA);await Promise.all(R.map(([a,r])=>c.put(a,r)))}
const copia=u=>caches.open(COPIA).then(c=>c.match(u));
/* páginas que se abrieron desde la copia: sus archivos también salen de ahí */
const deCopia=new Set();

self.addEventListener('install',e=>e.waitUntil(guarda().then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url),limpia=u.origin+u.pathname;if(e.request.method!=='GET'||!limpia.startsWith(RAIZ))return;
  if(e.request.mode==='navigate'){if(limpia===RAIZ||limpia===PAGINA)e.respondWith(abre(e));return}
  if(ARCHIVOS.includes(limpia.slice(RAIZ.length)))e.respondWith(trae(e,limpia))});

async function abre(e){const vieja=await copia(PAGINA),red=fetch(e.request,{cache:'no-cache'});red.catch(()=>{});
  if(!vieja)return red;
  let reloj;const tarde=new Promise((_,no)=>{reloj=setTimeout(()=>no(new Error('tarda')),ESPERA)});
  try{const r=await Promise.race([red,tarde]);if(r.status>=500)throw new Error(r.status);e.waitUntil(guarda().catch(()=>{}));return r}
  catch{deCopia.add(e.resultingClientId);return vieja}
  finally{clearTimeout(reloj)}}
async function trae(e,u){
  if(deCopia.has(e.clientId)){const c=await copia(u);if(c)return c}
  try{const r=await fetch(e.request,/letras|iconos/.test(u.slice(RAIZ.length))?{}:{cache:'no-cache'});if(!r.ok)throw new Error(r.status);return r}
  catch(x){const c=await copia(u);if(c)return c;throw x}}
