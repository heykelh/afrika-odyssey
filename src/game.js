// ===================== JEU (rendu NES 320x180) =====================
const $=id=>document.getElementById(id);
const cv=document.getElementById('game'),ctx=cv.getContext('2d',{willReadFrequently:true});
// HUD sur un calque séparé, 3x plus fin et jamais tramé : il reste net pendant que le décor défile
const hcv=document.getElementById('hudcv'),hctx=hcv.getContext('2d'),HUDS=3;let TC=ctx;
function hudBegin(){hctx.setTransform(1,0,0,1,0,0);hctx.clearRect(0,0,hcv.width,hcv.height);hctx.setTransform(HUDS,0,0,HUDS,0,0);hctx.imageSmoothingEnabled=false;TC=hctx;}
function hudEnd(){TC=ctx;}
let hudT=0,hudKey='';
const NW=320,NH=180,RS=NW/W,PX=100,FONT='"Press Start 2P",ui-monospace,monospace';
const CHL=1750;
// ---------- palette NES + tramage ----------
const NES=['#7C7C7C','#0000FC','#0000BC','#4428BC','#940084','#A80020','#A81000','#881400','#503000','#007800','#006800','#005800','#004058','#000000','#BCBCBC','#0078F8','#0058F8','#6844FC','#D800CC','#E40058','#F83800','#E45C10','#AC7C00','#00B800','#00A800','#00A844','#008888','#F8F8F8','#3CBCFC','#6888FC','#9878F8','#F878F8','#F85898','#F87858','#FCA044','#F8B800','#B8F818','#58D854','#58F898','#00E8D8','#787878','#A4E4FC','#B8B8F8','#D8B8F8','#F8B8F8','#F8A4C0','#F0D0B0','#FCE0A8','#F8D878','#D8F878','#B8F8B8','#B8F8D8','#00FCFC','#F8D8F8','#C88848','#8C5028','#5C3418','#3C2010','#E0A878','#6C9C34','#3C7020','#A8C858','#D8A060','#B07040','#2C5C2C','#E8C890','#D80020','#00A050'];
const PAL=NES.map(h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]);
const LUT=new Uint32Array(32768);
(()=>{for(let r=0;r<32;r++)for(let g=0;g<32;g++)for(let b=0;b<32;b++){const R0=r*8+4,G0=g*8+4,B0=b*8+4;let best=0,bd=1e9;for(let i=0;i<PAL.length;i++){const p=PAL[i],dr=R0-p[0],dg=G0-p[1],db=B0-p[2],rm=(R0+p[0])/2,d=(2+rm/256)*dr*dr+4*dg*dg+(2+(255-rm)/256)*db*db;if(d<bd){bd=d;best=i;}}const p=PAL[best];LUT[(r<<10)|(g<<5)|b]=(255<<24)|(p[2]<<16)|(p[1]<<8)|p[0];}})();
const BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>(v-7.5)*.7|0);
// Rendu « SNES » : chaque canal ramené à 5 bits (32 768 couleurs, comme la Super Nintendo), sans tramage : dégradés lisses, aucun point parasite.
function quantize(){const im=ctx.getImageData(0,0,NW,NH),d=new Uint32Array(im.data.buffer);for(let i=0;i<d.length;i++){const v=d[i];d[i]=(v&0xff000000)|(v&0xf8f8f8)|((v>>5)&0x070707);}ctx.putImageData(im,0,0);}
// ===================== COURSE INFINIE : UN PAYS AU HASARD TOUTES LES 2 À 6 SECONDES =====================
const N=COUNTRIES.length;
// ---------- sauvegarde locale ----------
const KEY='afrikaSwitch.v3';
const fresh=()=>({look:{...DEFAULT_LOOK},stats:{},cauris:0,best:0,runs:0,music:.7,sfx:.8,muted:false,missions:0});
let SAVE=(()=>{try{const s=JSON.parse(localStorage.getItem(KEY)||localStorage.getItem('afrikaSwitch.v2')||'null');if(s&&s.stats){const o=Object.assign(fresh(),s);if(s.bestTour&&!s.best)o.best=s.bestTour;return o;}}catch(e){}return fresh();})();
function persist(){try{localStorage.setItem(KEY,JSON.stringify(SAVE));}catch(e){}}
function stOf(cc){const s=SAVE.stats[cc]||(SAVE.stats[cc]={t:0,v:0,items:[0,0,0],pl:0});if(s.pl==null)s.pl=0;if(!s.items)s.items=[0,0,0];return s;}
AU.musicVol=SAVE.music;AU.sfxVol=SAVE.sfx;AU.muted=SAVE.muted;

const HURT=['Aïe, mon boubou !','Ouille !','Ma tenue !','Mes cauris !','Hé, la chèvre !'];
const YAY=['Trop beau !','Souvenir !','Dans la poche !','Waouh !'];
const POW={afrika:['AFK','MAMA AFRIKA'],baobab:['BAO','Pain de singe'],pili:['PIL','Pili-pili'],calebasse:['CAL','Calebasse : +1 vie'],magnet:['🧲','Aimant'],shield:['🛡️','Bouclier'],x2:['⭐','Score x2'],slow:['🐢','Ralenti'],heart:['❤️','Vie +1'],fever:['🔥','Invincible'],wings:['🪶','Ailes : sauts infinis'],giant:['💪','Géant'],speed:['💨','Super vitesse']};
const heroOut=()=>SAVE.suitOn?SOL_SUIT:G.co.out;
const canGlide=()=>SAVE.suitOn||(G&&G.co&&G.co.c==='sol');
const PWK=['afrika','magnet','x2','slow','fever','wings','giant','speed'];
const rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)],clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const asc=s=>s.replace(/’/g,"'").replace(/ɛ/g,'e');
// fonctionnalités activables : le mode AVENTURE est mis de côté (futur contenu payant), son code reste intact
const FEATURES={adventure:false};
let G=null,SCREEN='title',paused=false;
const INPUT={jump:false,down:false,left:false,right:false,run:false,jumpHeld:false};

// ---------- missions (3 actives à la fois) ----------
const MISSIONS=[
 ['pays5','Visite 5 pays',5,()=>G.cset.size],['pays12','Visite 12 pays',12,()=>G.cset.size],['pays25','Visite 25 pays',25,()=>G.cset.size],
 ['cau100','Ramasse 100 cauris',100,()=>G.cauris],['cau250','Ramasse 250 cauris',250,()=>G.cauris],
 ['bnc8','Rebondis 8 fois',8,()=>G.bounces],['itm3','Trouve 3 souvenirs',3,()=>G.itemsGot],['evt3','Vis 3 événements',3,()=>G.events],
 ['ride','Monte sur un animal',1,()=>G.rides],['streak6','6 pays de suite sans être touché',6,()=>G.maxStreak],
 ['portal','Passe un portail mystère',1,()=>G.portals],['combo40','40 cauris de suite sans être touché',40,()=>G.maxCombo],['herd5','Rebondis sur 5 animaux',5,()=>G.animalBounces]];
function newMission(){const used=new Set([...G.mis.map(m=>m[0]),...G.misDone]);const pool=MISSIONS.filter(m=>!used.has(m[0]));return pool.length?pick(pool):null;}
// ---------- événements surprises ----------
const EVENTS={night:['LA NUIT TOMBE : CAURIS LUMINEUX x2',14],monsoon:['SAISON DES PLUIES !',10],masks:['DANSE DES MASQUES : REBONDIS !',8],market:['JOUR DE MARCHÉ : ATTRAPE LES FRUITS !',8],boss:['',24],boss2:['',24],rain:['PLUIE DE CAURIS !',6],herd:['GRANDE MIGRATION ! REBONDIS !',7],fest:['C’EST LA FÊTE !',7],storm:['HARMATTAN ! CAURIS x2',7],
 ride:['',7],moon:['NOIX DE KOLA : SAUT LUNAIRE !',6],giant:['ATTENTION : CHÈVRE GÉANTE !',6],flash:['DÉFI ÉCLAIR : 15 CAURIS EN 8 S',8],portal:['PORTAIL MYSTÈRE : HAUT OU BAS ?',5],culture:['',9]};

function newRun(mode,o={}){
  G={mode,dist:0,v:95,t:0,lives:3,score:0,cauris:0,combo:0,maxCombo:0,mult:1,hit:0,bounces:0,animalBounces:0,itemsGot:0,events:0,rides:0,portals:0,streak:0,maxStreak:0,
    p:{y:GY,vy:0,ground:true,jumps:0,slide:0,inv:0,coyote:0,buffer:0,ph:0,spin:0,say:null,sayT:0},
    ents:[],pits:[],plats:[],parts:[],texts:[],pw:{magnet:0,x2:0,slow:0,fever:0,shield:0},
    next:380,plan:[],pi:-1,phase:'run',prevSc:null,fade:0,wipe:0,pop:null,evBan:null,ev:null,nextEv:7,
    cset:new Set(),visited:[],firstRide:1,firstQuiz:1,quiz:null,maasai:null,legsN:0,bossAt:0,beat:{},rideOut:null,newFound:[],shake:0,timeAcc:0,ended:false,mis:[],misDone:[],layerT:0,ready:mode==='demo'?0:2.2,flash:null};
  G.daily=!!o.daily;const first=o.first||pickCountry(null);G.plan.push(mkSeg(first,0,mode==='demo'?480:95*rnd(9,12)));extendPlan();switchTo(0,true);
  if(mode!=='demo'){for(let i=0;i<3;i++){const m=newMission();if(m)G.mis.push(m);}}
  AU.layers=mode==='demo'?3:2;auMood('normal');
}
// pays fermés (bonus pas encore débloqués) : jamais en partie, mais visibles dans la démo de l'écran titre pour donner envie
const openOk=c=>(G&&G.mode==='demo')||!META_READY||landOpen(c);
function pickCountry(not){
  const nb=COUNTRIES.filter(c=>c.bonus&&openOk(c)).length,bonus=nb>0&&Math.random()<Math.min(.14,.02+.006*nb);
  let pool=COUNTRIES.filter(c=>!!c.bonus===bonus&&openOk(c)&&c!==not&&!(G&&G.visited.slice(-6).includes(c.c)));
  // le voyage : on passe chez un voisin (route réelle) 4 fois sur 5
  if(not&&!bonus&&Math.random()<.8){const nb=neighbours(BONUS_HOME[not.c]||not.c).concat(BONUS_HOME[not.c]||[]),near=pool.filter(c=>nb.includes(c.c));if(near.length)pool=near;}
  const unseen=pool.filter(c=>!stOf(c.c).v);
  return (unseen.length&&Math.random()<.5)?pick(unseen):pick(pool.length?pool:COUNTRIES.filter(c=>!c.bonus));
}
// pas de motos ni de plots de chantier dans les royaumes d'autrefois
function mobKey(sc){if(sc.safari)return 'safari';if(sc.c==='shr'&&sc.t!=='mountain')return 'sahara';if((sc.t==='city'||sc.t==='souk')&&sc.co&&sc.co.r==='B'&&sc.c!=='sol')return 'village';return sc.t;}
// lieu : le lieu culte à la 1re visite, puis de préférence les lieux pas encore vus ; jour / coucher / nuit en alternance
var TODI=Math.floor(Math.random()*4);const TODSEQ=['day','day','dusk','night'];
function pickZ(co,not){const st=stOf(co.c),planned=G&&G.plan?G.plan.some(s=>s.co===co):false;
  if(!st.v&&!planned&&not==null)return iconZ(co);
  const n=co.ch.length,all=[...Array(n).keys()].filter(i=>i!==not),fresh=all.filter(i=>!(st.pl&(1<<i)));return pick(fresh.length&&Math.random()<.7?fresh:all);}
function mkSeg(co,start,len,not){const z=pickZ(co,not),tod=TODSEQ[(TODI++)%4],sc=todScene(sceneOf(co,z),tod);return {co,z,sc,tod,wx:weatherFor(sc),start,end:start+len,item:Math.random()<.85,itemDone:false,leg:1};}
function extendPlan(){while(G.plan[G.plan.length-1].end<G.next+W*2){const last=G.plan[G.plan.length-1];const len=G.v*rnd(12,16);
  // une étape = 2 lieux du même pays (sauf pays bonus et démo), puis la frontière
  if(last.leg===1&&!last.co.bonus&&G.mode!=='demo'&&last.co.ch.length>1){const s=mkSeg(last.co,last.end,len,last.z);s.stay=1;s.leg=2;G.plan.push(s);}
  else G.plan.push(mkSeg(pickCountry(last.co),last.end,len));}}
function segAt(x){for(let i=G.plan.length-1;i>=0;i--)if(x>=G.plan[i].start)return G.plan[i];return G.plan[0];}
function switchTo(i,first){
  const s=G.plan[i];G.pi=i;
  if(!first){G.prevSc=G.sc;G.fade=.55;G.wipe=G.mode==='demo'?.5:0;G.p.spin=.9;sfx('switch');if(G.mode!=='demo'){if(G.lastHit===G.hit){G.streak++;G.maxStreak=Math.max(G.maxStreak,G.streak);}else G.streak=1;}}
  G.lastHit=G.hit;if(G.mode!=='demo'){if(!s.stay)G.legsN=(G.legsN||0)+1;else if(s.leg===2&&(G.legsN===2||G.legsN%3===2)){G.bossAt=G.t+rnd(3,5);G.nextEv=Math.max(G.nextEv,G.bossAt+1);}}G.co=s.co;G.sc=s.sc;G.pop={t:0,co:s.co,place:s.sc.p};if(G.mode!=='demo'&&!s.co.bonus){if(s.sc.safari)G.evBan={t:0,txt:'MODE SAFARI ! OUVRE LES YEUX'};else if(s.stay)G.evBan={t:0,txt:'NOUVEAU LIEU : '+asc(s.sc.p.toUpperCase())};else if(s.z===iconZ(s.co)&&!stOf(s.co.c).v)G.evBan={t:0,txt:'BIENVENUE : '+asc(s.sc.p.toUpperCase())+' !'};}if(s.co.bonus&&G.mode!=='demo'){G.evBan={t:0,txt:s.co.c==='sol'?'ARMURE SOLAIRE ! GARDE A POUR PLANER':'PAYS BONUS : '+asc(s.co.n.toUpperCase())};setTimeout(()=>sfx('fanfare'),400);}
  if(G.mode!=='demo'){const st=stOf(s.co.c),isNew=!st.v;st.v++;st.pl|=1<<s.z;if(isNew){G.newFound.push(s.co.c);setTimeout(()=>{if(G&&!G.ended){floatText(PX,G.p.y-62,'NOUVEAU TAMPON !','#58f898');sfx('stamp');}},500);}
    G.cset.add(s.co.c);G.visited.push(s.co.c);persist();}
  else G.visited.push(s.co.c);
  if(AU.ctx&&AU.ctx.state==='running'&&(G.mode!=='demo'||AU.style)){auPlay(s.co,first,s.z,s.sc);if(!first&&G.mode!=='demo')auStinger(s.co);}
  G.layerT=0;
}
function speedMood(){if(!G)return 'normal';if(G.pw.fever>0||(G.ev&&G.ev.k==='fest'))return 'sped';if(G.pw.slow>0)return 'slowmo';if(G.combo>=30)return 'sped';return 'normal';}

