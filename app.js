'use strict';
/* ============ IMPOSTAZIONI ============ */
const PROPRIETARIO='Fabio6670', ARCHIVIO='immagini-archivio', RAMO='main';
const LIMITE=1024*1024*1024, AVVISO=800*1024*1024, MAXFILE=40*1024*1024;
const ADMIN=!!window.ADMIN, VERSIONE=16; /* a ogni modifica: usare ./versione.sh, che la cambia dappertutto */
const ALBUM=[
 {k:'buongiorno',n:'Buongiorno',bk:'radial-gradient(#fff8 4px,#0000 4.5px) 0 0/22px 22px,radial-gradient(#fff8 4px,#0000 4.5px) 11px 11px/22px 22px,#f0c56b',c:'#7d4c12',p:'#f0be5a'},
 {k:'buonanotte',n:'Buonanotte',bk:'radial-gradient(#fff7 4px,#0000 4.5px) 0 0/22px 22px,radial-gradient(#fff7 4px,#0000 4.5px) 11px 11px/22px 22px,#dd9c9c',c:'#7e3030',p:'#e58c93'},
 {k:'frasi',n:'Frasi',bk:'repeating-linear-gradient(90deg,#a3bcae 0 15px,#c0d2c7 15px 30px)',c:'#8a5520',cc:'#3c5a4a',p:'#f0be5a'},
 {k:'frasi-spirituali',n:'Frasi spirituali',bk:'repeating-linear-gradient(45deg,#c9a4b8 0 11px,#d9bccb 11px 22px)',c:'#623650',p:'#dfa9c4'},
 {k:'bacheca',n:'Bacheca',bk:'radial-gradient(#fff7 5px,#0000 5.5px) 0 0/30px 30px,repeating-linear-gradient(0deg,#e9cfa6 0 13px,#e3c597 13px 26px)',c:'#7a4a2c',p:'#e9a77c'},
 {k:'storielle',n:'Storielle',bk:'radial-gradient(#fff8 4px,#0000 4.5px) 0 0/22px 22px,radial-gradient(#fff8 4px,#0000 4.5px) 11px 11px/22px 22px,#a5c6dc',c:'#2c5673',p:'#8fbad6'}];
const album=k=>ALBUM.find(a=>a.k===k);

/* ============ ATTREZZI ============ */
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const P={casa:'<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',cuo:'<path d="M12 20s-8-5-8-11a4.3 4.3 0 0 1 8-2 4.3 4.3 0 0 1 8 2c0 6-8 11-8 11z"/>',pla:'<path d="M8 5l11 7-11 7z"/>',piu:'<path d="M12 5v14M5 12h14"/>',ind:'<path d="M15 5l-7 7 7 7"/>',ok:'<path d="M5 12l5 5 9-10"/>',su:'<path d="M12 19V6M6 11l6-6 6 6"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',inv:'<path d="M4 12l16-8-6 16-3-6z"/>',gri:'<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',ces:'<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>',pun:'<path d="M5 12h.01M12 12h.01M19 12h.01"/>',giu:'<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',son:'<path d="M4 10v4h4l5 4V6L8 10zM16.500 9a4 4 0 0 1 0 6"/>',mut:'<path d="M4 10v4h4l5 4V6L8 10zM17 10l4 4M21 10l-4 4"/>'};
const I=(n,s=24,w,pieno)=>`<svg class="ic${pieno?' pieno':''}" width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true"${w?` style="stroke-width:${w}"`:''}>${P[n]}</svg>`;
const dec=(f,x,y,w,h,o=1,r=0)=>`<i class="d" style="${x<0||x<206?'left:'+x+'px':'right:'+(412-x-w)+'px'};top:${y}px;width:${w}px;height:${h}px;opacity:${o};transform:rotate(${r}deg);background-image:url(img/${f}.webp)"></i>`;
const mem={leggi(k,v=null){try{const x=localStorage.getItem('raf.'+k);return x===null?v:JSON.parse(x)}catch(e){return v}},scrivi(k,v){try{localStorage.setItem('raf.'+k,JSON.stringify(v))}catch(e){}},togli(k){try{localStorage.removeItem('raf.'+k)}catch(e){}}};
const mb=n=>n>=1024*1024*1024?(n/1073741824).toFixed(1).replace('.',',')+' GB':n>=10485760?Math.round(n/1048576)+' MB':(Math.max(n,52429)/1048576).toFixed(1).replace('.',',')+' MB';
const dur=s=>Math.floor(Math.round(s)/60)+':'+String(Math.round(s)%60).padStart(2,'0');
const quante=n=>n===1?'1 immagine':n+' immagini';
const attesa=ms=>new Promise(r=>setTimeout(r,ms));
let tAv;function avviso(t,ms=3200){$('.avviso')?.remove();const d=document.createElement('div');d.className='avviso';d.setAttribute('role','status');d.textContent=t;document.body.append(d);clearTimeout(tAv);tAv=setTimeout(()=>d.remove(),ms)}
function chiedi(titolo,testo,si,no='Annulla'){return new Promise(r=>{const d=document.createElement('div');d.className='velo';d.innerHTML=`<div role="dialog" aria-modal="true"><h2>${esc(titolo)}</h2><p>${esc(testo)}</p><div class="due"><button class="b bia" data-r="0">${esc(no)}</button><button class="b" data-r="1">${esc(si)}</button></div></div>`;d.onclick=e=>{const b=e.target.closest('[data-r]');if(!b&&e.target!==d)return;d.remove();r(b?.dataset.r==='1')};document.body.append(d);$('[data-r="1"]',d).focus()})}

/* ============ GITHUB ============ */
let chiave=mem.leggi('chiave');
class Err extends Error{constructor(st,m){super(m);this.st=st}}
async function gh(via,{metodo='GET',corpo,grezzo}={}){
  let r;
  try{r=await fetch(`https://api.github.com/repos/${PROPRIETARIO}/${ARCHIVIO}/${via}`,{method:metodo,cache:'no-store',headers:{Authorization:'Bearer '+chiave,Accept:grezzo?'application/vnd.github.raw+json':'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28'},body:corpo?JSON.stringify(corpo):undefined})}
  catch(e){throw new Err(0,'rete')}
  if(!r.ok)throw new Err(r.status,await r.text().catch(()=>''));
  return grezzo?r.blob():r.json();
}
const testa=async()=>(await gh('git/ref/heads/'+RAMO)).object.sha;
const a64=b=>new Promise((s,n)=>{const f=new FileReader;f.onload=()=>s(f.result.slice(f.result.indexOf(',')+1));f.onerror=()=>n(f.error);f.readAsDataURL(b)});
const caricaBlob=async b=>(await gh('git/blobs',{metodo:'POST',corpo:{content:await a64(b),encoding:'base64'}})).sha;

