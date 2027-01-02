async function pruebasFam(){
const pre=document.createElement('pre');pre.style.width='100%';document.body.prepend(pre);const lin=[];let bien=0,mal=0;
const pinta=()=>{pre.textContent=`bien ${bien}, mal ${mal}\n`+lin.join('\n')};
const ok=(n,c,x='')=>{if(c)bien++;else{mal++;if(lin.length<70)lin.push('MAL  '+n+' '+x)}};const di=t=>{lin.push(t);pinta()};
const tams=(Q.get('t')||'1440x860,1000x700,412x765,412x690,360x640,870x330,800x360,768x1024').split(',').map(t=>t.split('x').map(Number));
for(const[w,h]of tams){const T=w+'x'+h+' ',err=[];
 const m=await marco(w,h,'cap-14',{'mapas-menu':'1','mapas-menu-celular':'1'});m.W.addEventListener('error',e=>err.push(e.message));let tics=0;const late=()=>{tics++;m.W.requestAnimationFrame(late)};late();
 const dentro=s=>{const a=m.c(s);return a.left>=-1&&a.top>=-1&&a.right<=w+1&&a.bottom<=h+1};
 const cruza=(a,b)=>{if(!m.ve(a)||!m.ve(b))return false;const p=m.c(a),q=m.c(b);return p.left<q.right-1&&p.right>q.left+1&&p.top<q.bottom-1&&p.bottom>q.top+1};
 const barra=x=>{for(const s of['#fam','#rei','#todo','#casas','.tabs','.zoom','#pc'])if(m.ve(s))ok(T+x+' dentro '+s,dentro(s),JSON.stringify(m.c(s)));
  for(const[a,b]of[['.tabs','.der'],['#casas','.der'],['aside','.der'],['aside','#casas'],['aside','.zoom'],['.der','.zoom'],['#razas','.zoom']])ok(T+x+' no se pisan '+a+' '+b,!cruza(a,b));
  m.$$('.der button').filter(b=>b.offsetWidth).forEach(b=>ok(T+x+' entra '+b.textContent,b.scrollWidth<=b.clientWidth+1));ok(T+x+' sin desborde',m.d.documentElement.scrollWidth<=w&&m.d.documentElement.scrollHeight<=h)};
 const mapa=()=>m.c('#map'),tr=()=>m.$('#ter').getAttribute('transform');
 const nudo=k=>m.d.querySelector(`#ter [data-fam="${k}"]`),caja=e=>e.getBoundingClientRect();
 const toca=e=>{const a=caja(e),x=a.left+a.width/2,y=a.top+a.height/2;m.pe(e,'pointerdown',x,y);m.pe(e,'pointerup',x,y)};
 const avista=(e,x)=>{const a=caja(e),b=mapa(),t=m.ve('#casas')&&w<620?m.c('#casas').bottom:b.top;return a.left>=b.left-2&&a.left<b.right-20&&a.top>=t-3&&a.bottom<=b.bottom+3};
 const geo=x=>{const P=m.$$('#ter text').map(t=>{const b=t.getBBox();return{t:t.textContent,x0:b.x,x1:b.x+b.width,y0:b.y+b.height*.22,y1:b.y+b.height*.78}}).sort((a,b)=>a.y0-b.y0);let c=0;
   for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length&&P[j].y0<P[i].y1;j++)if(P[i].x0<P[j].x1-1&&P[i].x1>P[j].x0+1){c++;ok(T+x+' nombres encimados',false,P[i].t+' / '+P[j].t)}
   const L=m.$$('#ter > path:not(.caja)').filter(p=>p.getAttribute('fill')!=='none').map(p=>({p,b:p.getBBox()}));let z=0;
   for(const t of P){for(const l of L){if(l.b.x>t.x1||l.b.x+l.b.width<t.x0||l.b.y>t.y1||l.b.y+l.b.height<t.y0)continue;let da=false;for(let i=1;i<8&&!da;i++)for(const yy of[t.y0+2,(t.y0+t.y1)/2,t.y1-2]){const q=m.$('#map').createSVGPoint();q.x=t.x0+(t.x1-t.x0)*i/8;q.y=yy;if(l.p.isPointInFill(q)){da=true;break}}if(da){z++;ok(T+x+' línea sobre un nombre',false,t.t)}}}
   ok(T+x+' limpio',!c&&!z)};
 const elige=(S,v)=>{S.value=v;S.dispatchEvent(new m.W.Event('change',{bubbles:true}))};
 barra('mapa');const t0=tr();m.clic('#fam');await espera(520);barra('árbol');ok(T+'panel de familias',/Todas, desde/.test(m.$('#panel h2').textContent));ok(T+'general a la vista',avista(m.$('#ter text')));geo('general');
 m.clic('#fam');await espera(60);ok(T+'vuelve al mapa igual',tr()===t0,t0+' '+tr());ok(T+'panel del capítulo',!/Todas/.test(m.$('#panel h2').textContent));
 // pantalla completa sin ayuda del navegador
 const g0=JSON.stringify({...m.W.localStorage});m.clic('#pc');await espera(520);ok(T+'agranda',!m.ve('#panel')&&m.$('#pc').getAttribute('aria-pressed')==='true'&&m.$('#pc').title==='Volver al tamaño de antes');barra('grande');m.clic('#pc');await espera(520);ok(T+'vuelve',m.ve('#panel')&&m.$('#pc').getAttribute('aria-pressed')==='false');
 m.clic('#pc');await espera(450);m.clic('#men');await espera(450);ok(T+'mostrar menú también vuelve',m.ve('#panel')&&m.$('#pc').getAttribute('aria-pressed')==='false');ok(T+'no cambia lo recordado',g0===JSON.stringify({...m.W.localStorage}),JSON.stringify({...m.W.localStorage}));
 // sin menú, casa por casa, tres libros
 m.clic('#men');await espera(450);m.clic('#fam');await espera(450);barra('árbol sin menú');
 for(const[l,caps]of[[0,[3,8,14,19,22,24,26]],[1,[0,9,18]],[2,[0,2,14,24,63]]]){if(l!==0){m.$$('#libros button')[l].click();await espera(30)}ok(T+'sigue en familias',m.ve('#casas'));
  for(const c of caps){const S=m.$('#cap');S.selectedIndex=c;S.dispatchEvent(new m.W.Event('change',{bubbles:true}));await espera(5);ok(T+'sigue en familias '+l+' '+c,m.ve('#casas'));
   const C=m.$('#casas');for(const o of[...C.options].map(o=>o.value)){elige(C,o);await espera(0);const e=m.$('#ter text');ok(T+'se ve el comienzo '+c+' '+o,!e||m.ve('#casas'));geo(l+'.'+c+' '+o)}
   if(c===caps[caps.length-1]){elige(C,'todo');await espera(460);for(const k of m.$$('#ter [data-fam^="a:"]').map(e=>e.dataset.fam)){const e=nudo(k);if(!e||!avista(e))continue;toca(e);await espera(440);const n=nudo(k);ok(T+'abre '+k,n.getAttribute('aria-expanded')==='true'&&avista(n),JSON.stringify(caja(n)));toca(nudo(k));await espera(20)}
    for(const o of[...C.options].map(o=>o.value).filter(o=>o!=='todo')){elige(C,o);await espera(450);ok(T+'comienzo a la vista '+o,avista(m.$('#ter text')),JSON.stringify(caja(m.$('#ter text'))));const G=m.$$('#ter [data-fam^="q:"]').filter(g=>avista(g));if(!G.length)continue;const g=G[Math.floor(G.length*.8)];const ti=tics;toca(g);await espera(440);const cu=tics-ti,a=caja(nudo(g.dataset.fam)),q=m.c('#card');ok(T+'ficha de '+o,m.ve('#card')&&dentro('#card')&&!cruza('#card','.zoom')&&!cruza('#card','.der'));ok(T+'no queda detrás de la ficha '+o,a.bottom<=q.top+6||a.left>=q.right-6||a.right<=q.left,g.textContent+JSON.stringify([a.top,a.bottom,a.left,q.top,q.right])+' cuadros '+cu);m.$('#card .x').click()}}}
  di(`${T}libro ${l+1} listo`)}
 // completo
 m.clic('#todo');ok(T+'pregunta antes',m.ve('#card')&&/completo/.test(m.$('#card').textContent)&&dentro('#card'));m.$('#card [data-todo="0"]').click();ok(T+'mejor no',m.$('#todo').getAttribute('aria-pressed')==='false');m.clic('#todo');m.$('#card [data-todo="1"]').click();await espera(30);ok(T+'completo',m.$('#todo').getAttribute('aria-pressed')==='true'&&m.$('#casas').options.length===25,m.$('#casas').options.length);
 {const C=m.$('#casas');for(const o of[...C.options].map(o=>o.value)){elige(C,o);geo('completo '+o);for(const k of m.$$('#ter [data-fam^="t:"]').map(e=>e.dataset.fam)){const e=nudo(k);if(e&&e.getAttribute('aria-expanded')==='false'){toca(e);await espera(10)}}geo('completo desplegado '+o)}
  elige(C,'todo');await espera(450);toca(nudo('x:todas'));await espera(60);geo('todo abierto');ok(T+'todas abiertas',m.$$('#ter [data-fam^="q:"]').length>430,m.$$('#ter [data-fam^="q:"]').length);toca(nudo('x:todas'));await espera(30);ok(T+'todas cerradas',m.$$('#ter [data-fam^="q:"]').length<20)}
 // buscar y pasar entre el árbol y el mapa
 m.clic('#todo');await espera(20);ok(T+'deja completo',m.$('#todo').getAttribute('aria-pressed')==='false');
 if(m.ve('#lupa'))m.clic('#lupa');await espera(30);const q=m.$('#q');q.value='frodo';q.dispatchEvent(new m.W.Event('input',{bubbles:true}));const R=m.$$('#res button');ok(T+'busca a Frodo',R.length&&/Frodo/.test(R[0].textContent)&&dentro('#res'));R[0].click();await espera(460);const fo=m.$('#ter .foc');ok(T+'Frodo a la vista',!!fo&&avista(fo));
 if(fo){const a=caja(fo),c=m.c('#card');ok(T+'Frodo no queda tapado',a.bottom<=c.top+6||a.left>=c.right-6||a.right<=c.left,JSON.stringify([a.top,a.bottom,c.top]))}
 const d=m.$('#card [data-g]');ok(T+'dónde aparece',!!d);d.click();await espera(20);ok(T+'ficha del mapa',/Aparece en/.test(m.$('#card').textContent));const f=m.$('#card [data-f]');ok(T+'ver su familia',!!f);f.click();await espera(20);ok(T+'vuelve a la ficha de familia',m.$('#card h4').textContent==='Frodo Bolsón',m.$('#card h4').textContent);
 m.$('#card [data-g]').click();m.$('#card [data-cap]').click();await espera(500);ok(T+'va al capítulo',!m.ve('#casas')&&m.ve('.tabs')&&m.$('#fam').getAttribute('aria-pressed')==='false'&&!/Familias/.test(m.$('#panel').textContent.slice(0,20)));barra('de vuelta');ok(T+'hay mapa',m.$$('#ov text').length>3);
 ok(T+'sin errores',!err.length,err.join(' · '));m.fig.style.display='none';di(T+'listo')}
pinta();document.title='Listo'}