// ---------- génération ----------
function addCoins(x0,n,dx,yf){for(let i=0;i<n;i++)G.ents.push({type:'coin',x:x0+i*dx,y:yf(i)});}
function arc(x0,n,dx,base,hgt){addCoins(x0,n,dx,i=>base-Math.sin((i+.5)/n*Math.PI)*hgt);}
function addObst(x,k,extra={}){const [w,h]=mobDims(k),n=k==='pot'?(extra.n||1):1,m=MOB[k],sc=extra.scale||1;G.ents.push({type:'obst',k,x,y:GY,w:w*n*sc,h:h*sc,n,vx:extra.vx!=null?extra.vx:(m.vx||0),big:m.big,soft:extra.soft,scale:sc,giant:extra.giant});}
function addFly(x,k){const [w,h]=mobDims(k);G.ents.push({type:'bird',k,x,y:GY-25,w,h,vx:MOB[k].vx,phase:Math.random()*6});}
function spawnChunk(){
  {const nx=G.plan.find(s=>s.start>G.next-40);if(nx&&nx.start-G.next<230&&G.plan.indexOf(nx)>0){const x0=G.next;addCoins(x0+10,7,(nx.start-x0-20)/7,i=>GY-14-Math.sin(i/6*Math.PI)*36);G.next=nx.start+110;return;}}
  const x=G.next,seg=segAt(x),S=MOBSETS[mobKey(seg.sc)]||MOBSETS.savanna,ev=G.ev?G.ev.k:null;
  if(G.phase==='portal'){G.next+=120;return;}
  // souvenir du pays de ce segment
  if(G.mode!=='demo'&&seg.item&&!seg.itemDone&&x>seg.start+40&&x<seg.end-170){seg.itemDone=true;const st=stOf(seg.co.c);let idx=st.items.findIndex(v=>!v);if(idx<0)idx=Math.floor(Math.random()*3);
    G.plats.push({x:x+30,y:GY-54,w:84});addCoins(x+38,4,18,()=>GY-64);G.ents.push({type:'item',idx,cc:seg.co.c,x:x+72,y:GY-84});G.next=x+170;return;}
  if(G.mode!=='demo'&&TISSU[seg.co.c]&&!seg.fabDone&&x>seg.start+260&&x<seg.end-220){seg.fabDone=true;if(Math.random()<(fabGot(seg.co.c)?.12:.5)){
    addCoins(x+10,7,12,i=>GY-20-i*13);G.ents.push({type:'fab',cc:seg.co.c,x:x+108,y:GY-118});G.next=x+200;return;}}
  const d=clamp(Math.max(G.t/300,(G.cset.size-1)/10),0,1);let len=110;
  if(ev==='quiz'||ev==='boss'||ev==='masks'||ev==='market'||ev==='culture'){addCoins(x+10,6,16,i=>GY-12-(i%2)*16);G.next=x+150;return;}
  if(ev==='fest'){G.ents.push({type:'obst',k:'drum',x:x+40,y:GY,w:mobDims('drum')[0],h:mobDims('drum')[1],n:1,vx:0,big:1});addCoins(x+20,6,14,i=>GY-96-Math.sin(i/5*Math.PI)*12);G.next=x+150;return;}
  if(ev==='flash'||ev==='storm'&&Math.random()<.3){addCoins(x+10,8,14,i=>GY-12-((i%4)<2?0:20));G.next=x+130;return;}
  if(ev==='moon'){addCoins(x+10,7,16,i=>GY-110-Math.sin(i/6*Math.PI)*30);if(Math.random()<.5)addObst(x+60,pick(S.st));G.next=x+150;return;}
  const W8=[['line',2.6],['obst',4],['goat',2],['bird',1.2+d*1.4],['plat',2.4],['pit',.6+d*1.1],['double',d*2.2],['drum',1.1]];
  let tot=W8.reduce((a,b)=>a+b[1],0),r=Math.random()*tot,kind='line';for(const [k,w] of W8){if((r-=w)<0){kind=k;break;}}
  if(ev==='ride'&&kind==='pit')kind='obst';
  switch(kind){
    case 'line':if(Math.random()<.5)addCoins(x+10,6,16,()=>GY-10);else addCoins(x+10,6,16,i=>GY-44-Math.sin(i/5*Math.PI)*8);break;
    case 'obst':addObst(x+46,pick(S.st),{n:1+Math.floor(Math.random()*2)});arc(x+12,5,18,GY-18,40);len=120;break;
    case 'goat':{const k=pick(S.wk);addObst(x+(MOB[k].vx<-60?250:150),k);arc(x+40,5,18,GY-16,38);len=k==='moto'?250:150;break;}
    case 'bird':addFly(x+70,seg.sc.n?'bat':pick(S.fl));addCoins(x+40,5,15,()=>GY-7);len=130;break;
    case 'plat':{const y1=GY-46;G.plats.push({x:x+20,y:y1,w:92});addCoins(x+28,5,18,()=>y1-10);if(Math.random()<.55){G.plats.push({x:x+130,y:GY-84,w:70});addCoins(x+136,4,18,()=>GY-94);len=220;}else len=130;break;}
    case 'pit':{const w=36+d*22;G.pits.push({x:x+40,w});arc(x+20,5,(w+40)/5,GY-14,44);len=w+100;break;}
    case 'double':{const gap=Math.max(80,G.v*.95);addObst(x+30,pick(S.st));addObst(x+30+gap,pick(S.st));arc(x+12,4,14,GY-16,34);arc(x+18+gap,4,14,GY-16,34);len=gap+90;break;}
    case 'drum':addObst(x+40,'drum');addCoins(x+30,5,16,i=>GY-92-Math.sin(i/4*Math.PI)*10);len=130;break;
  }
  if(Math.random()<.016&&G.mode!=='demo'&&!(G.pw.afrika>0))G.ents.push({type:'pow',k:'afrika',x:x+len*.3,y:GY-70});
  else if(Math.random()<.1&&G.mode!=='demo')G.ents.push({type:'pow',k:pick((G.p.form||0)===0?['baobab','baobab','baobab','magnet','x2','slow','pili']:['pili','pili','magnet','x2','slow','baobab',Math.random()<.25?'calebasse':'x2']),x:x+len*.5,y:GY-62});
  G.next=x+len+(60+Math.random()*80)*(G.v/100);
}
function spawnPortals(x){
  G.phase='portal';const a=pickCountry(G.co);let b=pickCountry(G.co);let tries=0;while((b===a||b.r===a.r)&&tries++<20)b=pickCountry(G.co);if(b===a)b=pick(COUNTRIES.filter(c=>c!==a&&c!==G.co&&openOk(c)));
  G.ents.push({type:'sign',x:x+40});G.plats.push({x:x+150,y:GY-62,w:170});G.ents.push({type:'portal',x:x+260,opts:[a,b]});G.next=x+460;
  const cur=G.plan[G.pi];cur.end=x+300+600;G.plan.length=G.pi+1;
}
function takePortal(co){startWarp(co,PX,G.p.y-14,()=>doPortal(co));}
function doPortal(co){G.portals++;G.phase='run';const cur=G.plan[G.pi];cur.end=G.dist+PX;G.plan.length=G.pi+1;const len=G.v*rnd(9,15);G.plan.push(mkSeg(co,cur.end,len));extendPlan();switchTo(G.pi+1);}

// ---------- événements ----------
// les événements qui vont avec le décor : pas de mousson dans le désert, pas de migration en ville…
const EV_T={monsoon:t=>!['desert','oasis'].includes(t),storm:t=>['desert','oasis','savanna','village','souk','medina'].includes(t),herd:t=>t==='savanna',
  market:t=>['city','souk','medina','village','beach','river'].includes(t),masks:(t,co)=>co.r!=='N'&&['village','forest','city','savanna'].includes(t)};
function startEvent(force){
  const t0=G.sc.t;let keys=Object.keys(EVENTS).filter(k=>k!==G.lastEv&&k!=='boss'&&k!=='boss2'&&!(k==='ride'&&!rideFor(G.sc,G.co))&&!(k==='culture'&&!CULTURE[G.co.c])&&!(EV_T[k]&&!EV_T[k](t0,G.co)));
  if(keys.includes('culture'))keys.push('culture','culture');if(keys.includes('ride'))keys.push('ride');
  let k=force||pick(keys);if(!force&&G.firstRide&&keys.includes('ride')){k='ride';G.firstRide=0;}G.lastEv=k;const [name,dur]=EVENTS[k];
  G.ev={k,t:0,dur,acc:0};G.events++;
  let label=name;
  if(k==='ride'){label=rideStart(rideFor(G.sc,G.co)||'zebra');}
  if(k==='fest'){auMood('sped');}
  if(k==='giant'){addObst(G.dist+W+60,'goat',{scale:2.2,vx:-48,giant:1});}
  if(k==='flash'){G.flash={got:0,c0:G.cauris};}
  if(k==='portal'){spawnPortals(Math.max(G.next,G.dist+W));}
  if(k==='night'){auPlay(G.co,false,G.plan[G.pi].z,todScene(G.sc,'night'));setTimeout(()=>sfx('call'),300);}
  if(k==='monsoon'){G.flashT=.25;sfx('thunder');}
  if(k==='masks'){auMood('sped');sfx('gong');}
  if(k==='market')sfx('cheer');
  if(k==='culture'){const c=cultureOf(G.co.c);G.ev.kind=c.kind;label=c.n;cardShow(G.co.c);stOf(G.co.c).cult=1;auMood('sped');sfx(c.kind==='masks'?'gong':'cheer');}
  if(k==='boss'||k==='boss2'){G.ev.k='boss';rbStart();return;}
  G.evBan={t:0,txt:label};sfx('zone');
}
function endEvent(){
  const k=G.ev.k;
  if(k==='ride')rideEnd();
  if(k==='flash'){const got=G.cauris-G.flash.c0;if(got>=15){G.score+=1500;G.lives=Math.min(9,G.lives+1);G.evBan={t:0,txt:'DÉFI RÉUSSI ! +1500 ET 1 VIE'};sfx('1up');}else{G.evBan={t:0,txt:'DÉFI RATÉ : '+got+'/15'};}G.flash=null;}
  if(k==='night')auPlay(G.co,false,G.plan[G.pi].z,G.sc);
  if(k==='monsoon'){G.rainbow=5;floatText(W/2,80,'ARC-EN-CIEL !','#58f898');}
  if(k==='boss'&&G.rb){G.rb.st='flee';bossSay(G.rb,BYE,1);G.beat=G.beat||{};G.beat[G.rb.key]=(G.beat[G.rb.key]||0)+1;G.evBan={t:0,txt:"IL S'ENFUIT ! IL REVIENDRA…"};}
  G.ev=null;G.nextEv=G.t+rnd(9,15);auMood(speedMood());
}
function updEvent(dt){
  const e=G.ev;e.t+=dt;e.acc+=dt;
  if(e.k==='rain'&&e.acc>.11){e.acc=0;G.ents.push({type:'coin',x:G.dist+rnd(130,W+40),y:-10,vy:rnd(70,120),fall:1});}
  if(e.k==='herd'&&e.acc>.6&&e.t<e.dur-1.2){e.acc=0;const k=Math.random()<.5?'zebra':'gnu';addObst(G.dist+W+40,k,{soft:1,vx:-70});}
  if(e.k==='fest'&&e.acc>.08){e.acc=0;G.parts.push({x:rnd(0,W),y:-4,vx:rnd(-20,20),vy:rnd(40,90),life:2.5,col:pick(['#f8b800','#e40058','#00a800','#3cbcfc','#fcfcfc']),s:2});}
  if(e.k==='storm'&&e.acc>.03){e.acc=0;G.parts.push({x:W+4,y:rnd(20,GY),vx:-rnd(260,420),vy:rnd(-10,20),life:1.6,col:pick(['#e0a878','#d8a060','#fce0a8']),s:2});}
  if(e.k==='culture'){if(e.kind==='masks'){if(e.acc>.75&&e.t<e.dur-1){e.acc=0;addObst(G.dist+W+40,'mask_'+maskKey(G.co.c),{soft:1,vx:-25});}}else if(e.acc>.08){e.acc=0;const fc=flagCols(G.co.c);G.parts.push({x:rnd(0,W),y:-4,vx:rnd(-20,20),vy:rnd(40,90),life:2.5,col:fc.length?pick(fc):'#f8b800',s:2});}}
  if(e.k==='masks'&&e.acc>.75&&e.t<e.dur-1){e.acc=0;addObst(G.dist+W+40,'mask_'+maskKey(G.co.c),{soft:1,vx:-25});if(Math.random()<.5)sfx('call');}
  if(e.k==='market'&&e.acc>.42&&e.t<e.dur-.8){e.acc=0;G.ents.push({type:'fruit',x:G.dist+W+10,y:GY-rnd(20,60),vx:rnd(-90,-40),vy:rnd(-260,-160),e:pick(['🥭','🍌','🍍','🥥','🍉','🥑'])});}
  if(e.k==='boss'){if(e.t>=e.dur&&G.rb&&G.rb.st!=='dying'&&G.rb.st!=='flee')endEvent();}
  else if(e.k!=='portal'&&e.t>=e.dur)endEvent();
  else if(e.k==='portal'&&G.phase!=='portal'&&e.t>1)endEvent();
}