/* stato: albero dei file (la verita') + stato.json (cuori, gia' mandate, cestino) */
let S={nome:'',copertina:'',v:{}}, elenco=[], mini={}, peso=0, pronto=false;
let coda=mem.leggi('coda',[]);
const TIPI={jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',webp:'image/webp',gif:'image/gif',mp4:'video/mp4',mov:'video/quicktime',webm:'video/webm'};
const applica=(st,ops)=>{for(const o of ops){const v=st.v[o.i]=st.v[o.i]||{};if(o.x===null||o.x===0)delete v[o.k];else v[o.k]=o.x;if(!Object.keys(v).length)delete st.v[o.i]}return st};
function componi(albero,st){
  S=applica(JSON.parse(JSON.stringify(st)),coda);elenco=[];mini={};peso=0;
  for(const f of albero){
    if(f.type!=='blob')continue;peso+=f.size||0;
    const m=f.path.match(/^([^/]+)\/([^/.]+)\.(\w+)$/);if(!m)continue;
    if(m[1]==='mini'){mini[m[2]]=f.sha;continue}
    if(!album(m[1])||!TIPI[m[3]])continue;
    elenco.push({i:m[2],a:m[1],e:m[3],sha:f.sha,p:f.path,b:f.size||0,video:TIPI[m[3]].startsWith('video')});
  }
  arricchisci();
}
function arricchisci(){for(const x of elenco){const v=S.v[x.i]||{};x.f=v.f;x.s=v.s;x.t=v.t;x.d=v.d;x.q=v.q||0}elenco.sort((a,b)=>b.q-a.q||(a.i<b.i?-1:1))}
async function leggi(comm){
  const c=await gh('git/commits/'+comm),t=await gh(`git/trees/${c.tree.sha}?recursive=1`);
  const f=t.tree.find(x=>x.path==='stato.json');let st={nome:'',copertina:'',v:{}};
  if(f){try{st=Object.assign(st,JSON.parse(await(await gh('git/blobs/'+f.sha,{grezzo:1})).text()))}catch(e){if(e instanceof Err)throw e}}
  st.v=st.v||{};
  return{comm,albero:t.tree,radice:c.tree.sha,st};
}
/* "noto" e' l'ultima situazione conosciuta dell'archivio: evita di rileggerlo prima di ogni scrittura.
   Se intanto e' cambiato da un altro telefono GitHub rifiuta la scrittura (422) e allora si rilegge. */
let noto=null;
const imposta=()=>{componi(noto.albero,noto.st);mem.scrivi('ultimo',{albero:noto.albero.map(({path,type,sha,size})=>({path,type,sha,size})),st:noto.st});pronto=true;anticipa()};
async function aggiorna(){noto=await leggi(await testa());imposta()}
let fila=Promise.resolve();
const inFila=f=>{const p=fila.then(f,f);fila=p.catch(()=>{});return p};
/* una sola scrittura per volta; se nel frattempo l'archivio e' cambiato si rilegge e si riprova */
const salva=(voci,ops,msg)=>inFila(async()=>{
  for(let g=0;;g++){
    const r=g===0&&noto||await leggi(await testa());const st=applica(JSON.parse(JSON.stringify(r.st)),ops);
    const tree=[...voci.map(v=>({path:v.path,mode:'100644',type:'blob',sha:v.sha}))];
    tree.push({path:'stato.json',mode:'100644',type:'blob',content:JSON.stringify(st)});
    try{
      const t=await gh('git/trees',{metodo:'POST',corpo:{base_tree:r.radice,tree}});
      const c=await gh('git/commits',{metodo:'POST',corpo:{message:msg,tree:t.sha,parents:[r.comm]}});
      await gh('git/refs/heads/'+RAMO,{metodo:'PATCH',corpo:{sha:c.sha,force:false}});
      const via=new Set(voci.map(v=>v.path));
      noto={comm:c.sha,radice:t.sha,st,albero:r.albero.filter(f=>!via.has(f.path)).concat(voci.filter(v=>v.sha).map(v=>({path:v.path,type:'blob',sha:v.sha,size:v.b})))};
      return;
    }catch(e){noto=null;if(g<4&&(e.st===422||e.st===409)){await attesa(400*(g+1));continue}throw e}
  }
});
let tCoda,svuotando=false;
function segna(i,k,x){coda.push({i,k,x});mem.scrivi('coda',coda);applica(S,[{i,k,x}]);arricchisci();clearTimeout(tCoda);tCoda=setTimeout(svuotaCoda,5000)}
async function svuotaCoda(){
  clearTimeout(tCoda);const n=coda.length;if(!n||!chiave||svuotando)return;let n0=0;
  const ops=coda.slice(0,n);
  svuotando=true;
  try{await salva([],ops,'Segni aggiornati');coda=coda.slice(n);mem.scrivi('coda',coda)}catch(e){n0=-1/* resta in coda, si riprova */}
  svuotando=false;if(n0===0&&coda.length)tCoda=setTimeout(svuotaCoda,3000);
}
/* "Gia' mandata": su Android la condivisione non sempre risponde (o la pagina viene chiusa mentre e' aperto WhatsApp).
   Quindi si annota l'immagine prima di aprire la condivisione, e se si passa a un'altra app vale come mandata. */
let inviando=null, diario=null, tDia;
/* diario tecnico provvisorio dell'ultimo invio (solo tempi ed esiti), per capire i telefoni che si comportano in modo diverso */
const nota=t=>{if(diario&&diario.r.length<14)diario.r.push(t+'+'+(Date.now()-diario.q))};
const salvaDiario=(ms=2500)=>{clearTimeout(tDia);tDia=setTimeout(()=>{if(!diario)return;const d=diario;diario=null;segna('_diario','d'+(d.q%8),new Date(d.q).toISOString().slice(5,19)+' '+d.e+' '+d.r.join(' '))},ms)};
const inizioInvio=x=>{inviando={i:x.i};diario={q:Date.now(),e:x.e+Math.round(x.b/1e5)/10,r:[]}};
function fineInvio(ok){
  const p=inviando;inviando=null;if(!p||!ok)return;nota('SEGNO');
  if(!(S.v[p.i]||{}).s)segna(p.i,'s',1);
  if(rotta.v==='foto'&&rotta.i===p.i&&$('#mandata')&&trova(p.i))$('#mandata').innerHTML=mandata(trova(p.i));
}
/* con i video il telefono puo' rispondere "annullato" un attimo prima di passare a WhatsApp: prima di crederci si aspetta.
   Se si esce dalla pagina e' stata mandata; se la pagina torna attiva e ci resta, era davvero annullata. */
async function forseAnnullata(p){
  let fermo=0;for(let k=0;k<40;k++){await attesa(200);if(inviando!==p)return;if(document.hidden)return fineInvio(true);fermo=document.hasFocus()?fermo+1:0;if(fermo>=8)break}
  if(inviando===p)fineInvio(false);
}
document.addEventListener('visibilitychange',()=>{nota(document.hidden?'via':'torna');if(document.hidden){if(inviando)fineInvio(true);svuotaCoda()}else salvaDiario()});
addEventListener('blur',()=>nota('blur'));addEventListener('focus',()=>{nota('focus');salvaDiario(9000)});
addEventListener('online',svuotaCoda);

/* immagini: si scaricano con la chiave e si tengono pronte sul telefono */
const memo=new Map;let libere=6;const inAttesa=[];
const turno=f=>new Promise((s,n)=>{const via=()=>{libere--;f().then(s,n).finally(()=>{libere++;inAttesa.shift()?.()})};libere>0?via():inAttesa.push(via)});
const SCORTA=160; /* immagini intere tenute pronte sul telefono */
const metteDaParte=async(sha,b,dove)=>{try{await(await caches.open(dove)).put('https://archivio.locale/'+sha,new Response(b,{headers:{'Content-Type':b.type}}))}catch(e){}};
async function dalla(sha,tipo,dove){
  const u='https://archivio.locale/'+sha;let c=null;
  try{c=await caches.open(dove);const r=await c.match(u);if(r)return await r.blob()}catch(e){}
  const b=new Blob([await turno(()=>gh('git/blobs/'+sha,{grezzo:1}))],{type:tipo});
  try{await c?.put(u,new Response(b,{headers:{'Content-Type':tipo}}));if(dove==='raf-grandi'){const k=await c.keys();for(const x of k.slice(0,Math.max(0,k.length-SCORTA)))await c.delete(x)}}catch(e){}
  return b;
}
function url(x,piccola){
  const sha=piccola?(mini[x.i]||(!x.video&&x.sha)):x.sha;if(!sha)return Promise.reject(new Error('manca'));
  if(!memo.has(sha)){memo.set(sha,dalla(sha,piccola&&mini[x.i]?'image/jpeg':TIPI[x.e],piccola?'raf-mini':'raf-grandi').then(b=>({b,u:URL.createObjectURL(b)})).catch(e=>{memo.delete(sha);throw e}))}
  return memo.get(sha);
}
/* all'apertura prepara con calma, una alla volta, le immagini piu' recenti: poi Cinema e album sono immediati */
let prepara_=false;
async function anticipa(){
  if(prepara_||navigator.connection?.saveData)return;prepara_=true;
  try{await attesa(2500);const c=await caches.open('raf-grandi'),ci=new Set((await c.keys()).map(r=>r.url.split('/').pop()));
    for(const x of vive().slice(0,120)){if(ci.has(x.sha)||x.b>6e6)continue;while(document.hidden||nuovi.length||libere<5)await attesa(700);await dalla(x.sha,TIPI[x.e],'raf-grandi')}}catch(e){}
  prepara_=false;
}
const occhio=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){occhio.unobserve(e.target);riempi(e.target)}},{rootMargin:'500px'});
function riempi(el){const x=trova(el.dataset.mini);if(!x)return;url(x,true).then(r=>{const m=new Image;m.alt='';m.src=r.u;el.replaceChildren(m)}).catch(()=>{})}
const trova=i=>elenco.find(x=>x.i===i);
const vive=()=>elenco.filter(x=>!x.t);

/* ============ PEZZI ============ */
const im=x=>`<span class="im" style="display:block" data-mini="${x.i}"></span>`;
const segnoV=x=>x.video?`<span class="v"><b>${I('pla',32,0,1)}</b>${x.d?`<span>${dur(x.d)}</span>`:''}</span>`:'';
const tessera=(x,l)=>`<button class="pp t" data-apri="${l}/${x.i}" aria-label="${x.video?'Video':'Immagine'} di ${album(x.a).n}${x.s?', già mandata':''}">${im(x)}${segnoV(x)}${x.s?`<span class="gm">${I('ok',17,3.5)}Già mandata</span>`:''}${x.f?`<span class="ht">${I('cuo',23,0,1)}</span>`:''}</button>`;
const nav=a=>'<nav>'+[['','Casa','casa'],['preferiti','Preferiti','cuo'],0,['cinema/tutte','Cinema','pla'],['tutte','Tutte','gri']].map(t=>t?`<button data-vai="${t[0]}" class="${t[0]===a?'on':''}"${t[0]===a?' aria-current="page"':''}>${I(t[2],28)}${t[1]}</button>`:`<button class="plus" data-vai="aggiungi${rotta.v==='album'?'/'+rotta.a:''}" aria-label="Aggiungi immagini">${I('piu',36,3)}</button>`).join('')+'</nav>';
const indietro=`<button class="rd" data-indietro aria-label="Torna indietro">${I('ind',30,3)}</button>`;
const vuoto=(t,s,b=1)=>`<div class="vuoto">${`<img src="img/dai.webp" width="76" height="76" alt="" style="margin-bottom:14px">`}<h2 style="font-size:25px">${t}</h2><p style="margin:8px 0 20px">${s}</p>${b?`<button class="b" data-vai="aggiungi${rotta.v==='album'?'/'+rotta.a:''}">${I('piu',26,3.5)}Aggiungi immagini</button>`:''}</div>`;
const barra=()=>`<div class="barra" role="img" aria-label="Spazio usato ${mb(peso)} su 1 GB"><i style="width:${Math.max(2,Math.min(100,peso/LIMITE*100))}%"></i></div>`;

