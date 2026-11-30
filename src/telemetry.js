// ===================== JOURNAL DE BORD (logs, gel du jeu, statistiques de session) =====================
// - Toutes les erreurs JS sont capturées (y compris dans la boucle de jeu, qui ne s'arrête plus jamais).
// - Un chien de garde détecte les gels (boucle arrêtée, page bloquée) et note l'état du jeu à ce moment-là.
// - Toutes les 10 s, un échantillon de performance (images/s, pire image, voix audio, mémoire).
// - Un journal circulaire (localStorage) permet d'envoyer un rapport de bug depuis l'écran AIDE.
// - Version web uniquement : un résumé ANONYME de la session est envoyé à /api/session (aucun cookie,
//   aucun identifiant persistant, aucune IP conservée). Désactivable dans AIDE, et respect de « Do Not Track ».
const APP_VER='__APPVER__';
const TEL={sid:Math.random().toString(36).slice(2,10),t0:Date.now(),log:[],errs:0,freezes:0,lastFrame:0,frames:0,worst:0,acc:0,runs:[],cur:null,sent:0,crashSent:0,lastSend:0,maxCountries:0};
const TEL_KEY='afrikaOdyssey.log';
function telNow(){return Math.round((Date.now()-TEL.t0)/1000);}
function telState(){try{if(typeof G==='undefined'||!G)return {screen:typeof SCREEN!=='undefined'?SCREEN:'?'};
  return {screen:SCREEN,mode:G.mode,co:G.co&&G.co.c,pl:G.sc&&G.sc.p0||(G.sc&&G.sc.p),n:G.visited?G.visited.length:0,lvl:G.levelNo,score:G.score,lives:G.lives,ents:G.ents?G.ents.length:0,parts:G.parts?G.parts.length:0,voices:AU.voices|0,dropped:AU.dropped|0};}catch(e){return {state:'?'};}}
function telLog(type,data){const ev={t:telNow(),type,...data};TEL.log.push(ev);if(TEL.log.length>150)TEL.log.splice(0,TEL.log.length-150);
  try{localStorage.setItem(TEL_KEY,JSON.stringify(TEL.log.slice(-80)));}catch(e){}return ev;}
function telErr(e,where){TEL.errs++;const msg=String(e&&e.message||e).slice(0,200),stack=String(e&&e.stack||'').split('\n').slice(0,4).join(' | ').slice(0,400);
  const ev=telLog('error',{where,msg,stack,st:telState()});if(TEL.crashSent<3){TEL.crashSent++;telSend('crash',[ev]);}}
window.addEventListener('error',e=>telErr(e.error||e.message,'window '+(e.filename||'').split('/').pop()+':'+e.lineno));
window.addEventListener('unhandledrejection',e=>telErr(e.reason,'promise'));
// chien de garde : la boucle de jeu doit tourner quand on joue
let telTick=performance.now();
setInterval(()=>{const now=performance.now(),gap=now-telTick;telTick=now;
  if(gap>3500&&document.visibilityState==='visible'){TEL.freezes++;const ev=telLog('hang',{ms:Math.round(gap),st:telState()});if(TEL.crashSent<3){TEL.crashSent++;telSend('crash',[ev]);}}
  try{if(typeof SCREEN!=='undefined'&&SCREEN==='play'&&document.visibilityState==='visible'&&TEL.lastFrame&&now-TEL.lastFrame>3000&&!TEL.stalled){TEL.stalled=1;TEL.freezes++;const ev=telLog('loop-stopped',{ms:Math.round(now-TEL.lastFrame),st:telState()});if(TEL.crashSent<3){TEL.crashSent++;telSend('crash',[ev]);}}}catch(e){}
  telTrack();
},1000);
// appelé à chaque image par la boucle de jeu
function telFrame(now){if(TEL.lastFrame){const d=now-TEL.lastFrame;if(d>TEL.worst)TEL.worst=d;TEL.acc+=d;TEL.frames++;}TEL.lastFrame=now;TEL.stalled=0;}
// échantillon de perf toutes les 10 s
setInterval(()=>{if(!TEL.frames)return;const fps=Math.round(1000*TEL.frames/TEL.acc),w=Math.round(TEL.worst);let mem=0;try{mem=performance.memory?Math.round(performance.memory.usedJSHeapSize/1048576):0;}catch(e){}
  const s={fps,worst:w,mem,spr:typeof SPR!=='undefined'?SPR.size:0,...telState()};TEL.perf=s;if(fps<25||w>700)telLog('slow',s);TEL.frames=0;TEL.acc=0;TEL.worst=0;},10000);