// ---------- mise à jour ----------
function mobSounds(){for(const e of G.ents){if(e.heard||e.dead||(e.type!=='obst'&&e.type!=='bird'))continue;const sx=e.x-G.dist;if(sx<W+10&&sx>-20){e.heard=true;const k=MOBSND[e.k];if(k&&Math.random()<.75)sfx(k);}}}
function update(dt){if(G.warp){updWarp(dt);G.t+=dt;return;}if(G.dying){dieUpdate(dt);G.t+=dt;G.texts.forEach(x=>x.t+=dt);G.texts=G.texts.filter(x=>x.t<(x.life||1.2));return;}if(G.mode!=='demo')mobSounds();
  const p=G.p,demo=G.mode==='demo';
  if(G.ready>0)G.ready-=dt;if(G.hint>0)G.hint-=dt;
  G.t+=dt;G.layerT+=dt;if(G.fade>0)G.fade-=dt;if(G.wipe>0)G.wipe-=dt;
  if(G.pop){G.pop.t+=dt;if(G.pop.t>2)G.pop=null;}if(G.evBan){G.evBan.t+=dt;if(G.evBan.t>2.6)G.evBan=null;}
  for(const k of PWK)if(G.pw[k]>0){G.pw[k]-=dt;if(G.pw[k]<=0){G.pw[k]=0;if(k==='afrika')endAfrika();auMood(speedMood());floatText(PX,G.p.y-50,'FIN : '+POW[k][1]);}}
  if(G.pw.afrika>0)afrikaTick(PX,G.p.y);
  if(G.rainbow>0)G.rainbow-=dt;if(G.cheerT>0)G.cheerT-=dt;
  if(G.cauriRain>0&&Math.random()<.5){G.cauriRain--;G.ents.push({type:'coin',x:G.dist+rnd(130,W+40),y:-10,vy:rnd(80,130),fall:1});}
  {const ek=G.ev&&G.ev.k;tickWeather(dt,ek==='monsoon'?'rain':ek?null:segAt(G.dist+PX).wx);}
  G.v=demo?100:92+Math.min(55,G.t*.3);
  const v=G.v*(G.pw.slow>0?.6:1)*(G.pw.fever>0?1.2:1)*rideSpeed()*(G.phase==='portal'?.9:1)*(G.pw.speed>0?1.35:1);
  G.dist+=v*dt;
  // changement de pays
  extendPlan();const wx=G.dist+PX;
  if(G.pi+1<G.plan.length&&wx>=G.plan[G.pi+1].start){const ni=G.pi+1;if(demo||G.plan[ni].stay)switchTo(ni);
    else if(!p.ground&&p.y<GY-8&&(p.jumps||0)<2){G.portals=(G.portals||0)+1;startWarp(G.plan[ni].co,PX,p.y-16,()=>switchTo(ni));return;}
    else{// portail ignoré : on reste dans le pays et un autre portail viendra plus loin
      const cur=G.plan[G.pi];G.plan.length=G.pi+1;cur.end=wx+G.v*rnd(1.2,2);G.plan.push(mkSeg(cur.co,cur.end,G.v*rnd(8,12),cur.z));G.plan[G.pi+1].stay=1;extendPlan();G.skipped=(G.skipped||0)+1;
      floatText(PX,p.y-56,'ON RESTE EN '+asc(cur.co.n.toUpperCase()).slice(0,14)+' !','#3cbcfc');sfx('whistle');}}
  // musique qui monte
  if(!demo){const want=G.layerT<1.2?2:3;if(want!==AU.layers)AU.layers=want;}
  // événements
  if(!demo){rideUpdate(dt);rideOutUpdate(dt);ambUpdate(dt);fireUpdate(dt);jarUpdate();formFx(dt);if(G.p.grow>0)G.p.grow-=dt;if(G.rb&&G.rb.sayT>0)G.rb.sayT-=dt;
    if(G.ev)updEvent(dt);else if(G.bossAt&&G.t>G.bossAt&&G.phase==='run'){G.bossAt=0;startEvent('boss');}else if(G.t>G.nextEv&&G.phase==='run')startEvent();}
  // missions
  if(!demo&&Math.floor(G.t*4)!==Math.floor((G.t-dt)*4)){G.mis.forEach((m,i)=>{if(m[3]()>=m[2]){G.misDone.push(m[0]);G.score+=2000;SAVE.missions++;G.evBan={t:0,txt:'MISSION : '+m[1].toUpperCase()+' +2000'};sfx('win');G.mis[i]=newMission();}});G.mis=G.mis.filter(Boolean);}
  // statistiques de temps
  if(!demo){G.timeAcc+=dt;if(G.timeAcc>=2){stOf(G.co.c).t+=G.timeAcc;G.timeAcc=0;persist();}}
  // pilote auto (écran titre)
  if(demo){p.inv=1;for(const e of G.ents){const dx=e.x-wx;if(e.type==='obst'&&dx>6&&dx<40+v*.12+Math.max(0,-(e.vx||0))*.3&&p.ground)INPUT.jump=true;if(e.type==='bird'&&dx>0&&dx<46&&p.ground)INPUT.down=true;}for(const pt of G.pits){const dx=pt.x-wx;if(dx>0&&dx<34&&p.ground)INPUT.jump=true;}}
  // joueur
  const grav=G.ev&&G.ev.k==='moon'?480:1150,floor=rideFloor();
  p.buffer-=dt;p.coyote-=dt;if(p.slide>0)p.slide-=dt;if(p.inv>0)p.inv-=dt;if(p.spin>0)p.spin-=dt*1.6;if(p.sayT>0)p.sayT-=dt;
  if(INPUT.jump){INPUT.jump=false;p.buffer=.14;}
  if(INPUT.down){INPUT.down=false;if(p.ground&&!G.ride)p.slide=.6;else if(!p.ground)p.vy=Math.max(p.vy,430);}
  if(p.buffer>0){
    if(p.ground||p.coyote>0){p.vy=-372;p.ground=false;p.coyote=0;p.jumps=1;p.buffer=0;p.slide=0;p.jT=G.t;sfx('jump');puff(PX,p.y,6);}
    else if(p.jumps<2||G.pw.wings>0){p.vy=-330;p.jumps=2;p.buffer=0;p.djT=G.t;sfx('jump2');puff(PX,p.y-6,8);}
  }
  if(canGlide()&&INPUT.jumpHeld&&p.vy>70&&!p.ground&&!demo){p.vy=70-grav*dt;if(Math.random()<.5)G.parts.push({x:PX-8,y:p.y-14,vx:-40,vy:rnd(-10,10),life:.4,col:pick(['#f8b800','#3cbcfc','#fc5a30'])});}
  const prevY=p.y;p.vy=Math.min(p.vy+grav*dt,620);p.y+=p.vy*dt;
  let landed=false;const overPit=!G.ride&&G.pits.some(pt=>wx>pt.x+4&&wx<pt.x+pt.w-4);
  if(p.vy>=0){for(const pl of G.plats){if(wx>pl.x-4&&wx<pl.x+pl.w+4&&prevY<=pl.y+1&&p.y>=pl.y){p.y=pl.y;landed=true;break;}}if(!landed&&!overPit&&p.y>=floor){p.y=floor;landed=true;}}
  if(landed){if(!p.ground){p.landT=G.t;if(p.vy>200)puff(PX,p.y,4);}p.ground=true;p.vy=0;p.jumps=0;}else{if(p.ground)p.coyote=.09;p.ground=false;}
  if(overPit&&p.y>GY+18&&!G.dying){if(G.mode==='demo'||G.pw.afrika>0||G.pw.wings>0){p.vy=-470;p.y=GY+18;p.jumps=1;}else loseLife('pit');}
  if(G.rb)rbUpdate(dt,prevY);
  p.ph+=dt*v/8;
  const top=p.y-(p.slide>0?12:27),smash=G.pw.fever>0||!!G.ride||G.pw.giant>0;
  for(const e of G.ents){
    if(e.dead)continue;if(e.vx)e.x+=e.vx*dt;if(e.fall){e.y+=e.vy*dt;if(e.y>GY-6){e.y=GY-6;e.fall=0;}}
    const sx=e.x-G.dist;if(sx<-80||sx>W+80){if(sx<-80)e.dead=true;continue;}
    switch(e.type){
      case 'coin':{let dx=sx-PX,dy=e.y-(p.y-14);if((G.pw.magnet>0||smash)&&Math.abs(dx)<110&&Math.abs(dy)<110){e.x-=dx*dt*7;e.y-=dy*dt*7;dx=e.x-G.dist-PX;dy=e.y-(p.y-14);}if(Math.abs(dx)<15&&e.y>p.y-36&&e.y<p.y+8){e.dead=true;getCoin(e.x-G.dist,e.y);}break;}
      case 'item':if(Math.abs(sx-PX)<14&&Math.abs(e.y-(p.y-14))<22){e.dead=true;getItem(e,sx);}break;
      case 'fab':if(Math.abs(sx-PX)<18&&Math.abs(e.y-(p.y-14))<26){e.dead=true;getFabric(e,sx);}break;
      case 'pow':powFly(e,dt);if(Math.abs(sx-PX)<14&&Math.abs(e.y-(p.y-14))<20){e.dead=true;getPow(e.k,sx,e.y);}break;
      case 'jar':if(Math.abs(sx-PX)<16&&e.y>p.y-46&&e.y<p.y+4){jarHit(e,sx);}break;
      case 'obst':{
        if(!e.said&&sx<PX+(e.k==='moto'?220:120)&&['goat','sheep','moto','chicken'].includes(e.k)){e.said=1;e.say=e.giant?'BEEEEEE!':e.k==='moto'?'POUET!':e.k==='chicken'?'COT!':'BEEE!';sfx(e.k==='moto'?'honk':'goat');setTimeout(()=>e.say=0,900);}
        const x0=sx,x1=x0+e.w,y0=e.y-e.h;
        if(PX+5>x0+2&&PX-5<x1-2&&p.y>y0+2&&top<e.y){
          if((p.vy>0&&prevY<=y0+6)||e.soft){const big=!!e.big||e.soft;p.y=y0;p.vy=e.giant?-560:big?-440:-300;p.jumps=1;G.bounces++;if(MOB[e.k].k==='wk')G.animalBounces++;
            addScore(e.giant?500:big?60:25,x0+e.w/2,y0-8,e.giant?'MEGA BOING':big?'BOING':'REBOND');sfx(MOB[e.k].k==='wk'?'goat':'jump2');puff(PX,y0,6);if(e.giant)e.dead=true,burst(x0+e.w/2,y0+10,'#fcfcfc',30);}
          else if(smash&&!e.giant){e.dead=true;addScore(100,x0,y0,'BAM');burst(x0+e.w/2,y0+e.h/2,'#c9955a');}
          else if(!e.hit){e.hit=1;hurt();}
        }
        if(!e.passed&&x1<PX-6){e.passed=1;if(!e.hit&&!demo)G.score+=10*G.mult;}
        break;}
      case 'bird':{e.phase+=dt;e.y=GY-25+Math.sin(e.phase*3)*2;const x0=sx+1,x1=sx+e.w-1,hh=Math.min(6,e.h/2);
        if(PX+5>x0&&PX-5<x1&&p.y>e.y-hh&&top<e.y+hh){if(p.vy>0&&prevY<=e.y-2){e.dead=true;p.vy=-360;G.bounces++;addScore(40,sx,e.y-8,'POUF');burst(sx,e.y,'#3d3d5c');}else if(smash){e.dead=true;burst(sx,e.y,'#3d3d5c');}else if(!e.hit){e.hit=1;hurt();}}break;}
      case 'fruit':e.vy+=520*dt;e.y+=e.vy*dt;if(e.y>GY-8){e.y=GY-8;e.vy=-Math.abs(e.vy)*.55;}if(Math.abs(sx-PX)<14&&Math.abs(e.y-(p.y-14))<20){e.dead=true;addScore(50,sx,e.y-8,'MIAM');sfx('blockcoin');burst(sx,e.y,'#f8b800',8);}break;
      case 'portal':if(!e.done&&sx<PX){e.done=1;takePortal(p.y<GY-38?e.opts[0]:e.opts[1]);}break;
    }
  }
  if(G.ents.length>50||Math.random()<.05){G.ents=G.ents.filter(e=>!e.dead);G.plats=G.plats.filter(pl=>pl.x+pl.w>G.dist-40);G.pits=G.pits.filter(pt=>pt.x+pt.w>G.dist-40);if(G.plan.length>4&&G.pi>2){const k=G.pi-2;G.plan.splice(0,k);G.pi-=k;}}
  while(G.next<G.dist+W+120)spawnChunk();
  if(G.parts.length>1200)G.parts.splice(0,G.parts.length-1200);for(const q of G.parts){q.life-=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.g)q.vy+=500*dt;}G.parts=G.parts.filter(q=>q.life>0&&q.y<HH+10);
  for(const tx of G.texts){tx.t-=dt;tx.y-=(G.evBan||G.card?6:22)*dt;}G.texts=G.texts.filter(tx=>tx.t>0);
  if(G.shake>0)G.shake-=dt;
}
function addScore(n,x,y,label){const m=G.mult*(G.pw.x2>0?2:1);G.score+=n*m;if(label)floatText(x,y,label+' '+n*m);}
function getCoin(x,y){
  G.cauris++;G.combo++;G.maxCombo=Math.max(G.maxCombo,G.combo);
  if(G.cauris%100===0&&G.cauris%500){G.lives=Math.min(9,G.lives+1);setTimeout(()=>sfx('1up'),80);floatText(G.mode==='adv'?G.p.x-G.dist:PX,G.p.y-58,'1UP !','#58f898');}
  if(G.cauris%500===0)cauriMilestone(G.cauris);
  const nm=1+Math.min(4,Math.floor(G.combo/10));if(nm>G.mult){G.mult=nm;floatText(PX+10,G.p.y-48,'POINTS x'+nm+' !','#f8b800');sfx('power');}
  if(G.combo===30){floatText(PX+10,G.p.y-60,'EN FEU !','#58f898');auMood('sped');}
  addScore(G.ev&&(G.ev.k==='storm'||G.ev.k==='night')?20:10);sfx('coin');for(let i=0;i<4;i++)G.parts.push({x,y,vx:rnd(-60,60),vy:rnd(-80,10),life:.35,col:'#fce0a8',s:2});
}
// paliers de cauris : une récompense de plus en plus belle tous les 100
const CMILE=[['COLLIER DE CAURIS : BOUCLIER + AIMANT',g=>{g.pw.shield=1;g.pw.magnet=Math.max(g.pw.magnet||0,20);}],['TRÉSOR DU GRIOT : SCORE x2 + 5000 PTS',g=>{g.pw.x2=Math.max(g.pw.x2||0,20);g.score+=5000;}],
  ['TRANSE DU DJEMBÉ : INVINCIBLE !',g=>{g.pw.fever=Math.max(g.pw.fever||0,10);auMood('sped');}],['ROI DES CAURIS : AILES + 10000 PTS',g=>{g.pw.wings=Math.max(g.pw.wings||0,15);g.score+=10000;SAVE.cauri500=1;persist();}]];
// tous les 500 cauris (500, 1000, 1500…) : un gros bonus (+1 vie aussi)
function cauriMilestone(n){if(n%500||(G.cmile||0)>=n)return;G.cmile=n;const m=CMILE[(n/500-1)%CMILE.length];m[1](G);G.lives=Math.min(9,G.lives+1);G.evBan={t:0,txt:n+' CAURIS ! '+m[0]};
  setTimeout(()=>sfx('fanfare'),200);setTimeout(()=>sfx('1up'),500);G.shake=.15;const x=G.mode==='adv'?G.p.x-G.dist:PX;for(let i=0;i<24;i++)G.parts.push({x,y:G.p.y-20,vx:rnd(-140,140),vy:rnd(-180,20),life:.8,col:pick(['#fce0a8','#f8b800','#fcfcfc']),s:2,g:1});}