/* ============ PAGINE ============ */
let rotta={v:'casa'},filtro='tutto',ordine='recenti',scelti=new Set,sceglie=false,mostrate={},punti={};
const app=()=>$('#app');
function leggiRotta(){const p=location.hash.slice(1).split('/');const v=p[0]||'casa';return{v,a:p[1],i:p[2],k:p.join('/')}}
let passi=history.state?.n||0;try{history.scrollRestoration='manual'}catch(e){}
function vai(k){ricorda();history.pushState({n:++passi},'','#'+k);disegna()}
function sostituisci(k){ricorda();history.replaceState({n:passi},'','#'+k);disegna()}
function torna(){passi>0?history.back():sostituisci('')}
addEventListener('popstate',()=>{$('.velo [data-no]')?.closest('.velo').remove();const m=location.hash.match(/^#chiave=(.+)$/);if(m)return location.reload();ricorda();passi=history.state?.n||0;disegna()});
let chiusa=()=>{};
const ricorda=()=>{if(rotta.k!==undefined)punti[rotta.k]=punti.adesso||0};
addEventListener('scroll',()=>{punti.adesso=scrollY;$('.su')?.classList.toggle('si',scrollY>500)},{passive:true});

function disegna(stesso){
  chiusa();chiusa=()=>{};const prima=rotta.k;rotta=leggiRotta();
  if(!chiave)return pagChiave();
  if(!pronto)return;
  if(rotta.v!=='tutte'){scelti.clear();sceglie=false}
  if(!stesso&&rotta.v==='album'&&!(rotta.k in punti))filtro='tutto';
  const y=stesso?scrollY:punti[rotta.k]||0;
  document.body.className='';
  ({casa:pagCasa,album:pagAlbum,preferiti:pagPreferiti,foto:pagFoto,cinema:pagCinema,tutte:pagTutte,aggiungi:pagAggiungi}[rotta.v]||pagCasa)();
  app().querySelectorAll('[data-mini]').forEach(e=>occhio.observe(e));
  scrollTo(0,y);punti.adesso=y;
}
function pagCasa(){
  const v=vive(),pref=v.filter(x=>x.f),cop=v.find(x=>x.i===S.copertina)||v.find(x=>!x.video),nome=S.nome||'';
  const g=v.find(x=>!x.video&&x.i!==cop?.i)||cop;
  app().className='';app().innerHTML=(ADMIN?pannello():'')+'<div style="position:relative">'+dec('w-salvia',-110,-70,430,340,.55)+dec('w-rosa',185,0,350,340,.55)+dec('w-oro',130,245,360,280,.42)+dec('puntini',0,0,412,520)+
  `<div style="padding:28px 22px 0;position:relative"><p style="font-weight:700;font-size:20px">Le immagini di</p><h1 class="puff" style="font-size:clamp(46px,15vw,64px);margin-left:3px;color:#e58c93;--k:#8e3a3a">${esc(nome)}</h1>
  ${cop?`<button class="pp" data-apri="${cop.a}/${cop.i}" aria-label="Apri l’immagine in copertina" style="width:min(270px,68vw);height:min(270px,68vw);padding:9px;margin:26px auto 0;transform:rotate(-2.5deg)">${im(cop)}<i class="nastro" style="left:31%;top:-13px;width:100px;transform:rotate(3deg)"></i></button>`:''}
  ${dec('dai',-8,205,64,64,1,-12)}${dec('dai',338,330,58,58,1,15)}${dec('dai-rosa',14,372,42,42,1,20)}${dec('cuore',342,190,38,38,1,14)}${dec('cuore-oro',8,300,26,26,1,-15)}${dec('cuore-rosa',366,250,22,22,1,-10)}
  <div style="text-align:center;margin-top:30px"><button class="b" data-vai="aggiungi">${I('piu',26,3.5)}Aggiungi immagini</button></div></div></div>
  <section style="padding:44px 18px 0;position:relative"><h2 style="margin-bottom:16px">I miei album</h2><div class="quattro">${ALBUM.map(a=>{const l=v.filter(x=>x.a===a.k),c=l.find(x=>!x.video)||l[0];return`<button class="al" data-vai="album/${a.k}" style="--bk:${a.bk};--k:${a.cc||a.c}"><span class="pp">${c?im(c):'<span class="im" style="display:grid;place-items:center"><img src="img/dai.webp" alt="" style="width:64px;height:64px"></span>'}</span><h3>${a.n}</h3><p>${quante(l.length)}</p></button>`}).join('')}</div></section>
  <section style="padding:34px 0 0;position:relative">${dec('w-rosa',150,0,320,250,.45)}<div style="padding:0 18px"><h2>Preferiti</h2><p>Tutte quelle con il cuore</p></div>${pref.length?`<div class="striscia">${pref.slice(0,12).map(x=>tessera(x,'preferiti')).join('')}</div>`:'<p style="padding:14px 18px;font-weight:600">Tocca il cuore su un’immagine e la ritrovi qui.</p>'}</section>
  <section class="cin"><h2>Cinema</h2><p style="margin:4px 0 16px;font-weight:600;padding-right:125px">Le immagini scorrono da sole, con la musica</p><button class="b oro" data-vai="cinema/tutte">${I('pla',24,0,1)}Avvia</button>${g?`<div class="pp">${im(g)}</div>`:''}</section>
  <button data-vai="tutte" style="display:block;width:100%;padding:32px 22px 10px"><h2 style="font-size:26px;margin-bottom:12px">Tutte le immagini</h2>${barra()}<p style="margin-top:6px">Spazio usato: ${mb(peso)} su 1 GB</p></button>
  ${nav('')}`;
}
function lista(k){const v=vive();return k==='preferiti'?v.filter(x=>x.f):k==='tutte'?(ordine==='pesanti'?[...v].sort((a,b)=>b.b-a.b):v):v.filter(x=>x.a===k)}
const filtra=l=>filtro==='video'?l.filter(x=>x.video):filtro==='immagini'?l.filter(x=>!x.video):l;
const filtri=()=>`<div class="ch">${[['tutto','Tutto'],['immagini','Immagini'],['video','Video']].map(([k,n])=>`<button data-filtro="${k}" class="${filtro===k?'o':''}" aria-pressed="${filtro===k}">${n}</button>`).join('')}</div>`;
function aBlocchi(l,k,pezzo){ /* mostra 40 immagini per volta, le altre arrivano scorrendo */
  const n=Math.max(mostrate[k]||0,40);mostrate[k]=n;const box=$('#lista');box.innerHTML=l.slice(0,n).map(pezzo).join('');
  if(l.length<=n)return;const s=document.createElement('i');s.style.cssText='display:block;height:1px';box.after(s);
  const o=new IntersectionObserver(e=>{if(!e[0].isIntersecting)return;const da=mostrate[k];mostrate[k]=da+40;box.insertAdjacentHTML('beforeend',l.slice(da,da+40).map(pezzo).join(''));box.querySelectorAll('[data-mini]').forEach(e=>{if(!e.firstChild)occhio.observe(e)});if(mostrate[k]>=l.length)o.disconnect()},{rootMargin:'900px'});
  o.observe(s);const c=chiusa;chiusa=()=>{c();o.disconnect()};
}
const tastoSu=`<button class="su rd" data-su aria-label="Torna in cima">${I('su',32,3)}</button>`;
function pagAlbum(){
  const a=album(rotta.a);if(!a)return pagCasa();const l=lista(a.k),f=filtra(l);
  app().className='';app().innerHTML=dec('w-salvia',150,-70,380,300,.55)+dec('w-oro',-120,30,330,240,.45)+dec('puntini',0,0,412,520,.7)+`<div class="top">${indietro}${l.length?`<button class="rd pillola" data-vai="cinema/${a.k}">${I('pla',20,0,1)}Cinema</button>`:''}</div>
  <div style="padding:12px 20px 14px;position:relative"><h1 class="puff" style="font-size:${a.n.length>12?41:52}px;margin-left:3px;color:${a.p};--k:${a.c}">${a.n}</h1><p style="margin:7px 0 13px">${quante(l.length)}</p>${filtri()}${a.n.length>12?'':dec('dai',322,10,58,58,1,10)}</div>
  ${f.length?'<div class="griglia" id="lista"></div>':vuoto(l.length?(filtro==='video'?'Qui non ci sono video':'Qui non ci sono immagini'):'Questo album è vuoto',l.length?'Tocca “Tutto” per vedere le altre.':'Aggiungi la prima immagine.',!l.length)}${tastoSu}${nav('-')}`;
  if(f.length)aBlocchi(f,rotta.k,x=>tessera(x,a.k));
}
function pagPreferiti(){
  const l=lista('preferiti'),f=filtra(l);
  app().className='';app().innerHTML=dec('w-rosa',170,-70,380,300,.55)+dec('w-salvia',-130,20,330,240,.45)+dec('puntini',0,0,412,520,.7)+`<div style="padding:26px 20px 14px;position:relative"><h1 class="puff" style="font-size:52px;margin-left:3px;color:#e58c93;--k:#8e3a3a">Preferiti</h1><p style="margin:7px 0 13px">${l.length?quante(l.length)+' con il cuore':'Tutte quelle con il cuore'}</p>${l.length?filtri():''}${dec('cuore',330,18,48,48,1,12)}</div>${f.length?'<div class="griglia" id="lista"></div>':l.length?vuoto('Niente da mostrare','Tocca “Tutto” per vedere le altre.',0):vuoto('Ancora nessun cuore','Apri un’immagine e tocca il cuore in alto: la ritrovi qui.',0)}${tastoSu}${nav('preferiti')}`;
  if(f.length)aBlocchi(f,rotta.k,x=>tessera(x,'preferiti'));
}
/* --- immagine aperta --- */
let fotoFile=null;
function pagFoto(){
  const l=(['preferiti','tutte'].includes(rotta.a)||album(rotta.a))?lista(rotta.a):[];let x=trova(rotta.i);
  if(!x)return sostituisci('');
  const n=l.findIndex(y=>y.i===x.i);const titolo=rotta.a==='preferiti'?'Preferiti':rotta.a==='tutte'?'Tutte':album(x.a).n;
  app().className='piena';
  app().innerHTML=dec('w-oro',-90,120,380,420,.5)+dec('w-salvia',140,-60,380,330,.55)+dec('w-rosa',130,480,400,300,.55)+dec('puntini',0,0,412,520)+`<div class="top">${indietro}<b>${titolo}</b><div style="display:flex;gap:9px"><button class="rd" data-altro="${x.i}" aria-label="Sposta o togli">${I('pun',30,4.5)}</button><button class="rd" data-cuore="${x.i}" style="color:#b84a4a" aria-label="${x.f?'Togli dai preferiti':'Metti nei preferiti'}" aria-pressed="${!!x.f}">${I('cuo',30,0,x.f)}</button></div></div>
  <div class="scena"><div class="gira"></div></div>
  <p id="sottofoto" style="text-align:center;font-weight:600;position:relative;min-height:26px">${n>=0&&l.length>1?`${n+1} di ${l.length}, scorri con il dito`:''}</p>
  <div style="padding:14px 20px calc(26px + var(--sb));position:relative"><button class="b sal" data-condividi="${x.i}" disabled style="width:100%;font-size:28px;padding:22px;border-radius:26px">${I('inv',34)}Condividi</button><p id="mandata" style="text-align:center;margin-top:14px;font-weight:600;font-size:17px;min-height:26px">${mandata(x)}</p></div>`;
  const sc=$('.scena'),io=rotta.k;fotoFile=null;
  url(x,true).then(m=>{if(rotta.k===io&&!fotoFile){sc.innerHTML=`<div class="foto"><i class="nastro"></i><img src="${m.u}" alt=""></div>`;misura(sc)}}).catch(()=>{});
  url(x).then(r=>{if(rotta.k!==io)return;fotoFile=r.b;sc.innerHTML=`<div class="foto${$('.foto',sc)?'':' fade'}"><i class="nastro"></i>${x.video?`<video src="${r.u}" playsinline loop autoplay muted></video>`:`<img src="${r.u}" alt="">`}${x.video?`<button class="rd" data-audio style="position:absolute;right:16px;bottom:16px" aria-label="Accendi o spegni il suono">${I('mut',28)}</button>`:''}</div>`;misura(sc);$('[data-condividi]').disabled=false;const vd=$('video',sc);if(vd){vd.muted=true;vd.play().catch(()=>{});if(!mini[x.i])rimedia(x,vd)}
    for(const d of[1,-1]){const y=l[n+d];if(n>=0&&y&&!y.video)url(y).catch(()=>{})}
  }).catch(e=>{if(rotta.k===io)sc.innerHTML=`<p style="text-align:center;font-weight:600;position:relative">${e.st===0?'Non c’è internet.':'Non riesco ad aprirla.'}<br><button class="b" data-riprova style="margin-top:16px">Riprova</button></p>`});
  let x0=null,y0;const passa=d=>{const y=l[n+d];if(n<0||!y)return;const k=`foto/${rotta.a}/${y.i}`;history.replaceState({n:passi},'','#'+k);disegna()};
  sc.ontouchstart=e=>{x0=e.touches.length===1?e.touches[0].clientX:null;y0=e.touches[0].clientY};
  sc.ontouchend=e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.4)passa(dx<0?1:-1)};
  const tasti=e=>{if(e.key==='ArrowRight')passa(1);if(e.key==='ArrowLeft')passa(-1)};addEventListener('keydown',tasti);const rm=()=>misura(sc);addEventListener('resize',rm);
  chiusa=()=>{removeEventListener('keydown',tasti);removeEventListener('resize',rm)};
}
/* tre puntini: sposta in un altro album oppure metti nel cestino */
function altro(x){
  const d=document.createElement('div'),che=x.video?'questo video':'questa immagine';d.className='velo';
  d.innerHTML=`<div role="dialog" aria-modal="true" aria-label="Sposta o togli"><h2>Sposta ${che}</h2><p style="margin-bottom:16px">Adesso è in <b>${album(x.a).n}</b>. Dove la metto?</p>${ALBUM.filter(a=>a.k!==x.a).map(a=>`<button class="b bia" data-in="${a.k}" style="width:100%;margin-bottom:13px;font-size:20px;padding:13px">${a.n}</button>`).join('')}<div style="border-top:3px dashed #8aa596;margin:9px 0 20px"></div><button class="b" data-via style="width:100%;font-size:18px;padding:13px">${I('ces',24)}Metti nel cestino</button><button data-no style="margin-top:14px;padding:10px 24px;font-weight:700;font-size:19px">Annulla</button></div>`;
  d.onclick=async e=>{const b=e.target.closest('button');if(!b&&e.target!==d)return;d.remove();if(!b||'no'in b.dataset)return;
    if('via'in b.dataset){if(!await chiedi('Metto nel cestino?','Se ci ripensi si riprende da Tutte, poi Cestino.','Metti'))return;segna(x.i,'t',Math.floor(Date.now()/1000));svuotaCoda();torna();avviso('Fatto. È nel Cestino, dentro Tutte.',4000);return}
    const n=b.dataset.in;avviso('La sposto…',60000);
    try{await salva([{path:x.p.replace(/^[^/]+/,n),sha:x.sha,b:x.b},{path:x.p,sha:null}],[],`Spostata in ${n}`);imposta();if(rotta.v==='foto'&&rotta.i===x.i){if(album(rotta.a))sostituisci(`foto/${n}/${x.i}`);else disegna(true)}avviso('Fatto: ora è in '+album(n).n)}catch(e){spiega(e)}};
  document.body.append(d);
}
const mandata=x=>x.s?`<button data-nonmandata="${x.i}" style="background:#6f8f7e;color:#fff;border-radius:12px;padding:3px 13px;display:inline-flex;gap:7px;align-items:center">${I('ok',19,3.5)}Già mandata</button>`:'Dopo l’invio compare il segno “Già mandata”';
/* la foto resta tutta dentro lo schermo, senza tagli */
function misura(sc){const m=$('img,video',sc);if(!m)return;const f=()=>{const st=getComputedStyle(sc),W=sc.clientWidth-parseFloat(st.paddingLeft)*2-20,H=sc.clientHeight-parseFloat(st.paddingTop)-parseFloat(st.paddingBottom)-20,w=m.naturalWidth||m.videoWidth,h=m.naturalHeight||m.videoHeight;if(!w)return;const k=Math.min(W/w,H/h);m.style.width=w*k+'px';m.style.height=h*k+'px'};f();m.onload=m.onloadedmetadata=f}
async function condividi(x,b){
  if(!b)return;const f=new File([b],`${x.a}-${x.i}.${x.e}`,{type:b.type});
  inizioInvio(x);const p=inviando;
  if(navigator.canShare?.({files:[f]})){
    try{await navigator.share({files:[f]});nota('ok');if(inviando===p)fineInvio(true)}
    catch(e){nota(e.name);if(inviando===p){if(e.name==='AbortError')await forseAnnullata(p);else{fineInvio(false);avviso('Non sono riuscito ad aprire la condivisione. Riprova.')}}}
  }else{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=f.name;a.click();avviso('L’ho salvata sul telefono: ora puoi mandarla da lì.',4500);fineInvio(true)}
  return !!(S.v[x.i]||{}).s;
}
/* --- cinema --- */
let musica;
const FOTO=4000, VIDEO_MAX=7000; /* tempi del Cinema: un video piu' corto finisce da solo, uno piu' lungo si ferma a 7 secondi */
function pagCinema(){
  let l=lista(rotta.a==='preferiti'||rotta.a==='tutte'||album(rotta.a)?rotta.a:'tutte').slice();
  for(let i=l.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[l[i],l[j]]=[l[j],l[i]]}
  document.body.className='sala';app().className='piena';
  if(!l.length){app().innerHTML=`<div class="top"><b>Cinema</b><button class="rd" data-indietro style="color:#b84a4a" aria-label="Chiudi">${I('x',34,3.5)}</button></div>`+vuoto('Ancora niente da vedere','Aggiungi qualche immagine e torna qui.');return}
  musica=musica||Object.assign(new Audio('musica.mp3'),{loop:true});
  let n=0,quando=0,fermo=false,t=null,corr=null,file=null,muto=mem.leggi('muto',false),viva=true;
  app().innerHTML=dec('puntini',0,0,412,520,.6)+`<div class="top"><button class="rd" data-m style="color:#4a3a35" aria-label="Accendi o spegni la musica"></button><b id="tit" style="font-size:20px"></b><button class="rd" data-indietro style="width:60px;height:60px;color:#b84a4a" aria-label="Chiudi il cinema">${I('x',36,3.5)}</button></div><div class="scena" style="cursor:pointer"><div class="gira"></div></div><div id="com" style="padding:0 18px calc(22px + var(--sb));min-height:174px;position:relative"></div>`;
  const sc=$('.scena'),com=$('#com');
  const suono=()=>{$('[data-m]').innerHTML=I(muto?'mut':'son',28);if(muto)musica.pause();else{musica.volume=fermo?.25:.8;musica.play().catch(()=>{})}};
  const comandi=()=>{$('#tit').textContent=fermo?'In pausa':'';com.innerHTML=fermo?`<div style="display:flex;gap:12px"><button class="b oro" data-c style="flex:1;font-size:23px;padding:19px 0">${I('inv',28)}Condividi</button><button class="b" data-h style="width:80px;padding:0" aria-label="Preferiti" aria-pressed="${!!corr.f}">${I('cuo',36,0,corr.f)}</button></div><button class="b bia" data-k style="width:100%;margin-top:15px;padding:14px">${I('pla',25,0,1)}Continua</button>`:'<p style="text-align:center;font-weight:600;padding-top:20px">Tocca l’immagine per fermarla</p>'};
  const poi=ms=>{clearTimeout(t);t=setTimeout(()=>{n++;mostra()},ms)};
  async function mostra(err=0){
    const x=corr=l[n%l.length];
    try{const pr=url(x);pr.catch(()=>{});const lento=setTimeout(()=>url(x,true).then(m=>{if(viva&&corr===x&&file===null){sc.dataset.m=x.i;sc.innerHTML=`<div class="foto fade"><img src="${m.u}" alt=""></div>`;misura(sc)}}).catch(()=>{}),n?500:0);file=null;let r;try{r=await pr}finally{clearTimeout(lento)}if(!viva||corr!==x)return;file=r.b;quando=Date.now();const gia=sc.dataset.m===x.i;sc.innerHTML=`<div class="foto${gia?'':' fade'}">${x.video?`<video src="${r.u}" playsinline muted autoplay></video>`:`<img src="${r.u}" alt="">`}</div>`;misura(sc);
      for(let k=1;k<=3;k++)url(l[(n+k)%l.length]).catch(()=>{});
      const vd=$('video',sc);if(vd){vd.muted=true;vd.play().catch(()=>{});vd.onended=()=>{if(!fermo){n++;mostra()}else vd.play()};poi(VIDEO_MAX)}else poi(FOTO);
      if(fermo)clearTimeout(t);
    }catch(e){if(!viva)return;if(err<3&&l.length>1){n++;return mostra(err+1)}sc.innerHTML='<p style="font-weight:600;text-align:center">Non c’è internet. Riprova tra poco.</p>'}
  }
  const ferma=()=>{if(!file)return;fermo=true;clearTimeout(t);comandi();suono()},riparte=()=>{fermo=false;comandi();suono();const vd=$('video',sc);if(vd){vd.play().catch(()=>{});poi(3000)}else poi(1500)};
  /* chi tocca appena l'immagine e' cambiata voleva quella di prima: si torna indietro e si ferma li' */
  sc.onclick=async()=>{if(fermo)return riparte();if(n>0&&Date.now()-quando<900){clearTimeout(t);n--;await mostra()}ferma()};
  $('[data-m]').onclick=()=>{muto=!muto;mem.scrivi('muto',muto);suono()};
  com.onclick=async e=>{if(e.target.closest('[data-k]'))riparte();else if(e.target.closest('[data-h]')){segna(corr.i,'f',corr.f?0:1);comandi()}else if(e.target.closest('[data-c]'))await condividi(corr,file)};
  let sveglia=null;navigator.wakeLock?.request('screen').then(w=>viva?sveglia=w:w.release()).catch(()=>{});
  const via=()=>{if(document.hidden){if(!fermo&&file)ferma();musica.pause()}else suono()};document.addEventListener('visibilitychange',via);
  chiusa=()=>{viva=false;clearTimeout(t);musica.pause();musica.currentTime=0;sveglia?.release().catch(()=>{});document.removeEventListener('visibilitychange',via)};
  comandi();suono();mostra();
}
/* --- tutte, spazio e cestino --- */
function pagTutte(){
  const ces=ordine==='cestino',l=ces?elenco.filter(x=>x.t).sort((a,b)=>b.t-a.t):lista('tutte'),n=scelti.size;
  app().className='';app().style.paddingBottom='';
  app().innerHTML=dec('w-rosa',170,-80,360,300,.55)+dec('w-salvia',-100,-20,320,220,.45)+dec('puntini',0,0,412,520,.7)+`<div style="padding:26px 20px 0;position:relative"><h1 style="font-size:36px;margin-bottom:15px">Tutte le immagini</h1>${barra()}<p style="margin-top:5px">${mb(peso)} su 1 GB, ${peso>AVVISO?'<b>lo spazio sta finendo: dillo a Fabrizio</b>':'c’è ancora tanto posto'}</p><div class="ch" style="margin:15px 0 18px;font-size:17px">${[['recenti','Recenti'],['pesanti','Le più pesanti'],['cestino','Cestino']].map(([k,t])=>`<button data-ordine="${k}" class="${ordine===k?'o':''}" aria-pressed="${ordine===k}">${t}</button>`).join('')}</div>
  ${l.length&&!sceglie?`<button class="b bia" data-seleziona style="font-size:18px;padding:11px 20px;margin-bottom:12px">${I('ok',22,3)}Seleziona</button>`:''}${sceglie?`<p style="font-weight:700;margin-bottom:12px">Tocca quelle ${ces?'da rimettere a posto o da eliminare':'da togliere'}</p>`:''}</div>
  ${l.length?'<div class="scelta" id="lista"></div>':vuoto(ces?'Il cestino è vuoto':'Ancora nessuna immagine',ces?'Quelle che togli finiscono qui, e puoi sempre riprenderle.':'Aggiungi la prima.',!ces)}
  ${tastoSu}${sceglie?`<div style="height:90px"></div><div class="sotto"><button class="b bia" data-annulla>Annulla</button>${ces?`<button class="b sal lar" data-ripristina ${n?'':'disabled'}>Rimetti a posto${n?' '+n:''}</button>${`<button class="b" data-elimina ${n?'':'disabled'} aria-label="Elimina per sempre">${I('ces',25)}</button>`}`:`<button class="b lar" data-cestina ${n?'':'disabled'}>${I('ces',25)}${n?`Sposta ${n} nel cestino`:'Sposta nel cestino'}</button>`}</div>`:''}${nav('tutte')}`;
  if(l.length)aBlocchi(l,'tutte/'+ordine,x=>{const s=scelti.has(x.i);return`<button ${sceglie?`data-scegli="${x.i}" aria-pressed="${s}"`:ces?`data-delcestino`:`data-apri="tutte/${x.i}"`} class="${s?'sel':''}" style="position:relative" aria-label="${x.video?'Video':'Immagine'}, ${mb(x.b)}"><span class="pp">${im(x)}${segnoV(x)}</span>${s?`<span class="spunta">${I('ok',20,3.5)}</span>`:''}<small>${mb(x.b)}</small></button>`});
}
async function spostaCestino(dentro){
  const l=[...scelti],q=Math.floor(Date.now()/1000);
  if(dentro&&!await chiedi(l.length===1?'Sposto questa nel cestino?':`Sposto queste ${l.length} nel cestino?`,'Se ci ripensi le ritrovi nel Cestino.','Sposta'))return;
  for(const i of l)segna(i,'t',dentro?q:0);scelti.clear();sceglie=false;disegna(true);svuotaCoda();avviso(dentro?'Fatto. Le trovi nel Cestino.':'Fatto, sono tornate nei loro album.');
}
async function elimina(){
  const l=[...scelti].map(trova).filter(Boolean);if(!await chiedi(`Elimino per sempre ${quante(l.length)}?`,'Non si potranno più recuperare dal sito.','Elimina'))return;
  avviso('Un momento…',60000);
  try{const voci=[],ops=[];for(const x of l){voci.push({path:x.p,sha:null});if(mini[x.i])voci.push({path:`mini/${x.i}.jpg`,sha:null});for(const k of['f','s','t','d','q'])ops.push({i:x.i,k,x:null})}
    await svuotaCoda();await salva(voci,ops,'Eliminate dal cestino');imposta();scelti.clear();sceglie=false;disegna(true);avviso('Eliminate.')}catch(e){spiega(e)}
}
/* --- aggiungi --- */
let nuovi=[],nuovoA='';
function pagAggiungi(){
  if(rotta.a&&album(rotta.a)&&!nuovoA)nuovoA=rotta.a;
  app().className='';app().innerHTML=dec('w-oro',170,-80,360,300,.5)+dec('w-rosa',-110,-30,320,240,.5)+dec('puntini',0,0,412,520,.7)+`<div class="top">${indietro}</div><div style="padding:14px 20px 0;position:relative"><h1 style="font-size:36px;margin-bottom:22px">Aggiungi immagini</h1><p style="font-weight:700;font-size:20px;margin-bottom:12px">1. Scegli le immagini o i video</p>
  <label class="b ${nuovi.length?'bia':''}" style="display:flex">${I('piu',26,3.5)}${nuovi.length?'Scegline altre':'Apri la galleria'}<input type="file" accept="image/*,video/*" multiple></label></div>
  <div class="scelta" style="padding-top:16px">${nuovi.map((f,i)=>`<button data-toglinuovo="${i}" style="position:relative" aria-label="Togli questa"><span class="pp"><span class="im" style="display:block">${f.file.type.startsWith('video')?`<video src="${f.u}#t=0.5" muted playsinline preload="metadata"></video>`:`<img src="${f.u}" alt="">`}</span>${f.file.type.startsWith('video')?`<span class="v"><b>${I('pla',19,0,1)}</b></span>`:''}</span><span class="spunta">${I('x',18,3.5)}</span></button>`).join('')}</div>
  <div style="padding:26px 20px 0;position:relative"><p style="font-weight:700;font-size:20px;margin-bottom:12px">2. In quale album?</p><div class="ch" style="font-size:19px">${ALBUM.map(a=>`<button data-inalbum="${a.k}" class="${nuovoA===a.k?'o':''}" aria-pressed="${nuovoA===a.k}" style="padding:11px 18px">${a.n}</button>`).join('')}</div>
  <button class="b sal" data-carica ${nuovi.length&&nuovoA?'':'disabled'} style="width:100%;margin-top:30px;font-size:23px;padding:20px 10px">${nuovi.length&&nuovoA?`Carica ${nuovi.length} in ${album(nuovoA).n}`:'Carica'}</button></div>${nav('-')}`;
  $('input[type=file]').onchange=e=>{metti(e.target.files);disegna(true)};
}
function metti(l){let grossi=0;for(let f of l){if(!/^(image|video)\//.test(f.type)){const t=TIPI[(f.name.split('.').pop()||'').toLowerCase()];if(!t)continue;f=new File([f],f.name,{type:t})}if(f.size>MAXFILE){grossi++;continue}const o={file:f,u:URL.createObjectURL(f)};nuovi.push(o);avanti(o).catch(()=>{})}if(grossi)avviso(grossi===1?'Un video è troppo grande (più di 40 MB): l’ho lasciato fuori.':`${grossi} video sono troppo grandi (più di 40 MB): li ho lasciati fuori.`,5000)}
/* immagini mandate dalla galleria del telefono con Condividi: le mette da parte sw.js, qui si ritirano */
async function ritira(){
  try{const c=await caches.open('raf-arrivi'),k=await c.keys(),l=[];for(const x of k){const s=await c.match(x),b=await s.blob();l.push(new File([b],decodeURIComponent(s.headers.get('X-Nome')||'immagine'),{type:s.headers.get('Content-Type')||''}));await c.delete(x)}
    if(l.length){metti(l);if(pronto&&rotta.v==='aggiungi')disegna(true)}}catch(e){}
}
/* il caricamento comincia appena scelte, mentre si decide l'album: "Carica" poi deve solo registrarle */
let posti=3;const coda3=[];
const posto=f=>new Promise((s,n)=>{const via=()=>{posti--;f().then(s,n).finally(()=>{posti++;coda3.shift()?.()})};posti>0?via():coda3.push(via)});
const manda=async b=>{for(let g=0;;)try{return await caricaBlob(b)}catch(e){if(++g>2||e.st===401||e.st===404)throw e;await attesa(1500*g)}};
function avanti(o){
  if(o.via)return o.via;
  return o.via=posto(async()=>{
    if(o.tolta)return null;
    let r;try{r=o.r=o.r||await prepara(o)}catch(e){return{rotta:1}}
    while(!pronto&&chiave)await attesa(200);
    if(trova(r.i))return{r};
    const[s,m]=await Promise.all([manda(r.b),r.m?manda(r.m):null]);
    metteDaParte(s,r.b.type?r.b:new Blob([r.b],{type:TIPI[r.e]}),'raf-grandi');if(m)metteDaParte(m,r.m,'raf-mini');
    return{r,s,m};
  }).catch(e=>{o.via=null;throw e});
}
const carImg=u=>new Promise((s,n)=>{const m=new Image;m.onload=()=>s(m);m.onerror=()=>n(new Error('img'));m.src=u});
const tela=(f,w,h,W,H)=>{const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,W,H);g.imageSmoothingQuality='high';g.drawImage(f,0,0,w,h,0,0,W,H);return c};
const inJpg=(c,q)=>new Promise((s,n)=>c.toBlob(b=>b?s(b):n(new Error('jpg')),'image/jpeg',q));
const nera=(f,w,h)=>{const c=tela(f,w,h,24,24),p=c.getContext('2d').getImageData(0,0,24,24).data;let s=0;for(let i=0;i<p.length;i+=4)s+=p[i]+p[i+1]+p[i+2];return s/(p.length/4*3)<9};
const miniDa=(f,w,h)=>{const k=Math.min(1,480/Math.min(w,h)),W=Math.round(w*k),H=Math.min(Math.round(h*k),720);return inJpg(tela(f,w,Math.min(h,H/k),W,H),.8)};
/* un video rimasto senza miniatura la riceve la prima volta che lo si guarda */
async function rimedia(x,v){try{await attesa(1800);if(mini[x.i]||!v.isConnected||!v.videoWidth||nera(v,v.videoWidth,v.videoHeight))return;const m=await miniDa(v,v.videoWidth,v.videoHeight),s=await caricaBlob(m);await salva([{path:`mini/${x.i}.jpg`,sha:s,b:m.size}],[],'Miniatura');imposta()}catch(e){}}
async function prepara({file,u}){
  const dati=await file.arrayBuffer(),i=[...new Uint8Array(await crypto.subtle.digest('SHA-256',dati))].slice(0,8).map(b=>b.toString(16).padStart(2,'0')).join('');
  const video=file.type.startsWith('video');let e,b=file,w,h,f,d;
  if(video){
    e={'video/mp4':'mp4','video/quicktime':'mov','video/webm':'webm'}[file.type]||'mp4';
    f=document.createElement('video');f.muted=true;f.playsInline=true;f.preload='auto';f.style.cssText='position:fixed;left:0;bottom:0;width:2px;height:2px;opacity:.01;pointer-events:none';document.body.append(f);f.src=u;
    try{await Promise.race([new Promise((s,n)=>{f.onloadeddata=s;f.onerror=n;f.load()}),attesa(9000).then(()=>{throw 0})]);d=Math.round(f.duration*10)/10;w=f.videoWidth;h=f.videoHeight;
      /* certi telefoni danno il fotogramma in ritardo e la miniatura viene nera: si controlla e si riprova */
      let bene=false;
      for(const[k,gira]of[[.4,0],[.4,1],[.6,1],[.2,1],[.8,1]]){
        await Promise.race([new Promise(s=>{f.onseeked=s;f.currentTime=Math.min(f.duration*k,20)}),attesa(4000)]);
        if(gira){await Promise.race([f.play().catch(()=>{}),attesa(1500)]);await attesa(450);f.pause()}
        await Promise.race([new Promise(s=>f.requestVideoFrameCallback?f.requestVideoFrameCallback(s):setTimeout(s,120)),attesa(350)]);
        if(!nera(f,w,h)){bene=true;break}
      }
      if(!bene)w=0;
    }catch(_){w=0}
  }else{
    f=await carImg(u);w=f.naturalWidth;h=f.naturalHeight;e={'image/jpeg':'jpg','image/png':'png','image/webp':'webp','image/gif':'gif'}[file.type];
    if(e!=='gif'&&(!e||file.size>600*1024||Math.max(w,h)>2200)){const k=Math.min(1,2000/Math.max(w,h)),n=await inJpg(tela(f,w,h,Math.round(w*k),Math.round(h*k)),.9);if(!e||n.size<file.size){b=n;e='jpg'}}
  }
  const m=w?await miniDa(f,w,h):null;
  if(video)f.remove();
  return{i,e,b,m,d};
}
/* le immagini che c'erano gia': si fanno vedere, con l'album in cui sono, e si aprono con un tocco */
function ceGia(l){
  if(!l.length)return;const d=document.createElement('div');d.className='velo';
  d.innerHTML=`<div role="dialog" aria-modal="true" aria-label="C’erano già"><h2>${l.length===1?'Questa c’era già':'Queste c’erano già'}</h2><p style="margin-bottom:16px">Tocca l’immagine per aprirla</p><div style="max-height:52vh;overflow:auto;display:grid;gap:14px">${l.map(x=>`<button data-laggiu="${x.a}/${x.i}" style="display:flex;gap:14px;align-items:center;text-align:left"><span class="pp" style="width:92px;height:92px;flex:none">${im(x)}</span><span style="font-size:19px">È in<br><b>${album(x.a).n}</b></span></button>`).join('')}</div><button class="b" data-no style="width:100%;margin-top:18px">Va bene</button></div>`;
  d.onclick=e=>{const b=e.target.closest('button');if(!b&&e.target!==d)return;d.remove();if(b?.dataset.laggiu)vai('foto/'+b.dataset.laggiu)};
  document.body.append(d);d.querySelectorAll('[data-mini]').forEach(riempi);
}
async function carica(){
  const l=nuovi.slice(),a=nuovoA,velo=document.createElement('div');velo.className='velo';velo.innerHTML='<div role="status"><div class="gira"></div><h2 style="margin-top:18px">Carico le immagini</h2><p id="qta"></p><p style="margin-top:8px">Tieni aperta questa pagina</p></div>';document.body.append(velo);
  const dillo=n=>$('#qta').textContent=`${n} di ${l.length}`;let voci=[],ops=[],gia=[],ripetute=0,rotte=0,fatte=0,q=Math.floor(Date.now()/1000);const visti=new Set;
  try{
    let finite=0;dillo(1);
    const esiti=await Promise.all(l.map(o=>avanti(o).then(x=>{finite++;dillo(Math.min(l.length,finite+1));return x})));
    /* prima di dire che un'immagine c'e' gia' si rilegge l'archivio vero, non quello che ricorda il telefono */
    if(esiti.some(x=>x&&!x.rotta&&trova(x.r.i))){noto=null;await inFila(aggiorna)}
    for(let n=0;n<l.length;n++){const x=esiti[n];if(!x)continue;if(x.rotta){rotte++;continue}
      const r=x.r,c=trova(r.i);if(visti.has(r.i)){if(!gia.some(y=>y.i===r.i))ripetute++;continue}visti.add(r.i);if(c&&!c.t){gia.push(c);continue}
      if(c){ops.push({i:r.i,k:'t',x:null});fatte++;continue}
      if(!x.s){const[s,m]=await Promise.all([manda(r.b),r.m?manda(r.m):null]);x.s=s;x.m=m}
      voci.push({path:`${a}/${r.i}.${r.e}`,sha:x.s,b:r.b.size});if(x.m)voci.push({path:`mini/${r.i}.jpg`,sha:x.m,b:r.m.size});
      ops.push({i:r.i,k:'q',x:q-n});if(r.d)ops.push({i:r.i,k:'d',x:r.d});fatte++;
    }
    if(ops.length){await salva(voci,ops,`Aggiunte ${fatte} in ${a}`);imposta()}
    nuovi.forEach(f=>URL.revokeObjectURL(f.u));nuovi=[];nuovoA='';velo.remove();
    let t=fatte?(fatte===1?'Caricata!':`Caricate ${fatte}!`):'';if(ripetute)t+=(t?' ':'')+(ripetute===1?'Una era doppia.':`${ripetute} erano doppie.`);if(rotte)t+=(t?' ':'')+(rotte===1?'Una non si apre, l’ho saltata.':`${rotte} non si aprono, le ho saltate.`);
    if(t)avviso(t,4500);punti['album/'+a]=0;filtro='tutto';sostituisci('album/'+a);if(gia.length)ceGia(gia.map(x=>trova(x.i)).filter(Boolean));
  }catch(e){velo.remove();spiega(e)}
}
function spiega(e){avviso(e.st===0?'Non c’è internet. Riprova quando torna.':e.st===401||e.st===403?'La chiave non funziona più: dillo a Fabrizio.':e.st===404?'Non trovo l’archivio: dillo a Fabrizio.':'Qualcosa non ha funzionato. Riprova tra un momento.',5500)}

/* ============ SOLO PER FABRIZIO ============ */
const pannello=()=>`<section id="fab" style="margin:26px 18px 0;padding:24px 20px;border-radius:24px;background:#fff;border:3px dashed #8aa596;position:relative;z-index:2"><h2 style="font-size:26px">Per Fabrizio</h2><p style="margin:6px 0 18px">Questa parte la vedi solo tu. Versione ${VERSIONE}</p><button class="b sal" data-zip style="width:100%">${I('giu',28)}Scarica tutto</button><p id="zipdet" style="margin-top:14px;font-weight:600">${(()=>{const d=mem.leggi('copia');return d?`Ultima copia: ${new Date(d).toLocaleDateString('it-IT',{day:'numeric',month:'long',year:'numeric'})}`:'Non hai ancora fatto la copia.'})()}</p><button class="b bia" data-linkraf style="width:100%;margin-top:14px;font-size:18px">Manda il link a Raffaella</button></section>`;
const CRC=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^c>>>1:c>>>1;t[n]=c>>>0}return t})();
function zip(file){ /* zip semplice, senza comprimere: le immagini lo sono gia' */
  const pz=[],ind=[];let off=0;const en=new TextEncoder;
  for(const f of file){const nome=en.encode(f.nome),d=f.dati;let c=~0;for(let i=0;i<d.length;i++)c=CRC[(c^d[i])&255]^c>>>8;c=~c>>>0;
    const t=new Date(f.q*1000||Date.now()),ora=t.getHours()<<11|t.getMinutes()<<5|t.getSeconds()>>1,gio=(t.getFullYear()-1980)<<9|(t.getMonth()+1)<<5|t.getDate();
    const h=new DataView(new ArrayBuffer(30));h.setUint32(0,0x04034b50,1);h.setUint16(4,20,1);h.setUint16(6,0x800,1);h.setUint16(10,ora,1);h.setUint16(12,gio,1);h.setUint32(14,c,1);h.setUint32(18,d.length,1);h.setUint32(22,d.length,1);h.setUint16(26,nome.length,1);
    const k=new DataView(new ArrayBuffer(46));k.setUint32(0,0x02014b50,1);k.setUint16(4,20,1);k.setUint16(6,20,1);k.setUint16(8,0x800,1);k.setUint16(12,ora,1);k.setUint16(14,gio,1);k.setUint32(16,c,1);k.setUint32(20,d.length,1);k.setUint32(24,d.length,1);k.setUint16(28,nome.length,1);k.setUint32(42,off,1);
    pz.push(h.buffer,nome,new Blob([d]));ind.push(k.buffer,nome);off+=30+nome.length+d.length}
  const di=ind.reduce((s,x)=>s+x.byteLength,0),z=new DataView(new ArrayBuffer(22));z.setUint32(0,0x06054b50,1);z.setUint16(8,file.length,1);z.setUint16(10,file.length,1);z.setUint32(12,di,1);z.setUint32(16,off,1);
  return new Blob([...pz,...ind,z.buffer],{type:'application/zip'});
}
async function scaricaTutto(){
  const MAX=180*1024*1024,parti=[[]];let s=0;for(const x of elenco){if(s+x.b>MAX&&parti.at(-1).length){parti.push([]);s=0}parti.at(-1).push(x);s+=x.b}
  if(!elenco.length)return avviso('Non c’è ancora niente da scaricare.');
  const det=$('#zipdet'),bt=$('[data-zip]');bt.disabled=true;let n=0,k=0;const num={};
  try{for(const p of parti){k++;const fs=[];
      for(const x of p){n++;det.textContent=`Preparo ${n} di ${elenco.length}…`;const b=await gh('git/blobs/'+x.sha,{grezzo:1});fs.push({nome:`${x.t?'Cestino':album(x.a).n}/${x.a} ${x.i}.${x.e}`,dati:new Uint8Array(await b.arrayBuffer()),q:x.q})}
      if(k===1){const b=await gh('contents/stato.json',{grezzo:1}).catch(()=>null);if(b)fs.push({nome:'stato.json',dati:new Uint8Array(await b.arrayBuffer()),q:0})}
      const z=zip(fs),nome=`Immagini Raffaella${parti.length>1?` ${k} di ${parti.length}`:''}.zip`;
      await new Promise(r=>{det.innerHTML=`<b>Pronto: ${esc(nome)}</b> (${mb(z.size)})<br>`;const b=document.createElement('button');b.className='b oro';b.style.cssText='margin-top:10px;width:100%';b.textContent='Salva nel cloud';det.append(b);
        b.onclick=async()=>{const f=new File([z],nome,{type:'application/zip'});if(navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]})}catch(e){if(e.name==='AbortError')return}}else{const a=document.createElement('a');a.href=URL.createObjectURL(z);a.download=nome;a.click()}r()}})}
    mem.scrivi('copia',Date.now());det.textContent=`Copia fatta: ${quante(elenco.length)}.`;
  }catch(e){det.textContent='Copia non riuscita. Riprova.';spiega(e)}bt.disabled=false;
}
async function linkRaffaella(){
  const u=new URL('.',document.baseURI).href+'#chiave='+encodeURIComponent(chiave);
  if(!await chiedi('Mando il link a Raffaella?','Dentro c’è la sua chiave: mandalo solo a lei. Lei lo apre una volta e poi crea l’icona.','Manda'))return;
  try{await navigator.share({text:u})}catch(e){if(e.name==='AbortError')return;try{await navigator.clipboard.writeText(u);avviso('Link copiato: incollalo nella chat con Raffaella.',5000)}catch(_){avviso('Non riesco ad aprire la condivisione.')}}
}