// suivi des parties (sans toucher au code du jeu : on observe G)
function telTrack(){try{if(typeof G==='undefined'||!G||G.mode==='demo')return;
  if(TEL.cur&&TEL.cur.g!==G){TEL.cur.end=1;TEL.cur=null;}
  if(!TEL.cur){TEL.cur={g:G,mode:G.mode,t:0,score:0,cauris:0,countries:0,lvl:0};TEL.runs.push(TEL.cur);if(TEL.runs.length>40)TEL.runs.shift();telLog('start',{mode:G.mode});}
  const r=TEL.cur;if(!G.ended&&SCREEN==='play'&&!paused)r.t++;r.score=G.score|0;r.cauris=G.cauris|0;r.countries=Math.max(r.countries,G.mode==='adv'?(G.levelNo|0)+1:(G.cset?G.cset.size:(G.visited?G.visited.length:0)));r.lvl=G.levelNo|0;
  if(G.ended&&!r.end){r.end=1;telLog('end',{mode:r.mode,score:r.score,countries:r.countries});}}catch(e){}}
// ---------- envoi (web seulement) ----------
function telWeb(){try{return !(window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform())&&/^https:/.test(location.protocol)&&!/localhost|127\.0\.0\.1|claude|anthropic/.test(location.hostname);}catch(e){return false;}}
function telAllowed(){try{if(window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform())return false;if(navigator.globalPrivacyControl||navigator.doNotTrack==='1')return false;
  if(typeof SAVE!=='undefined'&&SAVE.noStats)return false;return telWeb();}catch(e){return false;}}
function telSummary(){const ua=navigator.userAgent,dev=/iPhone/.test(ua)?'iPhone':/iPad|Macintosh.*Mobile/.test(ua)||(navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform||''))?'iPad':/Android/.test(ua)?'Android':/Windows/.test(ua)?'Windows':/Mac/.test(ua)?'Mac':/Linux/.test(ua)?'Linux':'?';
  const br=/CriOS|Chrome/.test(ua)&&!/Edg/.test(ua)?'Chrome':/FxiOS|Firefox/.test(ua)?'Firefox':/Edg/.test(ua)?'Edge':/Safari/.test(ua)?'Safari':'?';
  let tot=0,seen=0;try{seen=COUNTRIES.filter(c=>stOf(c.c).v).length;tot=COUNTRIES.length;}catch(e){}
  return {v:APP_VER,sid:TEL.sid,dur:telNow(),lang:typeof LANG!=='undefined'?LANG:'?',dev,br,scr:screen.width+'x'+screen.height,
    runs:TEL.runs.map(r=>({m:r.mode,t:r.t,s:r.score,c:r.cauris,n:r.countries,l:r.lvl})),seen,tot,best:typeof SAVE!=='undefined'?SAVE.best|0:0,errs:TEL.errs,freezes:TEL.freezes,perf:TEL.perf||null,hero:typeof SAVE!=='undefined'&&SAVE.look?(SAVE.look.sex?'F':'H'):'?'};}
function telSend(kind,events,force){if(!(force?telWeb():telAllowed()))return;try{const body=JSON.stringify({kind,...telSummary(),events:(events||[]).slice(-12)});if(body.length>15000)return;
  const ok=navigator.sendBeacon&&navigator.sendBeacon('/api/session',new Blob([body],{type:'application/json'}));if(!ok)fetch('/api/session',{method:'POST',headers:{'Content-Type':'application/json'},body,keepalive:true}).catch(()=>{});TEL.sent++;TEL.lastSend=Date.now();}catch(e){}}
// fin de session : quand la page est cachée / fermée (iPhone : changement d'appli, verrouillage)
function telSession(){if(TEL.runs.length===0&&telNow()<20)return;if(Date.now()-TEL.lastSend<30000&&TEL.sent)return;telSend('session',TEL.log.filter(e=>e.type!=='start'&&e.type!=='end').slice(-8));}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')telSession();});
window.addEventListener('pagehide',telSession);
// rapport de bug manuel (écran AIDE)
function telReport(){const note=(window.prompt(LANG==='en'?'Describe the bug (optional):':'Décris le bug (facultatif) :')||'').slice(0,300);const ev=telLog('report',{note,st:telState()});
  const txt=JSON.stringify({...telSummary(),log:TEL.log.slice(-40)},null,1);try{navigator.clipboard&&navigator.clipboard.writeText(txt);}catch(e){}
  telSend('report',TEL.log.slice(-11).concat([ev]),true);return txt;}