function p0dbl(){return G&&G.p&&!G.p.ground&&(G.p.jumps||0)>=2;}
function getItem(e,x){const co=BY[e.cc],st=stOf(e.cc),isNew=!st.items[e.idx];st.items[e.idx]=1;persist();if(isNew)G.itemsGot++;G.score+=(isNew?800:300)*(G.pw.x2>0?2:1);sfx('item');say(pick(YAY));const it=co.items[e.idx];floatText(x,e.y-14,(isNew?'NOUVEAU : ':'')+it[1],'#f8b800');burst(x,e.y,'#f8b800',24);}
function getPow(k,x,y){sfx('power');if(k==='baobab'||k==='pili'||k==='calebasse'){const b0=G.evBan;if(META_READY)firstHint(k);formUp(k,x,y,G.evBan&&G.evBan!==b0);return;}floatText(x,y-12,POW[k][1],'#58f898');if(META_READY)firstHint(k);if(k==='heart')G.lives=Math.min(9,G.lives+1);else if(k==='shield')G.pw.shield=1;else if(k==='afrika')startAfrika();else G.pw[k]={magnet:9,x2:10,slow:6,fever:6,wings:10,giant:8,speed:10}[k];if(k==='fever'||k==='slow')auMood(speedMood());burst(x,y,'#58f898',14);}
function hurt(){
  const p=G.p;if(G.mode==='demo'||G.dying||p.inv>0||G.pw.fever>0||G.ride||G.ended||G.ready>0)return;
  if(G.pw.shield){G.pw.shield=0;p.inv=1;floatText(PX,p.y-40,'BOUCLIER','#58f898');sfx('power');return;}
  if(G.rb&&G.rb.st!=='dying'&&G.rb.st!=='flee')bossSay(G.rb,SACRED.has(G.rb.key)?['ENCORE !','RELÈVE-TOI !']:LAUGH,1);
  if(!takeHit()){G.combo=0;G.mult=1;say(pick(HURT));}
}
// 1re partie : pas de page de tuto, juste un rappel dans le jeu pendant quelques secondes
function drawHint(){if(Math.floor(G.hint*3)%3===0&&G.hint<5.2)return;R(TC,NW/2-96,66,192,24,'rgba(0,0,0,.6)');txt('TAPE OU ESPACE : SAUTER',NW/2,69,'#fcfcfc','center',6,false);txt('2 FOIS : DOUBLE SAUT · BAS : GLISSER',NW/2,80,'#f8d878','center',6,false);}
function say(txt){G.p.say=tr(txt);G.p.sayT=2;}
// textes flottants : jamais les uns sur les autres (on empile vers le haut), jamais sur la bulle du héros, 5 au maximum
function floatText(x,y,txt,col='#fcfcfc'){const s=asc(tr(txt)),half=s.length*4/RS+4;
  if(G.p&&Math.abs(x-PX)<50)y=Math.min(y,G.p.y-(G.p.sayT>0?82:66)); // au-dessus de la tête (et de la bulle)
  for(let k=0;k<8;k++){const hit=G.texts.find(t=>Math.abs(t.y-y)<17&&Math.abs(t.x-x)<half+t.txt.length*4/RS+4);if(!hit)break;y=hit.y-18;}
  // jamais sous le bandeau ni la carte culture : si on dépasse, on empile vers le bas à partir de leur bord
  const ymin=Math.max(52,((G.card?cardY()+28:G.evBan?banY()+18:0))/RS+6);
  if(y<ymin){y=ymin;for(let k=0;k<8;k++){const hit=G.texts.find(t=>Math.abs(t.y-y)<17&&Math.abs(t.x-x)<half+t.txt.length*4/RS+4);if(!hit)break;y=hit.y+18;}}
  if(G.p&&Math.abs(x-PX)<50&&y>G.p.y-62)return; // plus de place au-dessus du héros : on n'empile pas sur lui
  G.texts.push({x,y,txt:s,col,t:1.1});if(G.texts.length>4)G.texts.shift();}
function puff(x,y,n){for(let i=0;i<n;i++)G.parts.push({x:x+rnd(-4,4),y,vx:rnd(-40,10),vy:rnd(-30,-5),life:rnd(.25,.5),col:'#fcfcfc',s:rnd(2,3)});}
function burst(x,y,col,n=16){for(let i=0;i<n;i++){const a=Math.random()*7,s=rnd(40,150);G.parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:rnd(.4,.8),col,s:rnd(2,3)});}}
function flushTime(){if(G&&G.mode!=='demo'&&G.timeAcc>0){stOf(G.co.c).t+=G.timeAcc;G.timeAcc=0;}}
function endRun(){if(G.ended)return;G.ended=true;G.dying=null;setTimeout(adAfterRun,0);flushTime();SAVE.cauris+=G.cauris;SAVE.runs++;if(META_READY)metaEndRun();let rec=false;if(G.score>SAVE.best){SAVE.best=G.score;rec=true;}persist();sfx('lose');auMood('slowed');setTimeout(()=>showResult({rec}),900);}

// ---------- rendu ----------
function txt(s,x,y,col='#fcfcfc',al='left',sz=8,sh=true){const c=TC;c.font=sz+'px '+FONT;c.textAlign=al;c.textBaseline='top';s=asc(tr(s));if(sh){c.fillStyle='#000';c.fillText(s,x+(c===ctx?1:.67),y+(c===ctx?1:.67));}c.fillStyle=col;c.fillText(s,x,y);c.textBaseline='alphabetic';}
function wrap(s,n){const w=asc(s).split(' '),out=[];let l='';for(const x of w){if((l+' '+x).trim().length>n){out.push(l.trim());l=x;}else l+=' '+x;}if(l.trim())out.push(l.trim());return out;}
function drawBG(sc,labels){
  // nuit façon Mario 3-1 : ciel noir étoilé, mais le décor garde ses couleurs de jour (juste un peu bleutées par la lune)
  const sky0=sc.sky;if(sc.n){const ds=sc.daySky||(BY[sc.c]&&BY[sc.c].sky)||['#3f9fd8','#f9d9a8'];drawSky(ctx,sc,G.t);sc={...sc,n:0,s:0,sky:[mix(ds[0],'#4058b0',.22),mix(ds[1],'#8090d0',.22)],nightLit:1};}
  const pal=paletteOf(sc),t=G.t;FADE=sc.sky[1];
  if(!sc.nightLit)drawSky(ctx,sc,t);if(sc.c==='sol')drawSolSky(ctx,G.dist,t);drawFarScene(ctx,sc,G.dist,t);if(sc.sty)drawStyleDecor(ctx,sc,G.dist,t);
  drawMonuments(ctx,sc,G.dist,t,labels);drawAnimals(ctx,sc,G.dist,t);drawFlora(ctx,sc,G.dist,pal);if(sc.sty)drawStyleProps(ctx,sc,G.dist,t);
  if(sc.f||(G.ev&&(G.ev.k==='fest'||G.ev.k==='masks'||G.ev.k==='culture'))||G.partyT>0)drawCrowd(ctx,G.dist,t,sc.co||G.co);drawBunting(ctx,sc,G.dist,t);
  drawGround(ctx,sc,G.dist,G.pits);
}
function render(){
  if(!G)return;
  ctx.setTransform(1,0,0,1,0,0);ctx.imageSmoothingEnabled=false;
  const t=G.t;let sc=G.sc;if(G.ev&&G.ev.k==='night'&&!sc.n){if(G.nightSrc!==sc){G.nightSrc=sc;G.nightSc=todScene(sc,'night');}sc=G.nightSc;}
  ctx.setTransform(RS,0,0,RS,0,0);ctx.save();if(G.shake>0)ctx.translate(Math.round(rnd(-3,3)*G.shake*3),Math.round(rnd(-2,2)*G.shake*3));
  const labels=[];
  if(G.fade>0&&G.prevSc){drawBG(G.prevSc,[]);ctx.globalAlpha=clamp(1-G.fade/.55,0,1);drawBG(sc,labels);ctx.globalAlpha=1;}else drawBG(sc,labels);
  if(G.ev&&G.ev.k==='storm'){ctx.fillStyle='rgba(216,160,96,.42)';ctx.fillRect(0,0,W,HH);}
  drawAmb(t);drawFire(t);
  if(G.rainbow>0){ctx.globalAlpha=Math.min(1,G.rainbow)*.55;['#e40058','#f83800','#f8b800','#00a800','#0078f8','#6844fc'].forEach((col,i)=>{ctx.strokeStyle=col;ctx.lineWidth=4;ctx.beginPath();ctx.arc(W*.6,GY+30,170-i*4,Math.PI,0);ctx.stroke();});ctx.globalAlpha=1;}
  {const nx=G.plan[G.pi+1];if(nx&&!nx.stay){const x=nx.start-G.dist;if(x>-90&&x<W+90){drawPortalGate(ctx,x,GY,nx.co,t,1);if(!nx.hum&&x<W){nx.hum=1;if(G.mode!=='demo')sfx('portal');}}}}
  for(const pl of G.plats){const x=pl.x-G.dist;if(x>W||x+pl.w<0)continue;R(ctx,x,pl.y,pl.w,6,'#8b5a2b');R(ctx,x,pl.y,pl.w,2,'#c48a4a');patFill(ctx,'kente',['#f8b800','#e40058','#00a800'],x+4,pl.y+6,pl.w-8,3);R(ctx,x+6,pl.y+6,3,GY-pl.y-6,'#5c3418');R(ctx,x+pl.w-9,pl.y+6,3,GY-pl.y-6,'#5c3418');}
  for(const e of G.ents){if(e.dead)continue;const x=e.x-G.dist;if(x<-80||x>W+80)continue;
    if(e.type==='fab'){const by=e.y+Math.round(Math.sin(t*2.5)*4);C(ctx,x,by,20+Math.sin(t*6)*2,'rgba(252,224,168,.4)');ctx.drawImage(fabricIcon(e.cc),Math.round(x-13),Math.round(by-10),27,21);
      for(let i=0;i<3;i++){const a=t*3+i*2.1;R(ctx,Math.round(x+Math.cos(a)*18),Math.round(by+Math.sin(a)*12),2,2,'#fff');}}
    if(e.type==='item'){const by=e.y+Math.round(Math.sin(t*3)*3);C(ctx,x,by,15,'rgba(248,216,120,.45)');emoji(ctx,BY[e.cc].items[e.idx][0],x,by,22);if(Math.floor(t*4)%2)R(ctx,x+12,by-14,3,3,'#fff');}
    else if(e.type==='jar')drawJar(e,x,t);
    else if(e.type==='pow'){const by=e.y+Math.round(Math.sin(t*4)*2);powIcon(ctx,e.k,x,by,t);}
    else if(e.type==='fruit')emoji(ctx,e.e,x,e.y,13);
    else if(e.type==='sign'){R(ctx,x,GY-40,3,40,'#5c3418');R(ctx,x-34,GY-64,70,28,'#c88848');R(ctx,x-34,GY-64,70,3,'#f0d0b0');}
    else if(e.type==='portal'){drawPortalGate(ctx,x,GY-62,e.opts[0],t,.62);drawPortalGate(ctx,x,GY,e.opts[1],t,.62);}
  }
  ctx.restore();ctx.setTransform(1,0,0,1,0,0);
  {const night=sc.n||(G.ev&&G.ev.k==='night');if(sc.s&&!night)drawDusk();if(night){drawNight(sc,G.dist,t,[[PX*RS,(G.p.y-16)*RS,G.pw.giant>0?84:62]]);drawFireflies(t);}}
  // passe native : cauris, mobs, taxi, héros
  for(const e of G.ents){if(e.dead)continue;const x=(e.x-G.dist)*RS;if(x<-80||x>NW+80)continue;
    if(e.type==='coin')drawCauriPx(ctx,x,e.y*RS,t,e.x);
    else if(e.type==='obst'){const m=MOB[e.k],fr=m.k==='wk'?(e.k==='croc'?Math.floor(t*2.5):Math.floor(t*8)):0,mc=mobCanvas(e.k,fr),s=e.scale||1;if(e.y>=GY-2){ctx.fillStyle='rgba(0,0,0,.5)';const sw=Math.round((mc.width*s+(e.n-1)*(mc.width-2))*.9);ctx.fillRect(Math.round(x)+1,Math.round(GY*RS),sw,2);ctx.fillRect(Math.round(x)+3,Math.round(GY*RS)+2,sw-4,1);}for(let i=0;i<e.n;i++)ctx.drawImage(mc,Math.round(x+i*(mc.width-2))-1,Math.round(e.y*RS)-Math.round(mc.height*s)+1,Math.round(mc.width*s),Math.round(mc.height*s));}
    else if(e.type==='bird'){const mc=mobCanvas(e.k,Math.floor(t*6+e.phase));ctx.drawImage(mc,Math.round(x)-1,Math.round(e.y*RS-mc.height/2));}
  }
  rbRender(t);
  const p=G.p,stt=p.slide>0?'slide':!p.ground?'jump':'run';
  if(G.ride||G.rideOut)rideDraw(t);
  // le héros est dessiné APRÈS la conversion NES de l'image : il garde ses vraies couleurs (style SNES)
  const heroDraw=()=>{
  if(!warpHideHero()&&!(p.inv>0&&G.mode!=='demo'&&Math.floor(p.inv*12)%2)){
    const outfit=p.spin>0&&Math.floor(p.spin*14)%2?BASE_OUTFIT:heroOut();
    // animation : impulsion, saut, chute, salto au double saut, glissade, coup reçu, bras levés pendant les fêtes
    const sJ=G.t-(p.jT??-9),sDJ=G.t-(p.djT??-9),sL=G.t-(p.landT??-9),cheer=G.cheerT>0||(G.ev&&['fest','culture','masks'].includes(G.ev.k));
    let fr=G.ride&&p.ground?(Math.floor(G.t*2)%2?'stand+up':'stand'):(p.inv>1.35&&G.mode!=='demo')?'hurt':stt==='slide'?'slide':stt==='jump'?(p.jumps>=2&&sDJ<.42?'tuck':p.vy<0?'jump':'fall'):'r'+(Math.floor(p.ph/1.3)%4);
    if(cheer&&fr[0]==='r')fr+='+up';
    if(G.pw.afrika>0)drawAfrikaFX(PX*RS,(p.y-14)*RS,t);else if(G.pw.fever>0){ctx.fillStyle='rgba(248,120,88,.45)';ctx.beginPath();ctx.arc(PX*RS,(p.y-14)*RS,14,0,7);ctx.fill();}
    const sp=heroSprite(SAVE.look,outfit,fr);
    const hx=Math.round(PX*RS),hy=Math.round(p.y*RS);
    if(stt==='slide'){ctx.save();ctx.translate(hx,hy+1);ctx.rotate(-Math.PI/2);ctx.drawImage(sp,-2,-13);ctx.restore();if(Math.floor(G.t*20)%2)G.parts.push({x:PX-10,y:p.y-2,vx:-60,vy:-rnd(10,40),life:.3,col:'#e0c8a0',s:2});}
    else{const g=(G.pw.giant>0?1.5:1)*formScale();let sx=g,sy=g,rot=0;
      if(fr==='tuck'){rot=(sDJ/.42)*Math.PI*2;sx*=.92;sy*=.92;}
      else if(sL<.13&&p.ground){const k=1-sL/.13;sx*=1+.16*k;sy*=1-.16*k;}
      else if(!p.ground&&sJ<.14){const k=1-sJ/.14;sx*=1-.1*k;sy*=1+.12*k;}
      ctx.save();ctx.translate(hx,hy);if(rot){ctx.translate(0,-22*g);ctx.rotate(rot);ctx.translate(0,22*g);}ctx.scale(sx,sy);ctx.drawImage(sp,-13,-39);ctx.restore();}
    if(G.pw.shield){ctx.strokeStyle='#58f898';ctx.lineWidth=1;ctx.beginPath();ctx.arc(Math.round(PX*RS),Math.round((p.y-16)*RS),15,0,7);ctx.stroke();}
  }
  };
  for(const q of G.parts){if(q.life>.05){ctx.fillStyle=q.col;ctx.fillRect(Math.round(q.x*RS),Math.round(q.y*RS),2,2);}}
  {const ek=G.ev&&G.ev.k;drawWeather(ek==='monsoon'?'rain':ek==='masks'||ek==='fest'?'confetti':ek?null:segAt(G.dist+PX).wx,t);}
  // balayage du drapeau au changement de pays
  if(G.wipe>0){const u=1-G.wipe/.5,bx=-120+u*(NW+240);ctx.save();ctx.beginPath();ctx.moveTo(bx,0);ctx.lineTo(bx+70,0);ctx.lineTo(bx+30,NH);ctx.lineTo(bx-40,NH);ctx.closePath();ctx.clip();drawFlag(ctx,G.co.c,bx-50,0,130,NH);ctx.restore();}
  // textes
  labels.sort((a,b)=>Math.abs(a[0]-W/2)-Math.abs(b[0]-W/2));
  if(!G.pop)for(const [x,s] of labels.slice(0,1)){const n=asc(s),w=n.length*8+8,lx=Math.round(clamp(x*RS-w/2,2,NW-w-2));R(ctx,lx,165,w,12,'#000');txt(n,lx+4,167,'#fcfcfc','left',8,false);}
  for(const e of G.ents){if(e.dead)continue;const x=(e.x-G.dist)*RS;if(x<-60||x>NW+60)continue;
    if(e.type==='obst'&&e.say)txt(e.say,x+6,(GY-e.h-14)*RS,'#fcfcfc','center');
    if(e.type==='portal'){portalLabel(x,(GY-62-70)*RS,e.opts[0],t);portalLabel(x,(GY-70)*RS,e.opts[1],t);}
    if(e.type==='sign'){txt('HAUT',x+1,(GY-61)*RS,'#fcfcfc','center');txt('OU BAS',x+1,(GY-50)*RS,'#f8b800','center',8,false);}}
  for(const e of G.ents){if(e.dead||e.type!=='obst'||(e.vx||0)>-50)continue;const x=(e.x-G.dist)*RS;if(x>NW&&x<NW+170&&Math.floor(G.t*8)%2)txt('!',NW-10,Math.round((GY-14)*RS),'#e40058','center');}
  if(G.p.sayT>0&&G.p.say&&!(G.p.inv>0&&G.mode!=='demo')&&!G.pop){const s=asc(G.p.say),w=Math.min(s.length,22)*8+8,bx=Math.round(clamp(PX*RS+8,2,NW-w-2)),by=Math.round((G.p.y-58)*RS);R(ctx,bx,by,w,13,'#fcfcfc');R(ctx,bx+4,by+13,4,3,'#fcfcfc');txt(s.slice(0,22),bx+4,by+3,'#000','left',8,false);}
  {const nx=G.plan[G.pi+1];if(nx&&!nx.stay){const x=(nx.start-G.dist)*RS;if(x>-60&&x<NW+60){portalLabel(x,(GY-104)*RS,nx.co,t);if(G.mode!=='demo'&&x>PX*RS-4&&Math.floor(t*4)%2)txt(p0dbl()?'DOUBLE SAUT = ON RESTE ICI':'SAUTE DEDANS POUR Y ALLER !',Math.round(x),Math.round((GY-104)*RS)-12,'#58f898','center');}}}
  drawWarp();
  quantize();
  ctx.setTransform(1,0,0,1,0,0);drawFabCape();heroDraw();
  // HUD redessiné ~30 fois/s (largement assez pour du texte) : économise du temps CPU sur les petits téléphones
  const hn=performance.now();if(hudKey!==G.mode+G.ended||hn-hudT>=30){hudKey=G.mode+G.ended;hudT=hn;
    hudBegin();if(G.mode!=='demo'){for(const tx of G.texts)txt(tx.txt,Math.round(tx.x*RS),Math.round(tx.y*RS),tx.col,'center');drawTopHUD();drawPop();drawEvBan();drawCard();drawBossSay();if(G.hint>0)drawHint();drawBlack();if(G.ready>0)txt(G.ready>1.1?'PRET ?':'PARTEZ !',NW/2,84,'#f8b800','center',16);}hudEnd();}
}
const HEART=['.XX.XX.','XXXXXXX','XXXXXXX','.XXXXX.','..XXX..','...X...'];
function pxCauri(x,y){TC.drawImage(cauriCanvas(),x-1,y-1);}
function drawTopHUD(){
  const adv=G.mode==='adv';
  drawLivesHUD(6,3);
  const cn=asc(G.co.n.toUpperCase()),cw=Math.min(cn.length*8,190);R(TC,NW-cw-24,1,cw+23,12,'rgba(0,0,0,.55)');drawFlag(TC,G.co.c,NW-cw-21,3,12,8);txt(cn.slice(0,24),NW-4,3,'#f8b800','right');
  txt(String(G.score).padStart(6,'0'),6,15);
  pxCauri(62,14);const cs=String(G.cauris).padStart(3,'0');txt('x'+cs,76,15);const ix=Math.max(112,84+cs.length*8+6);
  const st=stOf(G.co.c);G.co.items.forEach((it,i)=>{const ic=pixIcon(it[0],10);if(!st.items[i])TC.globalAlpha=.3;TC.drawImage(ic,ix+i*14,14);TC.globalAlpha=1;});
  if(adv)txt('LIEU '+(G.sec+1)+'/8',NW-4,15,'#fcfcfc','right');
  else txt(String(G.cset.size).padStart(2,'0')+'/'+N,NW-4,15,'#fcfcfc','right');
  let x=6;for(const k of [...PWK,'shield'])if(G.pw[k]>0){TC.drawImage(pixIcon(POW[k][0],8),x,26);x+=12;}
  // série de cauris sans être touché : le multiplicateur de points (x2 à x5) est ce qui compte pour le joueur
  if(G.combo>=5&&G.mode!=='demo')txt((G.mult>1?'POINTS x'+G.mult+' · ':'')+G.combo+' DE SUITE',x+2,27,G.mult>=5?'#58f898':'#f8b800','left');
  if(G.ev&&G.ev.k!=='portal'){const w=Math.round(60*(1-G.ev.t/G.ev.dur));R(TC,NW-64,27,60,3,'#383838');R(TC,NW-64,27,w,3,'#e40058');}
}
function drawPop(){const s=G.pop;if(!s)return;const k=Math.min(1,s.t*6),y=Math.round(34-(1-k)*20),nm=asc(s.co.n.toUpperCase()),pl=asc(s.place.toUpperCase()).slice(0,22),w=Math.max(nm.length*16,pl.length*8)+50,x=Math.round(NW/2-w/2);
  R(TC,x,y,w,34,'#000');R(TC,x,y,w,2,'#f8b800');R(TC,x,y+32,w,2,'#f8b800');drawFlag(TC,s.co.c,x+6,y+7,30,20);TC.strokeStyle='#fcfcfc';TC.strokeRect(x+5.5,y+6.5,31,21);
  txt(nm,x+44,y+5,'#fcfcfc','left',16,false);txt(pl,x+44,y+23,'#f8b800','left',8,false);}