/* ============ PRIMO INGRESSO ============ */
function pagChiave(msg=''){
  app().className='';app().innerHTML=dec('w-salvia',-110,-70,430,340,.55)+dec('w-rosa',185,40,350,340,.55)+dec('puntini',0,0,412,520)+`<div style="padding:90px 26px 0;text-align:center;position:relative"><img src="img/dai.webp" width="96" height="96" alt=""><h1 style="font-size:36px;margin:18px 0 10px">Ciao!</h1><p style="font-size:20px">${msg||(ADMIN?'Incolla qui la chiave dell’archivio. La chiede solo la prima volta.':'Per entrare tocca il link che ti ha mandato Fabrizio.')}</p>
  <form style="margin-top:26px"${ADMIN||msg?'':' hidden'}><input class="campo" type="password" name="k" autocomplete="off" aria-label="Chiave" placeholder="Chiave"><button class="b sal" style="margin-top:16px;width:100%">Entra</button></form>${ADMIN||msg?'':'<button data-hochiave style="margin-top:44px;text-decoration:underline;font-size:16px;padding:10px">Ho la chiave</button>'}</div>`;
  $('form').onsubmit=e=>{e.preventDefault();let k=e.target.k.value.trim();const m=k.match(/chiave=([^&\s]+)/);/* va bene anche il link intero */if(m)k=decodeURIComponent(m[1]);if(k)entra(k)};
}
async function entra(k){
  if(k){chiave=k;app().innerHTML='<div style="padding-top:42vh"><div class="gira"></div></div>'}
  try{await aggiorna();if(k)mem.scrivi('chiave',k);disegna();svuotaCoda()}
  catch(e){if(!pronto&&e.st!==0&&(k||e.st===401)){chiave=null;if(!k)mem.togli('chiave');pagChiave('La chiave non funziona. Controlla di averla copiata tutta.');return}
    if(!pronto)app().innerHTML=`<div class="vuoto" style="padding-top:34vh"><h2>${e.st===0?'Non c’è internet':'Qualcosa non va'}</h2><p style="margin:8px 0 20px">Riprova tra un momento.</p><button class="b" data-ricarica>Riprova</button></div>`;else spiega(e)}
}

