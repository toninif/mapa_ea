/* fichas de personajes, saltos a capítulos anteriores y paso a la ruta siguiente, en cada tamaño */
async function pruebaSalto(tams,ok,errores){
 for(const[w,h]of tams)for(const men of['1','0']){
  const T=w+'x'+h+' menú '+men+' ',m=await marco(w,h,'cap-18',{'mapas-menu':men,'mapas-menu-celular':men});
  m.W.addEventListener('error',e=>errores.push(T+e.message));Object.defineProperty(m.d,'hidden',{value:true});
  const cruza=(a,b)=>{if(!m.ve(a)||!m.ve(b))return false;const p=m.c(a),q=m.c(b);return p.left<q.right-1&&p.right>q.left+1&&p.top<q.bottom-1&&p.bottom>q.top+1};
  const entra=s=>{const a=m.c(s);return a.left>=-1&&a.top>=-1&&a.right<=w+1&&a.bottom<=h+1};
  const busca=async t=>{if(!m.ve('#q'))m.clic('#lupa');await espera(30);const q=m.$('#q');q.value=t;q.dispatchEvent(new m.W.Event('input',{bubbles:true}));await espera(10);return m.$$('#res button')};
  const r=await busca('turgon');
  ok(T+'busca Turgon',r[0]&&r[0].dataset.g!==undefined&&entra('#res'));
  if(r[0])r[0].click();
  await espera(60);
  ok(T+'ficha de Turgon',m.ve('#card')&&m.$('#card h4').textContent==='Turgon'&&entra('#card'));
  for(const o of['.tabs','#rei','.zoom','aside','#razas'])ok(T+'la ficha no pisa '+o,!cruza('#card',o));
  ok(T+'chips entran',m.$$('#card .chips button').every(b=>b.getBoundingClientRect().right<=m.c('#card').right));
  const c=m.$$('#card [data-ruta]').find(b=>b.dataset.cap==='15');if(c)c.click();
  await espera(480);
  ok(T+'salta al 15',m.$('#cap').value==='15'&&m.ve('#vuelta')&&m.$('#vuelta').textContent.includes('18'));
  if(m.$('#rei').getAttribute('aria-pressed')!=='true')m.$('#rei').click();
  await espera(20);
  ok(T+'volver a la vista',entra('#vuelta'));
  for(const o of['.tabs','#rei','.zoom','aside','#razas','#tira'])ok(T+'volver no pisa '+o,!cruza('#vuelta',o),JSON.stringify([m.c('#vuelta'),m.c(o)]));
  if(m.c('#map').height>300)for(const e of m.$$('#ov [data-s]')){const a=e.getBoundingClientRect(),y=(a.top+a.bottom)/2,x=(a.left+a.right)/2;
    const tapa=[m.c('#vuelta'),m.c('#razas')].some(z=>x>z.left&&x<z.right&&y>z.top&&y<z.bottom);ok(T+'número libre '+e.textContent,!tapa&&x>0&&x<w,Math.round(x)+','+Math.round(y))}
  m.$('#vuelta').click();await espera(60);
  ok(T+'vuelve al 18',m.$('#cap').value==='18'&&!m.ve('#vuelta'));
  let n=0;const caja=()=>m.ve('#tira')?'#tira':'#panel';
  for(;n<80;n++){const b=m.$(caja()+' [data-mv="1"]');if(!b||b.disabled)break;b.click();await espera(5)}
  ok(T+'recorre las seis rutas seguidas',n===27&&m.$('#panel [aria-expanded=true]').dataset.ruta==='r18f',n);
  if(men==='1')ok(T+'botón a la vista',m.c('#panel .walk').top>=m.c('#panel').top-2&&m.c('#panel .walk').bottom<=m.c('#panel').bottom);
  m.f.hidden=true;localStorage.clear()}
}
async function pruebas(){
const pre=document.createElement('pre');pre.style.width='100%';document.body.append(pre);const t00=performance.now();const lin=[];let bien=0,mal=0;
const ok=(n,c,x='')=>{if(c)bien++;else{mal++;lin.push('MAL  '+n+' '+x)}pre.textContent=`bien ${bien}, mal ${mal}\n`+lin.join('\n')};const di=t=>{lin.push(t);pre.textContent=`bien ${bien}, mal ${mal}\n`+lin.join('\n')};
const vista=m=>m.$('#ter').getAttribute('transform'),num=t=>t.match(/-?[\d.]+/g).map(Number);
const tams=(Q.get('t')||'1440x860,1000x700,412x765,412x690,360x640,870x330,800x360,768x1024').split(',').map(t=>t.split('x').map(Number));
const errores=[];
for(const[w,h]of Q.has('todo')||Q.has('reinos')||Q.has('nombres')||Q.has('salto')?[]:tams){const T=w+'x'+h+' ';
 const m=await marco(w,h,'cap-14');m.W.addEventListener('error',e=>errores.push(T+e.message));
 const lateral=w>860||(w>=560&&h<=520),bajo=h<=520&&w>=560;
 const dentro=(s,l=0)=>{const a=m.c(s);return a.left>=-1&&a.top>=-1-l&&a.right<=w+1&&a.bottom<=h+1};
 const cruza=(a,b)=>{if(!m.ve(a)||!m.ve(b))return false;const p=m.c(a),q=m.c(b);return p.left<q.right-1&&p.right>q.left+1&&p.top<q.bottom-1&&p.bottom>q.top+1};
 ok(T+'abre con menú',m.ve('#panel')&&m.ve('.libros')&&m.ve('#men'));ok(T+'botón dice Ocultar',m.$('#men').getAttribute('aria-label')==='Ocultar menú');
 const mapa0=m.c('#map');di(`${T}mapa con menú ${Math.round(mapa0.width)}x${Math.round(mapa0.height)} (${Math.round(mapa0.width*mapa0.height/w/h*100)}%)`);
 for(const s of['#men','.nav','#cap'])ok(T+'dentro '+s,dentro(s));ok(T+'panel útil',m.c('#panel').height>150,m.c('#panel').height);
 ok(T+'sin desborde',m.d.documentElement.scrollWidth<=w&&m.d.documentElement.scrollHeight<=h,m.d.documentElement.scrollWidth+'x'+m.d.documentElement.scrollHeight);
 for(const s of['.libros button','.nav button'])m.$$(s).forEach(b=>ok(T+'texto entra '+b.textContent,b.scrollWidth<=b.clientWidth+1,b.scrollWidth+'>'+b.clientWidth));
 ok(T+'título no pisa botón',!m.ve('h1')||m.c('h1').width<3||!cruza('h1','#men'));
 // ocultar
 m.clic('#men');await espera(500);const mapa1=m.c('#map');di(`${T}mapa sin menú ${Math.round(mapa1.width)}x${Math.round(mapa1.height)} (${Math.round(mapa1.width*mapa1.height/w/h*100)}%)`);
 ok(T+'panel oculto',!m.ve('#panel')&&!m.ve('.libros'));ok(T+'fila capítulo a la vista',m.ve('#cap')&&m.ve('#prev')&&m.ve('#next')&&m.ve('#lupa')&&dentro('.nav'));ok(T+'mapa creció',mapa1.width*mapa1.height>mapa0.width*mapa0.height);
 ok(T+'botón dice Mostrar',m.$('#men').getAttribute('aria-label')==='Mostrar menú');ok(T+'select ancho',m.c('#cap').width>=130,m.c('#cap').width);
 ok(T+'aside no pisa tabs',!cruza('aside','.tabs')&&!cruza('aside','#rei'));ok(T+'tabs no pisa reinos',!cruza('.tabs','#rei'));ok(T+'aside no pisa zoom',!cruza('aside','.zoom'));
 // capítulo con ruta y tira
 for(let i=0;i<4&&!m.ve('#tira');i++){m.clic('#next');await espera(480)}
 ok(T+'tira a la vista',m.ve('#tira'),m.$('#cap').value);ok(T+'tira no pisa zoom',!cruza('#tira','.zoom'));ok(T+'tira no pisa aside',!cruza('#tira','aside'));ok(T+'tira no pisa barra',!cruza('#tira','.bar'));
 let max=0;for(let i=0;i<40;i++){const b=m.$('#tira [data-mv="1"]');if(b.disabled)break;b.click();await espera(20);max=Math.max(max,m.c('#tira').height);ok(T+'tira paso no pisa',!cruza('#tira','.bar')&&!cruza('#tira','aside')&&!cruza('#tira','.zoom'))}
 await espera(480);{const s=m.$('#panel [aria-current] em').textContent;const n=m.$('#ov [data-s] rect[fill^="var(--r"]');ok(T+'número actual dibujado',!!n);if(n){const a=n.getBoundingClientRect(),t=m.c('#tira');const x=(a.left+a.right)/2,y=(a.top+a.bottom)/2;ok(T+'número actual no queda detrás de la tira',!(x>t.left&&x<t.right&&y>t.top&&y<t.bottom),s);ok(T+'número actual en pantalla',x>0&&x<w&&y>mapa1.top&&y<mapa1.bottom)}}
 m.$('#tira .x').click();await espera(480);ok(T+'x vuelve a la ruta',m.ve('#tira.corta')&&!m.$('#panel [aria-current]'));m.$('#tira .x').click();ok(T+'x quita la tira',!m.ve('#tira'));
 {const n=m.$('#ov [data-s]');if(n){const a=n.getBoundingClientRect(),x=(a.left+a.right)/2,y=(a.top+a.bottom)/2;m.pe(n,'pointerdown',x,y);m.pe(n,'pointerup',x,y);await espera(60);ok(T+'tocar un número muestra la tira',m.ve('#tira')&&!m.$('#tira').classList.contains('corta'))}}
 // buscador flotante
 m.clic('#lupa');await espera(50);ok(T+'buscador abre',m.ve('#q')&&dentro('.find'));m.$('#q').value='gon';m.$('#q').dispatchEvent(new m.W.Event('input',{bubbles:true}));ok(T+'resultados',m.$$('#res button').length>0&&dentro('#res'));m.$('#res button').click();await espera(480);ok(T+'elige y cierra',!m.ve('#q')&&m.ve('#card'));ok(T+'ficha no pisa',!cruza('#card','.bar')&&!cruza('#card','aside')&&!cruza('#card','.zoom')&&dentro('#card'));ok(T+'con ficha no hay tira',!m.ve('#tira'));
 {const c=m.$('#ov .foc');if(c){const a=c.getBoundingClientRect(),q=m.c('#card');ok(T+'lugar buscado a la vista',a.right>0&&a.left<w&&(a.bottom<=q.top+4||a.left>=q.right-4||a.right<=q.left),JSON.stringify([a.top,a.bottom,q.top]))}else ok(T+'lugar buscado con nombre',false)}
 m.$('#card .x').click();ok(T+'cierra ficha y vuelve la tira',!m.ve('#card')&&m.ve('#tira'));
 // el encuadre a mano se respeta
 {const c=m.c('#map'),x=c.left+c.width/2,y=c.top+c.height/2,g=m.$('#map');const a=num(vista(m));m.pe(g,'pointerdown',x,y);m.pe(g,'pointermove',x+20,y+10);m.pe(g,'pointermove',x+40,y+20);m.pe(g,'pointerup',x+40,y+20);const b=num(vista(m));ok(T+'arrastra',Math.abs(b[0]-a[0]-40)<1&&Math.abs(b[1]-a[1]-20)<1,JSON.stringify([a,b]));
  // pellizco: el punto entre los dedos queda entre los dedos
  const cx=x+10,cy=y,V=num(vista(m)),pt=[(cx-V[0])/V[2],(cy-c.top-V[1])/V[2]];m.pe(g,'pointerdown',cx-40,cy,1);m.pe(g,'pointerdown',cx+40,cy,2);m.pe(g,'pointermove',cx-40,cy,1);for(let i=1;i<=10;i++){m.pe(g,'pointermove',cx-40-i*3,cy-i*2,1);m.pe(g,'pointermove',cx+40+i*5,cy-i*2,2)}m.pe(g,'pointerup',cx-70,cy-20,1);m.pe(g,'pointerup',cx+90,cy-20,2);
  const U=num(vista(m)),r=[pt[0]*U[2]+U[0],pt[1]*U[2]+U[1]+c.top];ok(T+'pellizco agranda',Math.abs(U[2]/V[2]-2)<.03||U[2]>=4.99,U[2]/V[2]);ok(T+'pellizco sigue los dedos',Math.hypot(r[0]-(cx+10),r[1]-(cy-20))<2,JSON.stringify([r,cx+10,cy-20]));
  const Z=num(vista(m)),p0=m.c('#map');m.clic('#men');await espera(480);const Y=num(vista(m)),p1=m.c('#map');ok(T+'abrir menú no mueve el mapa puesto a mano',Math.abs(Z[0]+p0.left-Y[0]-p1.left)<1.2&&Math.abs(Z[1]+p0.top-Y[1]-p1.top)<1.2&&Z[2]===Y[2],JSON.stringify([Z,Y]))}
 ok(T+'menú de vuelta',m.ve('#panel')&&!m.ve('#tira'));ok(T+'se recuerda',Object.keys(m.W.localStorage).filter(k=>k.startsWith('mapas-menu')).map(k=>k+'='+m.W.localStorage[k]).join()===(lateral&&!bajo?'mapas-menu=1':'mapas-menu-celular=1'),JSON.stringify({...m.W.localStorage}));
 // hoja que se arrastra
 if(!lateral){const b=m.$('#men');const mueve=async(a,z,n=8,ms=16)=>{const x=w/2;m.pe(b,'pointerdown',x,a);for(let i=1;i<=n;i++){await espera(ms);m.pe(b,'pointermove',x,a+(z-a)*i/n)}await espera(40);m.pe(b,'pointermove',x,z);await espera(20);m.pe(b,'pointermove',x,z);m.pe(b,'pointerup',x,z);b.click();await espera(480)};
  let y=m.c('#men').top+15;await mueve(y,h*.35);ok(T+'hoja queda donde se suelta',Math.abs(m.c('#men').top+15-h*.35)<h*.02,m.c('#men').top+15-h*.35);
  y=m.c('#men').top+15;await mueve(y,h-20,6,10);ok(T+'hoja se cierra al bajarla',!m.ve('#panel'));y=m.c('#men').top+15;await mueve(y,h*.5);ok(T+'hoja se abre al subirla',m.ve('#panel')&&dentro('#men'),m.c('aside').height);
  b.click();await espera(30);ok(T+'un toque la oculta',!m.ve('#panel'));b.click();await espera(30);ok(T+'otro toque la muestra',m.ve('#panel'))}
 // girar el teléfono
 if(!lateral&&w<500){m.clic('#men');m.f.style.width=(h+105)+'px';m.f.style.height=(w-82)+'px';await espera(500);ok(T+'girado: sigue oculto',!m.ve('#panel')&&m.ve('#cap'));ok(T+'girado: mapa entero',m.c('#map').width===h+105)}
 m.fig.remove();localStorage.clear()}
 // todos los capítulos
 if(Q.has('todo')){for(const[w,h]of tams){const m=await marco(w,h,'cap-1',{'mapas-menu':'0','mapas-menu-celular':'0'});m.W.addEventListener('error',e=>errores.push(e.message));m.W.matchMedia;let n=0,pasos=0;
  for(let l=0;l<3;l++){m.$$('#libros button')[l].click();await espera(30);while(!m.$('#prev').disabled)m.$('#prev').click();for(;;){n++;const nr=m.$$('#panel .rt').length;for(let r=0;r<nr;r++){const b=m.$$('#panel .rt')[r];if(b.getAttribute('aria-expanded')!=='true')b.click();for(let k=0;k<60;k++){const s=m.$('#tira [data-mv="1"]');if(m.$('#tira').hidden||s.disabled)break;s.click();pasos++;const a=m.c('#tira'),z=m.c('.zoom'),t=m.c('.bar'),e=m.c('aside');if(a.top<t.bottom||a.right>z.left||(a.bottom>e.top&&a.top<e.bottom&&a.left<e.right))ok(w+' tira pisa '+m.$('#cap').selectedOptions[0].text+' '+k,false,JSON.stringify([a.top,t.bottom]))}
    }
    for(const b of m.$$('#panel [data-l]').map(b=>b.dataset.l)){m.$(`#panel [data-l="${b}"]`).click();const c=m.c('#card');const pisa=q=>{const z=m.c(q);return z.width&&c.left<z.right-1&&c.right>z.left+1&&c.top<z.bottom-1&&c.bottom>z.top+1};if(m.$('#card').hidden||pisa('.tabs')||pisa('#rei')||pisa('#razas'))ok(w+' ficha '+b,false,c.top+' '+m.c('.bar').bottom)}
    if(m.$('#next').disabled)break;m.$('#next').click();await espera(4)}}
  di(`${w}x${h}: ${n} capítulos y ${pasos} pasos recorridos`);ok(w+' capítulos',n===110,n);m.fig.remove()}}

 // nombres de reinos que se ven al abrir cada capítulo, contra otra versión
 if(Q.has('nombres')){for(const[w,h]of tams)for(const men of['1','0']){const P={'mapas-menu':men,'mapas-menu-celular':men},v=await marco(w,h,'cap-14',P,Q.get('viejo')),n=await marco(w,h,'cap-14',P);for(const m of[v,n])Object.defineProperty(m.d,'hidden',{value:true});
   const L=+(Q.get('libro')||0);if(L)for(const m of[v,n]){m.$$('#libros button')[L].click();await espera(40);while(!m.$('#prev').disabled)m.$('#prev').click();await espera(460);if(m.$('#rei').getAttribute('aria-pressed')!=='true')m.$('#rei').click()}
   let tv=0,tn=0,vis=0;const pierde={},gana={},pisan={};
   for(let i=0;i<70;i++){await espera(460);for(const m of[v,n])if(!m.$('#rei').hidden&&m.$('#rei').getAttribute('aria-pressed')!=='true')m.$('#rei').click();await espera(460);if(!n.$('#rei').hidden&&n.$('#rei').getAttribute('aria-pressed')==='true'){vis++;const q=m=>m.$$('#ov .who').map(e=>e.previousElementSibling.textContent),a=q(v),b=q(n);tv+=a.length;tn+=b.length;for(const x of a)if(!b.includes(x))pierde[x]=(pierde[x]||0)+1;for(const x of b)if(!a.includes(x))gana[x]=(gana[x]||0)+1;
     const R=n.$$('#ov text').filter(e=>!e.closest('[data-s]')).map(e=>[e.getBoundingClientRect(),e.textContent,e.dataset.p,e.classList.contains('who')]);for(const[a,t,p,q]of R)if(q)for(const[b,u,r]of R)if(p!==r){const x=Math.min(a.right,b.right)-Math.max(a.left,b.left),y=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);if(x>3&&y>8)pisan[t+' / '+u]=1}}
    if(n.$('#next').disabled)break;v.$('#next').click();n.$('#next').click()}
   di(`${w}x${h} menú ${men}: ${vis} capítulos, nombres ${tv} antes y ${tn} ahora. Pierde ${JSON.stringify(pierde)} Gana ${JSON.stringify(gana)} Pisan ${JSON.stringify(pisan)}`);v.fig.remove();n.fig.remove()}}

 // los reinos
 if(Q.has('reinos')){
  if(Q.get('reinos')==='s'){ // el Silmarillion tiene que quedar igual que antes
   const v=await marco(1300,800,'cap-0',{},Q.get('viejo')),n=await marco(1300,800,'cap-0');for(const m of[v,n])Object.defineProperty(m.d,'hidden',{value:true});let k=0,con=0;
   for(let i=0;i<60;i++){const h=v.$('#cap').value;for(const j of v.$$('#tabs button').keys()){for(const m of[v,n])m.$$('#tabs button')[j].click();await espera(5);
     const est=m=>[m.$('#rei').hidden,m.$('#rei').getAttribute('aria-pressed'),m.$$('#ter [data-r]').filter(e=>e.style.display!=='none').length];
     for(let z=0;z<2;z++){k++;const A=est(v),B=est(n);ok('silm '+h+' '+j+' botón',A[0]===B[0]&&A[1]===B[1],JSON.stringify([A,B]));if(!A[0]&&A[1]==='true')con++;
      const ta=v.$$('#ov text').map(e=>e.textContent).join('|'),tb=n.$$('#ov text').map(e=>e.textContent).join('|');ok('silm '+h+' '+j+' rótulos',ta===tb||B[1]==='true',ta.slice(0,200)+' <> '+tb.slice(0,200));ok('silm '+h+' referencias',n.ve('#razas')===(B[1]==='true'&&!B[0])&&!!n.$('#pueblos').textContent===n.ve('#razas'));
      if(!A[0]){v.$('#rei').click();n.$('#rei').click();await espera(5)}else break}}
    if(v.$('#next').disabled)break;v.$('#next').click();n.$('#next').click();await espera(480)}
   di('silmarillion: '+k+' vistas comparadas, '+con+' con reinos')}
  else for(const[w,h]of tams){const m=await marco(w,h,'hobbit-1',{'mapas-menu':'1','mapas-menu-celular':'1'});m.W.addEventListener('error',e=>errores.push(e.message));const T=w+'x'+h+' ';let vistas=0,nombres=0,numeros=0;const pisan={},razas=new Set(),altos=[];Object.defineProperty(m.d,'hidden',{value:true});if(Q.has('sin'))m.clic('#men');
   const todos={h:['h',1],a:['a',2]};
   for(const l of[1,2]){m.$$('#libros button')[l].click();await espera(30);while(!m.$('#prev').disabled)m.$('#prev').click();if(m.$('#rei').getAttribute('aria-pressed')!=='true'){if(m.$('#rei').hidden)m.$$('#tabs button')[0].click();ok(T+'botón a la vista en Tierra Media',m.ve('#rei'));m.$('#rei').click()}
    for(;;){const cap=m.$('#cap').value;ok(T+cap+' sigue prendido',m.$('#rei').getAttribute('aria-pressed')==='true');
     {const libre=(q)=>{const z=m.ve('#razas')&&m.c('#razas'),b=m.c('.tabs'),M=m.c('#map');for(const e of m.$$('#ov [data-s]')){const a=e.getBoundingClientRect(),x=(a.left+a.right)/2,y=(a.top+a.bottom)/2;numeros++;const mal=z&&x>z.left&&x<z.right&&y>z.top&&y<z.bottom;if(mal&&(q||M.height>300))ok(T+cap+' número detrás de la referencia '+e.textContent+' '+m.$('#panel [aria-current] b')?.textContent,false,Math.round(y)+' '+Math.round(z.bottom))}};
      for(let k=0;k<m.$$('#panel .rt').length;k++){const b=m.$$('#panel .rt')[k];if(b.getAttribute('aria-expanded')!=='true')b.click();libre(1);if(Q.has('pasos'))for(;;){const s=m.$('#panel [data-mv="1"]');if(!s||s.disabled)break;s.click();const n=m.$('#ov [data-s] rect[fill^="var(--r"]');if(n&&m.ve('#razas')){const a=n.getBoundingClientRect(),z=m.c('#razas'),x=(a.left+a.right)/2,y=(a.top+a.bottom)/2;numeros++;ok(T+cap+' paso actual libre',!(x>z.left&&x<z.right&&y>z.top&&y<z.bottom),Math.round(y)+' '+Math.round(z.bottom))}}}}
     for(const j of m.$$('#tabs button').keys()){m.$$('#tabs button')[j].click();await espera(Q.has('pasos')?0:4);const mapa=m.$$('#tabs button')[j].textContent,D=T+cap+' '+mapa+' ';vistas++;
      const vis=m.$$('#ter [data-r]').filter(e=>e.style.display!=='none').length,who=m.$$('#ov .who');nombres+=who.length;
      const oculto=m.$('#rei').hidden;ok(D+'botón',oculto===['La Comarca','El Pelennor','La Montaña Solitaria'].includes(mapa));if(oculto)ok(D+'sin reinos',!m.ve('#razas')&&!who.length,vis+' '+who.length);
      else{ok(D+'hay reinos',vis>0,vis);ok(D+'referencias',m.$$('#razas span').length>0&&m.c('#razas').right<=m.c('#map').right&&m.c('#razas').bottom<m.c('#map').bottom);razas.add(mapa+': '+[...m.$('#razas').children].map(e=>e.tagName==='DIV'?e.firstChild.textContent+' ('+[...e.children].slice(1).map(x=>x.textContent).join(', ')+')':e.textContent).join(', '));altos.push(Math.round(m.c('#razas').height))}
      for(const e of who)ok(D+'nombre sano',/^[\p{L} ]+$/u.test(e.textContent),e.textContent);
      const R=m.$$('#ov text').filter(e=>!e.closest('[data-s]')).map(e=>[e.getBoundingClientRect(),e.textContent,e.dataset.p,e.classList.contains('who')]);
      for(const[a,t,p,q]of R)if(q)for(const[b,u,r]of R)if(p!==r){const x=Math.min(a.right,b.right)-Math.max(a.left,b.left),y=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);if(x>3&&y>8)pisan[mapa+': '+t+' / '+u]=(pisan[mapa+': '+t+' / '+u]||0)+1}}
     if(m.$('#next').disabled)break;m.$('#next').click();await espera(4)}}
   ok(T+'ningún nombre pisa otro',!Object.keys(pisan).length,JSON.stringify(pisan));
   // cambiar de libro en el mismo mapa
   m.$$('#libros button')[0].click();await espera(60);for(let i=0;i<60&&!m.$$('#tabs button').some(b=>b.textContent==='Tierra Media');i++)m.$('#next').click();
   m.$$('#tabs button').find(b=>b.textContent==='Tierra Media').click();ok(T+'Silmarillion en Tierra Media sin botón',m.$('#rei').hidden);m.$$('#libros button')[1].click();await espera(60);m.$$('#tabs button').find(b=>b.textContent==='Tierra Media').click();ok(T+'de vuelta en El Hobbit, con botón',!m.$('#rei').hidden);
   if(m.$('#rei').getAttribute('aria-pressed')==='true')m.$('#rei').click();ok(T+'apagado no deja nada',!m.$$('#ov .who').length&&!m.$$('#ter [data-r]').some(e=>e.style.display!=='none'&&m.W.getComputedStyle(e.parentNode).display!=='none')&&!m.ve('#razas')&&!m.$('#pueblos').textContent,m.$$('#ov .who').length);
   di(T+vistas+' vistas, '+nombres+' nombres, '+numeros+' números, referencia de '+Math.min(...altos)+' a '+Math.max(...altos)+' px. '+(Q.has('sin')?'':[...razas].join(' / ')));m.fig.remove()}}
 localStorage.clear();if(Q.has('salto'))await pruebaSalto(tams,ok,errores);di('errores: '+(errores.join(' / ')||'ninguno'));di('FIN '+Math.round((performance.now()-t00)/1000)+' s');document.title='Listo'}