// carte culture : nom + explication sur 2 lignes, 6 secondes, en bas de l'écran (calque HUD net)
function cardShow(k){const c=CULTURE[k]?cultureOf(k):cardOf(k);if(!c||!G)return;G.card={t0:G.t,n:c.n,d:c.d};}
function drawCard(){const c=G.card;if(!c)return;const dt=G.t-c.t0;if(dt>6.5||dt<0){G.card=null;return;}
  // en haut, dans le ciel : jamais devant le héros ni le sol
  // carte compacte (petite police, nette grâce au calque HUD) : environ 25 px de haut
  const k=Math.min(1,dt*5,(6.5-dt)*4),lines=wrap(asc(c.d),46).slice(0,2),w=Math.min(NW-60,Math.max(asc(c.n).length*6,...lines.map(l=>l.length*5))+16),h=12+lines.length*7,x=Math.round(NW/2-w/2),y=Math.round(cardY()-(1-k)*8);
  const ox=c.img?28:0,W2=w+ox;TC.globalAlpha=k*.92;R(TC,x-ox/2,y,W2,Math.max(h,c.img?22:0),'rgba(0,0,0,.66)');R(TC,x-ox/2,y,2,Math.max(h,c.img?22:0),'#f8b800');if(c.img)TC.drawImage(c.img,0,0,36,24,x-ox/2+4,y+3,24,16);
  txt('★ '+asc(c.n),x+6+ox/2,y+3,'#f8b800','left',6,false);lines.forEach((l,i)=>txt(l,x+6+ox/2,y+11+i*7,'#fcfcfc','left',5,false));TC.globalAlpha=1;}
// zone des messages : sous le HUD, dans le ciel ; bandeau d'abord, carte culture juste dessous (jamais sur le sol ni le héros)
function banY(){return G.pop?72:G.rb?53:40;}
function cardY(){return banY()+(G.evBan?18:0);}
function drawEvBan(){const b=G.evBan;if(!b)return;if(b.t<.5&&Math.floor(b.t*10)%2)return;const s0=asc(tr(b.txt)),big=s0.length<=36,s=s0.slice(0,50),fs=big?8:6,w=s.length*fs+12,x=Math.round(NW/2-w/2),y=banY(),h=big?14:11;R(TC,x,y,w,h,'#e40058');R(TC,x,y+h,w,2,'#000');txt(s,NW/2,y+(big?3:3),'#fcfcfc','center',fs,false);} // texte long : police plus petite au lieu d'être coupé
let HEARTURL=null;
function hud(){
  if(!G||G.mode==='demo'){setT('hName','AFRIKA ODYSSEY');setT('hGenre','55 PAYS · 20 PAYS BONUS · 600+ LIEUX');setH('hMis','&nbsp;');setH('hLives','');setT('hTrip',' ');hFlag(G?G.co.c:null);return;}
  const co=G.co;hFlag(co.c);setT('hName',co.n.toUpperCase()+' · '+G.sc.p.toUpperCase());setT('hGenre',co.gn+' · '+co.ins);
  if(G.mode==='adv'){const st=stOf(co.c);setH('hMis',`<div>▸ ${tr('MODE AVENTURE · LIEU')} <b>${G.sec+1}/8</b></div><div>▸ ${tr('SOUVENIRS DU PAYS')} <b>${st.items.filter(Boolean).length}/3</b></div><div>▸ ${tr('DJEMBÉS')} <b>${G.A.drums.filter(d=>!d.spring&&d.hit).length}/${G.A.drums.filter(d=>!d.spring).length||0}</b> · ${tr('PAYS VISITÉS')} <b>${G.cset.size}</b></div>`);}else
  setH('hMis',G.mis.map(m=>`<div>▸ ${tr(m[1]).toUpperCase()} <b>${Math.min(m[3](),m[2])}/${m[2]}</b></div>`).join(''));
  if(!HEARTURL){const c=document.createElement('canvas');c.width=7;c.height=6;const x=c.getContext('2d');x.fillStyle='#e40058';HEART.forEach((r,j)=>[...r].forEach((k,i)=>{if(k==='X')x.fillRect(i,j,1,1);}));HEARTURL=c.toDataURL();}
  setT('hLives','\u00d7 '+String(Math.max(0,G.lives)).padStart(2,'0'));
  setT('hTrip',fmtT(G.t)+' · RECORD '+SAVE.best);
}
const _t={};function setT(id,v){if(_t[id]!==v){_t[id]=v;$(id).textContent=tr(v);}}function setH(id,v){if(_t[id]!==v){_t[id]=v;$(id).innerHTML=v;trDom($(id));}}
let _hf=null;function hFlag(c){if(_hf===c)return;_hf=c;const x=$('hFlag').getContext('2d');x.clearRect(0,0,30,20);if(c)drawFlag(x,c,0,0,30,20);}
const fmtT=s=>{s=Math.floor(s);const h=Math.floor(s/3600),m=Math.floor(s%3600/60),ss=s%60;return h?h+'H'+String(m).padStart(2,'0'):m+':'+String(ss).padStart(2,'0');};

// ---------- taille de l'écran ----------
function fit(){const b=$('screenBox').getBoundingClientRect();let s=Math.min(b.width/NW,b.height/NH);if(s>=2&&!matchMedia('(pointer:coarse)').matches)s=Math.floor(s*2)/2;for(const c of [cv,hcv]){c.style.width=Math.floor(NW*s)+'px';c.style.height=Math.floor(NH*s)+'px';}}
new ResizeObserver(fit).observe(document.getElementById('screenBox'));
// ---------- boucle ----------
let last=performance.now();
function loop(now){try{telFrame(now);const dt=Math.min(.033,(now-last)/1000);last=now;if(G&&(SCREEN==='play'?!paused:G.mode==='demo'))(G.mode==='adv'?updateAdv:update)(dt);if(META_READY)metaTick();if(G&&G.mode==='adv'){ctx.setTransform(1,0,0,1,0,0);ctx.imageSmoothingEnabled=false;renderAdv();}else if(G)render();else{hudBegin();hudEnd();}document.body.classList.toggle('adv',!!(G&&G.mode==='adv'&&SCREEN==='play'));document.body.classList.toggle('playing',SCREEN==='play'||SCREEN==='pause');document.body.classList.toggle('gal',SCREEN==='gallery');hud();if(SCREEN==='custom')drawCustom(now/1000);}catch(e){if((TEL.loopErr=(TEL.loopErr||0)+1)<6)telErr(e,'loop');}requestAnimationFrame(loop);}
// ---------- entrées ----------
const isPlay=()=>SCREEN==='play'&&!paused&&G&&!G.ended;
const HOLD={ArrowLeft:'left',a:'left',A:'left',q:'left',Q:'left',ArrowRight:'right',d:'right',D:'right',Shift:'run',x:'run',X:'run'};
const JK=[' ','ArrowUp','w','z','W','Z','Enter'];
addEventListener('keyup',e=>{const h=HOLD[e.key];if(h)INPUT[h]=false;if(JK.includes(e.key))INPUT.jumpHeld=false;});
addEventListener('blur',()=>{INPUT.left=INPUT.right=INPUT.run=INPUT.jumpHeld=false;});
addEventListener('keydown',e=>{const k=e.key;if(isPlay()&&HOLD[k]){INPUT[HOLD[k]]=true;e.preventDefault();}if(isPlay()&&JK.includes(k)){if(e.repeat){e.preventDefault();return;}INPUT.jumpHeld=true;}
  if(isPlay()){if(k===' '||k==='ArrowUp'||k==='w'||k==='z'||k==='W'||k==='Z'||k==='Enter'){INPUT.jump=true;e.preventDefault();}else if(k==='ArrowDown'||k==='s'||k==='S'){INPUT.down=true;e.preventDefault();}}
  if((k==='p'||k==='P'||k==='Escape')&&SCREEN==='play'&&G&&!G.ended){togglePause();e.preventDefault();}
  if(k==='m'||k==='M')toggleMute();});