/* ============ TOCCHI ============ */
document.addEventListener('click',async e=>{
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if('vai'in d){if(location.hash.slice(1)===d.vai)scrollTo({top:0,behavior:'smooth'});else{if(d.vai===''||['preferiti','tutte'].includes(d.vai))delete punti[d.vai];vai(d.vai)}}
  else if(d.apri)vai('foto/'+d.apri);
  else if('indietro'in d)torna();
  else if('su'in d)scrollTo({top:0,behavior:'smooth'});
  else if(d.filtro){filtro=d.filtro;disegna(true)}
  else if(d.ordine){ordine=d.ordine;scelti.clear();sceglie=false;disegna(true)}
  else if('seleziona'in d){sceglie=true;disegna(true)}
  else if('annulla'in d){sceglie=false;scelti.clear();disegna(true)}
  else if(d.scegli){scelti.has(d.scegli)?scelti.delete(d.scegli):scelti.add(d.scegli);disegna(true)}
  else if('delcestino'in d)avviso('Per riprenderla tocca Seleziona.');
  else if('cestina'in d)spostaCestino(true);
  else if('ripristina'in d)spostaCestino(false);
  else if('elimina'in d)elimina();
  else if(d.cuore){const x=trova(d.cuore);segna(x.i,'f',x.f?0:1);const y=trova(d.cuore);b.innerHTML=I('cuo',30,0,y.f);b.setAttribute('aria-pressed',!!y.f);avviso(y.f?'Messa nei Preferiti':'Tolta dai Preferiti',1600)}
  else if(d.altro)altro(trova(d.altro));
  else if(d.condividi){const x=trova(d.condividi);if(await condividi(x,fotoFile)&&$('#mandata'))$('#mandata').innerHTML=mandata(trova(x.i))}
  else if(d.nonmandata){if(await chiedi('Tolgo il segno “Già mandata”?','L’immagine resta al suo posto.','Togli')){segna(d.nonmandata,'s',0);$('#mandata').innerHTML=mandata(trova(d.nonmandata))}}
  else if('audio'in d){const v=$('video');v.muted=!v.muted;b.innerHTML=I(v.muted?'mut':'son',28)}
  else if('riprova'in d)disegna(true);
  else if('ricarica'in d)location.reload();
  else if(d.toglinuovo){nuovi[d.toglinuovo].tolta=1;URL.revokeObjectURL(nuovi[d.toglinuovo].u);nuovi.splice(d.toglinuovo,1);disegna(true)}
  else if(d.inalbum){nuovoA=d.inalbum;disegna(true)}
  else if('carica'in d)carica();
  else if('zip'in d)scaricaTutto();
  else if('linkraf'in d)linkRaffaella();
  else if('hochiave'in d){$('form').hidden=false;b.remove()}
});