const press=(id,fn,up)=>{const b=$(id);b.addEventListener('pointerdown',e=>{e.preventDefault();auResume();b.classList.add('on');fn();});['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,()=>{b.classList.remove('on');if(up)up();}));};
press('bA',()=>{if(isPlay()){INPUT.jump=true;INPUT.jumpHeld=true;}},()=>INPUT.jumpHeld=false);press('bB',()=>{if(isPlay()){if(G.mode==='adv')INPUT.run=true;else INPUT.down=true;}},()=>INPUT.run=false);
press('bL',()=>{INPUT.left=true;},()=>INPUT.left=false);press('bR',()=>{INPUT.right=true;},()=>INPUT.right=false);
for(const id of ['bStart','bStart2'])press(id,()=>{if(SCREEN==='play'&&G&&!G.ended)togglePause();else if(SCREEN==='pause')togglePause();});for(const id of ['bSel','bSel2'])press(id,()=>toggleMute());
press('bDn',()=>{if(isPlay())INPUT.down=true;});
cv.addEventListener('pointerdown',e=>{auResume();if(isPlay()){INPUT.jump=true;INPUT.jumpHeld=true;e.preventDefault();}});cv.addEventListener('pointerup',()=>INPUT.jumpHeld=false);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&SCREEN==='play'&&!paused&&G&&!G.ended)togglePause();});

// ---------- écrans ----------
function show(id){const was=SCREEN;if(id!=='tuto')TUTO_THEN=null;else if(!TUTO_ON)renderTuto(TUTO_TAB);TUTO_ON=false;SCREEN=id;document.querySelectorAll('.screen').forEach(s=>s.classList.toggle('on',s.id===id));
  if(id==='title')$('progTxt').textContent=COUNTRIES.filter(c=>stOf(c.c).v).length+'/'+N+' TAMPONS · RECORD '+SAVE.best;
  if(id==='gallery')galApply();else{document.body.classList.remove('gallock');if(was==='gallery'&&id!=='play')goDemo();}if(id==='map')buildMap();if(id==='stats')buildStats();if(id==='custom')buildCustom();if(META_READY)metaOnShow(id);trDom($(id));}
function goDemo(){newRun('demo');if(AU.ctx&&AU.ctx.state==='running')auPlay(G.co,true,G.plan[0].z,G.sc);}
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(!b)return;auResume();sfx('click');const g=b.dataset.go;
  if(g==='play'){startGame();return;}
  if(g==='adv'){if(FEATURES.adventure)startAdv();return;}
  if(!G||(G.mode!=='demo'&&(G.ended||g==='title')))goDemo();else if(g==='title'&&AU.ctx&&!AU.style)auPlay(G.co,true);
  show(g);});
function setPadMode(adv){$('bBl').textContent=tr(adv?'COURIR':'GLISSE');$('keysTxt').textContent=tr(adv?'← → MARCHER · MAJ COURIR · ESPACE SAUT · P PAUSE · M SON':'ESPACE/↑ SAUT · ↓ GLISSE · P PAUSE · M SON');}
let LASTMODE='run';
function startGame(o){const first=!SAVE.tutoRun;if(first){SAVE.tutoRun=1;persist();}LASTMODE='run';LASTOPT=o&&o.daily?o:null;setPadMode(false);auResume();newRun('run',o||{});auPlay(G.co,true,G.plan[0].z,G.sc);if(first)G.hint=6;blackScreen(true);paused=false;show('play');}
function togglePause(){paused=!paused;if(paused){show('pause');$('pauseMis').innerHTML=G.mis.map(m=>`▸ ${tr(m[1]).toUpperCase()} ${Math.min(m[3](),m[2])}/${m[2]}`).join('<br>');$('volM').value=AU.musicVol;$('volS').value=AU.sfxVol;if(AU.ctx)AU.ctx.suspend();}else{show('play');auResume();}}
$('resumeBtn').onclick=()=>togglePause();
$('quitBtn').onclick=()=>{paused=false;flushTime();persist();auResume();goDemo();show('title');};
$('volM').oninput=e=>{AU.musicVol=+e.target.value;SAVE.music=AU.musicVol;auSetVol();persist();};
$('volS').oninput=e=>{AU.sfxVol=+e.target.value;SAVE.sfx=AU.sfxVol;auSetVol();persist();};
function toggleMute(){AU.muted=!AU.muted;SAVE.muted=AU.muted;auSetVol();persist();$('bSel').textContent=tr(AU.muted?'SELECT · MUET':'SELECT · SON');$('bSel2').textContent=tr(AU.muted?'MUET':'SON');if(!AU.muted&&G&&G.mode==='demo'&&AU.ctx&&!AU.style)auPlay(G.co,true);}
$('bSel').textContent=tr(AU.muted?'SELECT · MUET':'SELECT · SON');
let REG='all';
const plCount=s=>{let n=0,v=(s.pl||0)>>>0;while(v){n+=v&1;v>>>=1;}return n;};
function buildMap(){
  const tabs=$('regTabs');tabs.innerHTML=[['all','TOUS ('+N+')'],...Object.entries(REGIONS).map(([k,v])=>[k,v.toUpperCase()+' ('+COUNTRIES.filter(c=>c.r===k).length+')'])].map(([k,v])=>`<button class="tab${REG===k?' on':''}" data-r="${k}">${v}</button>`).join('');
  tabs.onclick=e=>{const b=e.target.closest('[data-r]');if(b){REG=b.dataset.r;sfx('click');buildMap();}};
  const g=$('mapGrid');g.innerHTML='';const vis=COUNTRIES.filter(c=>stOf(c.c).v).length,its=COUNTRIES.reduce((a,c)=>a+stOf(c.c).items.filter(Boolean).length,0);
  $('mapSum').textContent=vis+'/'+N+' TAMPONS · '+its+'/'+(N*3)+' SOUVENIRS. Les pays arrivent au hasard pendant la course : reviens souvent pour tout collectionner.';
  for(const co of COUNTRIES.filter(c=>REG==='all'||c.r===REG)){const s=stOf(co.c),d=document.createElement('button');d.className='card';d.setAttribute('aria-label',co.n);
    d.appendChild(flagCanvas(co.c,60,40));const nm=document.createElement('div');nm.className='nm';nm.textContent=co.n;d.appendChild(nm);
    const sr=document.createElement('div');sr.innerHTML=co.items.map((it,i)=>`<span style="opacity:${s.items[i]?1:.2}">${iconHTML(it[0],12,16)}</span>`).join('');d.appendChild(sr);
    if(s.v){const sp=document.createElement('div');sp.className='stamp';sp.textContent=co.c.toUpperCase();d.appendChild(sp);}
    {const lk=META_READY&&landLock(co);if(lk){d.classList.add('locked');const t=document.createElement('div');t.className='lk';t.textContent=lk.kind==='cauris'?'🔒 '+fmtN(lk.cost)+' 🐚':'★ PREMIUM';d.appendChild(t);}}
    d.onclick=()=>{sfx('click');showDetail(co);};g.appendChild(d);}
  trDom($('map'));
}
function showDetail(co){
  const s=stOf(co.c),box=$('detailBox');
  box.innerHTML=`<button class="btn ghost close" id="dBack">✕</button><h2>${co.n.toUpperCase()}</h2>${co.terr?`<p class="small">${co.terr}</p>`:''}
  <div class="cardinfo"><div id="dFlag"></div><div class="info">
   <b>CAPITALE</b><span>${co.cap}</span><b>BONJOUR</b><span>« ${co.hi} »</span><b>MUSIQUE</b><span>${co.gn}</span><b>INSTRUMENTS</b><span>${co.ins}</span><b>TENUE</b><span>${co.on}</span>
   <b>SYMBOLE</b><span>${iconHTML(co.em[0],12,20)} ${co.em[1]}</span>${CULTURE[co.c]?`<b>CULTURE</b><span>${s.cult?esc(cultureOf(co.c).n)+' — '+esc(cultureOf(co.c).d):tr('??? À DÉCOUVRIR EN JOUANT DANS CE PAYS')}</span>`:''}<b>VISITES</b><span>${s.v} · ${fmtT(s.t)}</span></div></div>
  <div class="lbl">LES LIEUX (${plCount(s)}/${co.ch.length} VISITÉS)</div><div class="chaps">${co.ch.map((c,i)=>`<div><b style="color:var(--gold)">${s.pl&(1<<i)?c.p.toUpperCase():'??? LIEU À DÉCOUVRIR'}</b><br>${s.pl&(1<<i)?c.txt:'Cours encore : ce lieu peut apparaître à tout moment.'}</div>`).join('')}</div>
  <div class="lbl">SOUVENIRS</div><div class="items">${co.items.map((it,i)=>`<div class="item${s.items[i]?'':' no'}">${iconHTML(it[0])}<span>${it[1]}</span></div>`).join('')}</div>
  ${TISSU[co.c]?`<div class="lbl">TISSU LÉGENDAIRE</div><div class="fabrow"><canvas id="dFab" width="96" height="64"></canvas><div>${fabGot(co.c)?`<b style="color:var(--gold)">${esc(fabricOf(co.c).n)}</b><br>${esc(fabricOf(co.c).d)}`:tr('??? FLOTTE TRÈS HAUT DANS LE CIEL DE CE PAYS : DOUBLE SAUT !')}</div></div>`:''}
  ${SAVOIR[co.c]?`<div class="lbl">CARNET DU SAVOIR (${SAVOIR[co.c].filter((_,i)=>knowOf(co.c)&(1<<i)).length}/${SAVOIR[co.c].length})</div><div class="chaps">${SAVOIR[co.c].map((f,i)=>knowOf(co.c)&(1<<i)?`<div><b style="color:#58f898">${esc(f[1]).toUpperCase()}</b><br>${esc(LANG==='en'?f[3]:f[2])}</div>`:`<div><b>???</b><br>${tr('Réponds au griot pour débloquer cette fiche.')}</div>`).join('')}</div>`:''}
  <p class="small">LE SAVAIS-TU ? ${co.fact}</p>
  <div class="btns"><button class="btn ghost" id="dMap">RETOUR AU PASSEPORT</button></div>`;
  $('dFlag').appendChild(flagCanvas(co.c,180,120));{const fc=$('dFab');if(fc){const x=fc.getContext('2d');x.imageSmoothingEnabled=false;if(fabGot(co.c))x.drawImage(fabricCanvas(co.c),0,0,96,64);else{x.fillStyle='#222';x.fillRect(0,0,96,64);x.fillStyle='#555';x.font='24px monospace';x.fillText('?',40,42);}}}
  $('dMap').onclick=$('dBack').onclick=()=>{sfx('click');show('map');};show('detail');
}
let SORT='region';
function buildStats(){
  const all=COUNTRIES.map(c=>({co:c,s:stOf(c.c)})),tt=all.reduce((a,x)=>a+x.s.t,0),items=all.reduce((a,x)=>a+x.s.items.filter(Boolean).length,0),pls=all.reduce((a,x)=>a+plCount(x.s),0);
  $('totBox').innerHTML=[['TAMPONS',all.filter(x=>x.s.v).length+'/'+N],['LIEUX',pls+'/'+TOTPL()],['SOUVENIRS',items+'/'+(N*3)],['TEMPS',fmtT(tt)],['CAURIS',SAVE.cauris],['RECORD',SAVE.best],['MISSIONS',SAVE.missions],['BOSS VAINCUS',Object.values(SAVE.boss||{}).reduce((a,b)=>a+b,0)],['PARTIES',SAVE.runs]].map(([a,b])=>`<div>${a}<b>${b}</b></div>`).join('');
  $('sortTabs').innerHTML=[['region','RÉGION'],['time','TEMPS'],['visits','VISITES'],['items','SOUVENIRS']].map(([k,v])=>`<button class="tab${SORT===k?' on':''}" data-s="${k}">${v}</button>`).join('');
  $('sortTabs').onclick=e=>{const b=e.target.closest('[data-s]');if(b){SORT=b.dataset.s;sfx('click');buildStats();}};
  const order=Object.keys(REGIONS),ic=s=>s.items.filter(Boolean).length;all.sort((a,b)=>SORT==='time'?b.s.t-a.s.t:SORT==='visits'?b.s.v-a.s.v:SORT==='items'?ic(b.s)-ic(a.s):order.indexOf(a.co.r)-order.indexOf(b.co.r));
  const tb=$('statBody');tb.innerHTML='';
  for(const {co,s} of all){const row=document.createElement('tr');row.innerHTML=`<td><span class="fl"></span> ${co.n}</td><td class="hide-s">${REGIONS[co.r]}</td><td class="n">${s.t?fmtT(s.t):'—'}</td><td class="n">${s.v||'—'}</td><td style="white-space:nowrap">${co.items.map((it,i)=>`<span style="opacity:${s.items[i]?1:.2}" title="${it[1]}">${iconHTML(it[0],12,18)}</span>`).join('')}</td><td class="n hide-s">${plCount(s)}/8</td>`;
    const f=flagCanvas(co.c,21,14);f.style.verticalAlign='middle';row.querySelector('.fl').replaceWith(f);tb.appendChild(row);}
  trDom($('stats'));
}
let TRY=null;
function TOTPL(){return COUNTRIES.reduce((a,c)=>a+c.ch.length,0);}
function buildCustom(){const L=SAVE.look;$('nameIn').value=L.name||'';
  const sw=(id,arr,key)=>{$(id).innerHTML=arr.map((c,i)=>`<button class="sw${L[key]===i?' on':''}" style="background:${c}" data-i="${i}" aria-label="${key} ${i+1}"></button>`).join('');$(id).onclick=e=>{const b=e.target.closest('[data-i]');if(b){L[key]=+b.dataset.i;persist();buildCustom();sfx('click');}};};
  const op=(id,arr,key)=>{$(id).innerHTML=arr.map((a,i)=>`<button class="opt${L[key]===i?' on':''}" data-i="${i}">${tr(a[1]).toUpperCase()}</button>`).join('');$(id).onclick=e=>{const b=e.target.closest('[data-i]');if(b){L[key]=+b.dataset.i;persist();buildCustom();sfx('click');}};};
  for(const k of ['sex','top','pants','shoes','acc'])if(L[k]==null)L[k]=0;
  op('sexRow',SEXES,'sex');sw('skinRow',SKINS,'skin');op('hairRow',HAIRS,'hair');sw('hairColRow',HAIRCOL,'hairCol');op('eyesRow',EYES,'eyes');op('beardRow',BEARDS,'beard');
  $('beardBox').style.display=L.sex===1?'none':'';op('accRow',ACCS,'acc');op('topRow',TOPS,'top');sw('teeRow',TEES,'tee');sw('pantsRow',PANTS,'pants');sw('shoesRow',SHOES,'shoes');
  $('tryTxt').textContent=TRY?(TRY.on+' ('+TRY.n+')').toUpperCase():SAVE.suitOn?'ARMURE DE GARDIEN SOLAIRE · PORTÉE DANS TOUS LES PAYS, TU PLANES EN GARDANT A':'TENUE DE BASE · CHAQUE PAYS TE DONNE SA TENUE';
  $('suitBtn').textContent=tr(!stOf('sol').v?'🔒 ARMURE SOLAIRE':SAVE.suitOn?'ENLEVER L’ARMURE':'★ ARMURE SOLAIRE');trDom($('tryTxt'));}