/* ============ SI AGGIORNA DA SOLO ============ */
/* confronta la propria versione con quella online; se ce n'e' una nuova la prende e si riapre, senza disturbare chi sta facendo qualcosa */
let controllato=0;
async function nuovaVersione(){
  if(Date.now()-controllato<20000)return;controllato=Date.now();
  try{const v=(await(await fetch('versione.json?'+Date.now(),{cache:'no-store'})).json()).v;
    if(!(v>VERSIONE)||sessionStorage.getItem('raf.agg')===String(v))return;
    if(nuovi.length||sceglie||$('.velo')||['foto','cinema','aggiungi'].includes(rotta.v)||$('form'))return;
    await fetch(location.pathname,{cache:'reload'});sessionStorage.setItem('raf.agg',String(v));location.reload();
  }catch(e){}
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)nuovaVersione()});

/* ============ AVVIO ============ */
(async()=>{
  if(!ADMIN)navigator.serviceWorker?.register('sw.js').catch(()=>{});
  if(location.hash==='#arrivi')history.replaceState({n:0},'','#aggiungi');
  await ritira();nuovaVersione();
  const m=location.hash.match(/^#chiave=(.+)$/);
  if(m){history.replaceState(null,'',location.pathname);return entra(decodeURIComponent(m[1]))}
  if(!chiave)return pagChiave();
  const u=mem.leggi('ultimo');if(u){try{componi(u.albero,u.st);pronto=true;disegna()}catch(e){pronto=false}}
  const firma=u&&JSON.stringify([u.albero.length,u.st]);
  if(!pronto){app().innerHTML='<div style="padding-top:42vh"><div class="gira"></div></div>';return entra()}
  try{await aggiorna();const n=mem.leggi('ultimo');if(JSON.stringify([n.albero.length,n.st])!==firma&&!['foto','cinema','aggiungi'].includes(rotta.v)&&!sceglie)disegna(true);svuotaCoda()}
  catch(e){if(e.st===401){chiave=null;mem.togli('chiave');pagChiave('La chiave non è più valida: chiedine una nuova a Fabrizio.')}else spiega(e)}
})();