$('sexRow').addEventListener('click',()=>setTimeout(()=>{const L=SAVE.look,hk=HAIRS[L.hair][0];if(L.sex===1){L.beard=0;if(['court','crete','chauve','degrade','waves'].includes(hk))L.hair=HAIRS.findIndex(h=>h[0]==='boxbraids');if(!L.name||L.name==='Kofi')L.name='Amina';if(!L.acc)L.acc=1;}
  else{if(['long','queue','puffs','boxbraids','carre','chignon','bantu'].includes(hk))L.hair=HAIRS.findIndex(h=>h[0]==='degrade');if(L.name==='Amina')L.name='Kofi';if(L.top===5)L.top=0;}persist();buildCustom();},0));
$('rndBtn').onclick=()=>{const L=SAVE.look,r=n=>Math.floor(Math.random()*n);L.skin=r(SKINS.length);L.hair=r(HAIRS.length);L.hairCol=r(5)<4?r(4):r(HAIRCOL.length);L.eyes=r(EYES.length);L.beard=L.sex?0:r(BEARDS.length);
  L.acc=r(ACCS.length);L.top=L.sex?r(TOPS.length):r(TOPS.length-1);L.tee=r(TEES.length);L.pants=r(PANTS.length);L.shoes=r(SHOES.length);persist();sfx('switch');buildCustom();};
$('nameIn').oninput=e=>{SAVE.look.name=e.target.value.replace(/[<>]/g,'').slice(0,10);persist();};
$('tryBtn').onclick=()=>{TRY=pick(COUNTRIES);sfx('switch');buildCustom();};
$('suitBtn').onclick=()=>{if(!stOf('sol').v){sfx('hit');$('tryTxt').textContent='VISITE SOLEYA (PAYS BONUS) POUR DEBLOQUER L’ARMURE';return;}SAVE.suitOn=!SAVE.suitOn;persist();TRY=null;sfx('powup');buildCustom();};$('baseBtn').onclick=()=>{TRY=null;sfx('click');buildCustom();};
function drawCustom(t){const c=$('custCv').getContext('2d');c.imageSmoothingEnabled=false;c.setTransform(1,0,0,1,0,0);c.fillStyle='#3cbcfc';c.fillRect(0,0,96,96);c.fillStyle='#c88848';c.fillRect(0,84,96,12);if(TRY)drawFlag(c,TRY.c,66,6,24,16);c.drawImage(heroSprite(SAVE.look,TRY?TRY.out:(SAVE.suitOn?SOL_SUIT:BASE_OUTFIT),'r'+(Math.floor(t*8)%4)),22,1,52,80);}
function showResult(r){
  const box=$('resBox');show('result');const uniq=[...new Set(G.visited)],fresh=new Set(G.newFound),M=META_READY;
  const d=M&&G.daily?daily():null,nx=M?nextUnlock():null,w=M?wallet():0;
  box.innerHTML=`<h2>FIN DU VOYAGE</h2>
    <p class="rscore">${G.score} PTS</p><p class="small" style="color:${r.rec?'var(--gold)':'#bcbcbc'}">${r.rec?tr('★ NOUVEAU RECORD ! ★'):tr('RECORD')+' : '+SAVE.best}</p>
    <div class="btns"><button class="btn big red" id="rAgain">▶ REJOUER</button></div>
    <p class="small" style="color:#fcfcfc">${G.cset.size} ${tr('PAYS EN')} ${fmtT(G.t)} · ${G.events} ${tr('ÉVÉNEMENTS')} · ${G.misDone.length} ${tr('MISSIONS')}</p>
    <div class="flags" id="rFlags"></div>
    ${G.newFound.length?`<p class="small" style="color:var(--gold)">${G.newFound.length} ${tr('NOUVEAU(X) TAMPON(S) !')}</p>`:''}${G.itemsGot?`<p class="small" style="color:var(--gold)">${G.itemsGot} ${tr('NOUVEAU(X) SOUVENIR(S)')}</p>`:''}
    <p class="small">+${G.cauris} ${tr('CAURIS')}${M?` · 🐚 ${fmtN(w)} ${tr('À DÉPENSER')}`:''}</p>
    ${d?`<p class="small" style="color:${G.dailyDone?'#58f898':'#e40058'}">${tr('DÉFI DU JOUR')} : ${esc(d.txt)} ${G.dailyDone?'✓'+(G.dailyWon?' +'+DAILY_REWARD+' '+tr('CAURIS'):''):'✗ ('+d.fn()+'/'+d.n+')'}</p>`:''}
    ${(G.newTitles||[]).map(t=>`<p class="small" style="color:var(--gold)">★ ${tr('NOUVEAU TITRE')} : ${esc(titleName(t))}</p>`).join('')}
    ${nx?`<div class="nxu"><span>${w>=nx.cost?tr('TU PEUX OUVRIR')+' '+esc(nx.co.n.toUpperCase())+' !':tr('PROCHAIN PAYS BONUS')+' : '+esc(nx.co.n.toUpperCase())}</span><div class="bar"><i style="width:${Math.min(100,w/nx.cost*100).toFixed(1)}%"></i></div><small>${fmtN(Math.min(w,nx.cost))} / ${fmtN(nx.cost)} 🐚</small></div>`:''}
    <p class="small">${COUNTRIES.filter(c=>stOf(c.c).v).length}/${N} ${tr('tampons au total')} · ${COUNTRIES.reduce((a,c)=>a+plCount(stOf(c.c)),0)}/${TOTPL()} ${tr('lieux.')}</p>
    <div class="btns">${d&&!G.dailyDone?'<button class="btn" id="rDaily">★ RETENTER LE DÉFI</button>':''}<button class="btn blue" data-go="shop">★ BOUTIQUE</button><button class="btn ghost" data-go="map">PASSEPORT</button><button class="btn ghost" data-go="title">MENU</button></div>`;
  const fl=$('rFlags');for(const cc of uniq){const f=flagCanvas(cc,36,24);f.title=BY[cc].n;if(fresh.has(cc))f.className='newf';fl.appendChild(f);}
  trDom(box);
  $('rAgain').onclick=()=>{sfx('click');LASTMODE==='adv'&&FEATURES.adventure?startAdv():startGame();};
  if($('rDaily'))$('rDaily').onclick=()=>{sfx('click');startDaily();};
}
document.addEventListener('pointerdown',()=>{auResume();setTimeout(()=>{if(G&&G.mode==='demo'&&AU.ctx&&AU.ctx.state==='running'&&!AU.style)auPlay(G.co,true);},60);},{capture:true});
$('helpBonus').innerHTML=tr('Bonus : ')+Object.values(POW).map(([e,n])=>iconHTML(e,12,22)+' '+tr(n)).join(' · ');
// ---------- démarrage ----------
fit();goDemo();show('title');requestAnimationFrame(loop);

// ===================== TUTO : comment jouer + tous les objets =====================
var TUTO_TAB='run',TUTO_THEN=null,TUTO_ON=false;
const L2=(fr,en)=>LANG==='en'?en:fr;
function tutoIcon(k){const SC=(cv,sc=2)=>{const o=document.createElement('canvas');o.width=cv.width*sc;o.height=cv.height*sc;const c=o.getContext('2d');c.imageSmoothingEnabled=false;c.drawImage(cv,0,0,o.width,o.height);return o;};
  try{switch(k){
    case 'cauri':return SC(cauriCanvas(),3);
    case 'afrika':return SC(afrikaCanvas(),2);
    case 'q':return SC(blockCanvas('q','#B07040'));case 'warpq':return SC(blockCanvas('warpq','#B07040'));case 'brick':return SC(blockCanvas('brick','#B07040'));
    case 'drum':return SC(mobCanvas('drum',0));case 'goat':return SC(mobCanvas('goat',0));case 'beetle':{const o=SC(mobCanvas('beetle',0)),c=o.getContext('2d');for(let i=0;i<4;i++){const x=4+i*(o.width-8)/3;c.fillStyle='#fcfcfc';c.beginPath();c.moveTo(x-3,6);c.lineTo(x,0);c.lineTo(x+3,6);c.fill();}return o;}
    case 'snake':return SC(mobCanvas('snake',0));case 'bird':return SC(mobCanvas('vulture',0));case 'rock':return SC(mobCanvas('rock',0));
    case 'portal':{const o=document.createElement('canvas');o.width=36;o.height=36;drawPortalGate(o.getContext('2d'),18,34,COUNTRIES[Math.floor(Math.random()*COUNTRIES.length)],1,.38);return o;}
    case 'flag':{const o=document.createElement('canvas');o.width=24;o.height=16;drawFlag(o.getContext('2d'),'sn',0,0,24,16);return o;}
  }}catch(e){}return null;}
const TUTO={
 run:[['👟',['<b>A / ESPACE / TOUCHE L’ÉCRAN</b> : sauter. Appuie deux fois pour un double saut.','<b>A / SPACE / TAP</b>: jump. Press twice for a double jump.']],
  ['⬇️',['<b>B / ↓</b> : glisser sous les obstacles, ou redescendre vite en plein saut.','<b>B / ↓</b>: slide under obstacles, or drop fast mid-air.']],
  ['portal',['<b>PORTAIL</b> : saute dedans pour partir dans le pays affiché. Reste au sol ou passe au-dessus en double saut pour rester dans le pays : tu files vers un autre de ses lieux célèbres.','<b>PORTAL</b>: jump into it to travel to the country shown. Stay on the ground, or clear it with a double jump, to stay in the country and head to another of its famous places.']],
  ['🗺️',['<b>1re VISITE</b> : chaque pays commence par son lieu culte (Gizeh, safari au Masai Mara, dunes du Sahara…).','<b>1st VISIT</b>: each country starts at its iconic place (Giza, a Maasai Mara safari, Sahara dunes…).']],
  ['goat',['<b>ANIMAUX ET OBSTACLES</b> : évite-les ou retombe dessus pour un SUPER REBOND. Un « ! » rouge = animal rapide.','<b>ANIMALS & OBSTACLES</b>: dodge them or land on them for a SUPER BOUNCE. A red “!” = fast animal.']],
  ['❤️',['<b>VIES</b> : 3 cœurs au départ. Tomber dans un trou ou se cogner en coûte un.','<b>LIVES</b>: 3 hearts to start. Falling in a pit or bumping costs one.']],
  ['⚡',['<b>ÉVÉNEMENTS</b> : nuit, mousson, marché, masques, boss… ils arrivent par surprise.','<b>EVENTS</b>: night, monsoon, market, masks, bosses… they come by surprise.']],
  ['🎯',['<b>MISSIONS</b> : 3 à la fois en haut de l’écran, +2000 pts chacune.','<b>MISSIONS</b>: 3 at a time at the top, +2000 pts each.']]],
 adv:[['🕹️',['<b>◀ ▶</b> : marcher. <b>B</b> : courir. <b>A</b> : sauter (garde appuyé = plus haut, deux fois = double saut).','<b>◀ ▶</b>: walk. <b>B</b>: run. <b>A</b>: jump (hold = higher, twice = double jump).']],
  ['goat',['<b>ENNEMIS</b> : saute-leur sur la tête. Certains sautillent, chargent (« ! ») ou crachent.','<b>ENEMIES</b>: stomp on their heads. Some hop, charge (“!”) or spit.']],
  ['beetle',['<b>ENNEMI À PIQUES</b> : ne saute pas dessus ! Contourne-le (sauf invincible, géant ou à dos de monture).','<b>SPIKY ENEMY</b>: don’t stomp it! Go around (unless invincible, giant or riding).']],
  ['bird',['<b>OISEAUX</b> : ils piquent sur toi quand tu passes dessous.','<b>BIRDS</b>: they dive at you when you pass below.']],
  ['🥥',['<b>NOIX DE COCO</b> : une ombre clignote au sol, puis elle tombe. Pousse-toi !','<b>COCONUTS</b>: a shadow blinks on the ground, then it falls. Move!']],
  ['🪵',['<b>PLANCHES FISSURÉES</b> : elles s’effondrent juste après ton passage. Plateformes mobiles : monte et laisse-toi porter.','<b>CRACKED PLANKS</b>: they crumble right after you step on them. Moving platforms: hop on and ride.']],
  ['flag',['<b>DRAPEAU</b> : point de contrôle. Tu repars d’ici si tu tombes.','<b>FLAG</b>: checkpoint. You restart here if you fall.']],
  ['👑',['<b>BOSS</b> en fin de pays : saute-lui 3 fois sur la tête pour gagner un pouvoir, puis choisis une des 2 portes.','<b>BOSS</b> at the end of each country: jump on it 3 times to win a power, then pick one of 2 doors.']],
  ['📈',['<b>MONDES</b> : chaque nouveau pays est plus dur que le précédent (plus de trous, d’ennemis et de pièges).','<b>WORLDS</b>: each new country is harder than the last (more pits, enemies and traps).']]],
 obj:[['cauri',['<b>CAURI</b> : 10 pts. Compteur total en haut. 100 = 1 vie. Tous les 500 (500, 1000, 1500…) = gros bonus + 1 vie.','<b>COWRIE</b>: 10 pts. Total counter at the top. 100 = 1 life. Every 500 (500, 1000, 1500…) = big bonus + 1 life.']],
  ['🏺',['<b>SOUVENIRS</b> : 3 par pays, rangés dans ton passeport.','<b>SOUVENIRS</b>: 3 per country, kept in your passport.']],
  ['q',['<b>BLOC ?</b> : cogne-le par dessous pour un cauri ou un pouvoir.','<b>? BLOCK</b>: hit it from below for a cowrie or a power.']],
  ['warpq',['<b>BRIQUE DE VOYAGE</b> (globe) : ouvre un portail vers un autre pays.','<b>TRAVEL BRICK</b> (globe): opens a portal to another country.']],
  ['brick',['<b>BRIQUE</b> : sert de mur et d’escalier. Un bloc SECRET invisible cache un cœur…','<b>BRICK</b>: walls and stairs. An invisible SECRET block hides a heart…']],
  ['🧭',['<b>BOUSSOLE MAGIQUE</b> : fait apparaître un portail juste devant toi.','<b>MAGIC COMPASS</b>: makes a portal appear right in front of you.']],
  ['drum',['<b>DJEMBÉ</b> : rebondis dessus. Les 3 djembés musicaux = +800. Le grand TAM-TAM lance la fête (pluie de cauris).','<b>DJEMBE</b>: bounce on it. The 3 music djembes = +800. The big TALKING DRUM starts a party (cowrie rain).']],
  ['🐪',['<b>MONTURES</b> : dromadaire, zèbre, autruche, moto-taxi. Plus vite, plus haut, et elles te protègent d’un coup.','<b>MOUNTS</b>: camel, zebra, ostrich, moto-taxi. Faster, higher, and they take one hit for you.']],
  ['afrika',['<b>MAMA AFRIKA</b> (le continent en or, très rare) : 12 s d’invincibilité totale, tu démolis tout, pluie de paillettes et musique de fête !','<b>MAMA AFRIKA</b> (the golden continent, very rare): 12 s of total invincibility, you smash everything, glitter and party music!']],
  ['🧲',['<b>AIMANT</b> : attire les cauris.','<b>MAGNET</b>: pulls in cowries.']],['🛡️',['<b>BOUCLIER</b> : encaisse un coup.','<b>SHIELD</b>: takes one hit.']],
  ['⭐',['<b>SCORE x2</b> : double tes points.','<b>SCORE x2</b>: doubles your points.']],['BAO',['<b>PAIN DE SINGE</b> (fruit du baobab) : tu grandis. Touché quand tu es grand, tu redeviens petit au lieu de perdre une vie.','<b>BAOBAB FRUIT</b>: you grow. Hit while big, you shrink instead of losing a life.']],['PIL',['<b>PILI-PILI</b> : tu lances des piments de feu qui détruisent ce qui arrive.','<b>PILI-PILI</b>: you throw fire chillies that destroy what comes.']],['CAL',['<b>CALEBASSE</b> : +1 vie. 100 cauris = +1 vie aussi.','<b>CALABASH</b>: +1 life. 100 cowries = +1 life too.']],
  ['🪶',['<b>AILES</b> : sauts infinis.','<b>WINGS</b>: endless jumps.']],['💪',['<b>GÉANT</b> : tu grandis et écrases tout.','<b>GIANT</b>: you grow and crush everything.']],
  ['💨',['<b>SUPER VITESSE</b> : fonce !','<b>SUPER SPEED</b>: go go go!']],['🐢',['<b>RALENTI</b> : le temps ralentit.','<b>SLOW-MO</b>: time slows down.']],['❤️',['<b>VIES</b> : touché quand tu es petit, ou tombé dans un trou ? Une vie en moins, et tu repars au même endroit.','<b>LIVES</b>: hit while small, or fell in a hole? One life lost, and you start again from the same spot.']]]};
function renderTuto(tab){TUTO_TAB=tab;const ul=$('tutoList');ul.innerHTML='';
  document.querySelectorAll('#tutoTabs [data-tt]').forEach(b=>b.classList.toggle('on',b.dataset.tt===tab));
  for(const [ic,t] of TUTO[tab]){const li=document.createElement('li'),d=document.createElement('span');d.className='ic';const cv=ic.length>3?tutoIcon(ic):null;if(cv)d.appendChild(cv);else d.textContent=ic.length>3?'•':ic;const sp=document.createElement('span');sp.innerHTML=L2(t[0],t[1]);li.append(d,sp);ul.appendChild(li);}
  $('tutoGo').textContent=TUTO_THEN?tr('▶ C’EST PARTI !'):'OK';}
function openTuto(tab,then){TUTO_THEN=then||null;renderTuto(tab);TUTO_ON=true;show('tuto');}
document.addEventListener('click',e=>{const b=e.target.closest('[data-tt]');if(b){sfx('click');renderTuto(b.dataset.tt);}});
$('tutoGo').onclick=()=>{sfx('click');const f=TUTO_THEN;TUTO_THEN=null;if(f)f();else show('title');};

// ---------- écran AIDE : rapport de bug, stats anonymes, version ----------
function statsLbl(){$('statsBtn').textContent=tr(SAVE.noStats?'📊 STATS ANONYMES : NON':'📊 STATS ANONYMES : OUI');}
statsLbl();$('verTxt').textContent='v'+APP_VER+' · '+(navigator.userAgent.match(/iPhone|iPad|Android|Windows|Mac/)||['?'])[0];
$('statsBtn').onclick=()=>{SAVE.noStats=!SAVE.noStats;persist();statsLbl();sfx('click');};
$('bugBtn').onclick=()=>{sfx('click');telReport();$('bugBtn').textContent=tr('✅ RAPPORT ENVOYÉ (ET COPIÉ)');};

// ===================== MAMA AFRIKA : l'amulette du continent, invincibilité totale =====================
const AFK_COLS=['#e8341c','#f8c800','#00a800'];
function powIcon(c,k,x,y,t){if(k!=='afrika'){C(c,x,y,11,'#58f898');C(c,x,y,9,'#004058');emoji(c,POW[k][0],x,y+.5,13);return;}
  for(let i=0;i<3;i++)C(c,x,y,17-i*3+Math.sin(t*6+i)*1.5,AFK_COLS[(i+Math.floor(t*8))%3]);C(c,x,y,9,'#101010');
  const ic=afrikaCanvas(),k2=c.getTransform().a||1;c.drawImage(ic,x-ic.width/k2/2,y-ic.height/k2/2,ic.width/k2,ic.height/k2);
  for(let i=0;i<4;i++){const a=t*3+i*1.57;R(c,x+Math.cos(a)*21-1,y+Math.sin(a)*21-1,2,2,'#fcfcfc');}}
function startAfrika(){G.pw.afrika=12;G.pw.fever=Math.max(G.pw.fever||0,12);G.pw.magnet=Math.max(G.pw.magnet||0,12);G.afkOn=1;G.shake=.3;
  G.evBan={t:0,txt:'MAMA AFRIKA ! RIEN NE T’ARRÊTE'};sfx('fanfare');setTimeout(()=>sfx('power'),300);auStar(true);
  if(typeof telLog==='function')telLog('afrika',{});}
function endAfrika(){if(!G.afkOn)return;G.afkOn=0;auStar(false);}
// paillettes, confettis aux couleurs panafricaines et étoiles autour du héros
function afrikaTick(x,y){for(let i=0;i<3;i++)G.parts.push({x:x+rnd(-16,16),y:y-14+rnd(-20,14),vx:rnd(-60,60),vy:rnd(-90,30),life:.6,col:pick(['#e8341c','#f8c800','#00a800','#fcfcfc','#fce0a8']),s:2,g:1});
  if(G.parts.length>400)G.parts.splice(0,G.parts.length-400);}
// aura + cadre lumineux de l'écran (coordonnées natives)
function drawAfrikaFX(cx,cy,t){const left=G.pw.afrika;if(!(left>0))return;const blink=left<2.5&&Math.floor(t*10)%2;
  ctx.save();ctx.globalCompositeOperation='lighter';
  for(let i=0;i<3;i++){const r=14+i*5+Math.sin(t*10+i)*2,col=AFK_COLS[(i+Math.floor(t*12))%3];ctx.globalAlpha=blink?.15:.35;ctx.fillStyle=col;ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.fill();}
  ctx.globalAlpha=.18;for(let i=0;i<6;i++){const a=t*1.5+i*Math.PI/3;ctx.fillStyle=AFK_COLS[i%3];ctx.beginPath();ctx.moveTo(NW/2,-10);ctx.lineTo(NW/2+Math.cos(a)*NW,NH*.9+Math.sin(a)*40);ctx.lineTo(NW/2+Math.cos(a+.18)*NW,NH*.9+Math.sin(a+.18)*40);ctx.fill();}
  ctx.restore();
  for(let k=0;k<NW;k+=6){const c=AFK_COLS[(Math.floor(k/6)+Math.floor(t*12))%3];ctx.fillStyle=c;ctx.fillRect(k,0,6,2);ctx.fillRect(k,NH-2,6,2);}
  for(let i=0;i<10;i++){const sx=(hsh(i)*NW+t*40*(i%2?1:-1))%NW,sy=(hsh(i+5)*NH*.7+t*25)%(NH*.8);if(Math.sin(t*9+i)>0){ctx.fillStyle='#fff';ctx.fillRect(sx|0,sy|0,1,1);ctx.fillRect((sx|0)-1,(sy|0)+1,3,1);ctx.fillRect(sx|0,(sy|0)+2,1,1);}}
  txt('MAMA AFRIKA '+Math.ceil(left),NW/2,NH-30,AFK_COLS[Math.floor(t*8)%3],'center');}

// mode AVENTURE : réservé au Passeport Premium (voir applyFeatures dans meta.js)
var META_READY=false,LASTOPT=null;
// ===================== GALERIE : chaque pays, chaque lieu, jour / coucher / nuit, et tout ce qui y apparaît =====================
const GAL={ci:0,zi:0,tod:'day',open:true};const GTOD=['day','dusk','night'];
function galSeg(){const co=COUNTRIES[GAL.ci],sc=todScene(sceneOf(co,GAL.zi),GAL.tod);return {co,z:GAL.zi,sc,tod:GAL.tod,wx:weatherFor(sc),start:0,end:1e12,item:false,itemDone:true,stay:true};}
function galApply(){if(!GAL.picked&&META_READY&&!SAVE.dev){GAL.picked=1;const v=COUNTRIES.findIndex(c=>stOf(c.c).v&&landOpen(c));if(v>=0){GAL.ci=v;GAL.zi=Math.max(0,COUNTRIES[v].ch.findIndex((c,i)=>placeSeen(COUNTRIES[v],i)));}}if(!G||G.mode!=='demo')newRun('demo');const s=galSeg();G.plan=[s];G.ents=[];G.pits=[];G.plats=[];G.ev=null;G.nextEv=1e9;G.evBan=null;switchTo(0,true);G.pop=null;G.prevSc=null;G.fade=0;G.wipe=0;
  const lk=galLocked();document.body.classList.toggle('gallock',!!lk);if(!lk&&AU.ctx&&AU.ctx.state==='running')auPlay(s.co,true,s.z,s.sc);galInfo(s,lk);}
// collection : un lieu jamais visité reste une silhouette noire (le mode créateur ouvre tout)
function galLocked(){const co=COUNTRIES[GAL.ci];if(!META_READY||SAVE.dev)return null;if(!landOpen(co))return 'land';return placeSeen(co,GAL.zi)?null:'place';}
function esc(s){return String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));}
function galInfo(s,lk){const co=s.co,sc=s.sc,ms=MOBSETS[mobKey(sc)]||{},mobs=[...new Set([...(ms.st||[]),...(ms.wk||[]),...(ms.fl||[])])].filter(k=>MOB[k]);
  const img=(cvs,lbl)=>{const c=document.createElement('canvas'),k=Math.max(1,Math.floor(28/Math.max(cvs.width,cvs.height)));c.width=cvs.width*k;c.height=cvs.height*k;const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(cvs,0,0,c.width,c.height);return `<span class="gi"><img class="pxi" src="${c.toDataURL()}" alt=""><small>${esc(lbl)}</small></span>`;};
  const fa=(sc.a||[]).map(k=>{const im=typeof faunaImg==='function'&&faunaImg(k,0);return im?img(im,k):`<span class="gi"><small>${esc(k)}</small></span>`;}).join('');
  const seen=i=>!META_READY||SAVE.dev||(landOpen(co)&&placeSeen(co,i)),nm=i=>seen(i)?co.ch[i].p:'???';
  $('galHead').innerHTML=`<b>${esc(co.n.toUpperCase())}</b> · ${esc(co.terr||co.cap||'')}<br><span style="color:var(--gold)">${GAL.zi+1}/${co.ch.length} · ${esc(nm(GAL.zi).toUpperCase())}</span> · ${tr({day:'JOUR',dusk:'COUCHER',night:'NUIT'}[GAL.tod])} · ${co.ch.filter((c,i)=>seen(i)).length}/${co.ch.length} ${tr('DÉCOUVERTS')}`;
  if(lk){const l=landLock(co);$('galBody').innerHTML=`<p style="color:var(--gold)">${lk==='land'?(l&&l.kind==='cauris'?tr('PAYS BONUS FERMÉ : OUVRE-LE DANS LA BOUTIQUE POUR')+' '+fmtN(l.cost)+' 🐚':tr('PAYS BONUS DU PASSEPORT PREMIUM')):tr('LIEU PAS ENCORE DÉCOUVERT : PASSE-Y EN JOUANT POUR LE RÉVÉLER')}</p>
   <div class="gl"><b>${tr('TOUS LES LIEUX')}</b><div class="gz">${co.ch.map((c,i)=>`<button class="btn ${i===GAL.zi?'red':'ghost'}" data-gz="${i}">${i+1}. ${esc(nm(i))}</button>`).join('')}</div></div>`;$('galSel').value=String(GAL.ci);trDom($('gallery'));return;}
  $('galBody').innerHTML=`<p>${esc(sc.txt||'')}</p>
   <div class="gl"><b>${tr('MONUMENTS')}</b>${(sc.mon||[]).map(m=>`<span class="gi"><small>${esc(m[1])} <i>(${esc(m[0])}${MON[m[0]]?'':' ⚠'})</i></small></span>`).join('')||' —'}</div>
   <div class="gl"><b>${tr('OBSTACLES ET ENNEMIS')}</b>${mobs.map(k=>img(mobCanvas(k,0),k)).join('')}</div>
   <div class="gl"><b>${tr('ANIMAUX DU DÉCOR')}</b>${fa||' —'}</div>
   <div class="gl"><b>${tr('SOUVENIRS')}</b>${co.items.map(it=>img(pixIcon(it[0],12),it[1])).join('')}</div>
   ${CULTURE[co.c]?`<div class="gl"><b>${tr('CULTURE')}</b> ${esc(cultureOf(co.c).n)} · ${esc(cultureOf(co.c).d)}</div>`:''}
   <div class="gl"><b>${tr('TENUE')}</b> ${esc(co.on||'—')} · <b>${tr('MUSIQUE')}</b> ${esc(co.gn||'')}${co.ins?' · '+esc(co.ins):''}</div>
   <div class="gl"><b>${tr('TOUS LES LIEUX')}</b><div class="gz">${co.ch.map((c,i)=>`<button class="btn ${i===GAL.zi?'red':'ghost'}" data-gz="${i}">${i+1}. ${esc(nm(i))}${c.n&&seen(i)?' ☾':''}</button>`).join('')}</div></div>`;
  $('galSel').value=String(GAL.ci);trDom($('gallery'));}
function galMove(dc,dz){if(dc){GAL.ci=(GAL.ci+dc+N)%N;GAL.zi=0;}if(dz){const n=COUNTRIES[GAL.ci].ch.length;GAL.zi=(GAL.zi+dz+n)%n;}galApply();}
(function galInit(){const sel=$('galSel');if(!sel)return;sel.innerHTML=COUNTRIES.map((c,i)=>`<option value="${i}">${c.bonus?'★ ':''}${esc(c.n)}</option>`).join('');
  sel.addEventListener('change',()=>{GAL.ci=+sel.value;GAL.zi=0;galApply();});
  $('gallery').addEventListener('click',e=>{const b=e.target.closest('[data-gal],[data-gz],[data-gt]');if(!b)return;sfx('click');
    if(b.dataset.gz!=null){GAL.zi=+b.dataset.gz;galApply();return;}if(b.dataset.gt){GAL.tod=b.dataset.gt;galApply();return;}
    const a=b.dataset.gal;if(a==='cp')galMove(-1,0);if(a==='cn')galMove(1,0);if(a==='zp')galMove(0,-1);if(a==='zn')galMove(0,1);if(a==='fold'){GAL.open=!GAL.open;$('galBody').style.display=GAL.open?'':'none';b.textContent=GAL.open?'▾':'▴';}});
  addEventListener('keydown',e=>{if(SCREEN!=='gallery')return;const k=e.key;if(k==='ArrowRight'){galMove(0,1);e.preventDefault();}else if(k==='ArrowLeft'){galMove(0,-1);e.preventDefault();}else if(k==='ArrowDown'){galMove(1,0);e.preventDefault();}else if(k==='ArrowUp'){galMove(-1,0);e.preventDefault();}else if(k==='t'||k==='T'){GAL.tod=GTOD[(GTOD.indexOf(GAL.tod)+1)%3];galApply();}});})();
