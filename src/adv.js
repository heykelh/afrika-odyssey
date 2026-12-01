var ADV_TOD0=null;
// ===================== MODE AVENTURE : PLATEFORME À SON RYTHME =====================
const SECW=640,BK=18;
const MOBSND={croc:'snap',crab:'click',chicken:'cluck',warthog:'grunt',vulture:'screech',bat:'squeak',snake:'hiss',beetle:'buzz',parrot:'squawk',seagull:'cry',zebra:'neigh',gnu:'grunt',goat:'goat',sheep:'goat',moto:'honk',scorpion:'click',bird:'tweet'};
const MATS={desert:'#C86838',oasis:'#C86838',souk:'#B07040',medina:'#D8A060',village:'#B07040',savanna:'#B07040',mountain:'#787878',highland:'#787878',city:'#A81000',forest:'#8C5028',falls:'#8C5028',river:'#8C5028',lake:'#8C5028',wetland:'#8C5028',beach:'#F8D878',island:'#F8D878'};
const BLKC=new Map();
function blockCanvas(kind,mat){const k=kind+mat;if(BLKC.has(k))return BLKC.get(k);let rows,pal;
  if(kind==='warpq'){rows=["YYYYYYYYYYYY","YOOOOOOOOOOY","YOOWWWWWWOOY","YOWWGWWGGWOY","YOWGGGWGGWOY","YOWWGGGWWWOY","YOWWWGGGWWOY","YOWGWWGGGWOY","YOOWWWWWWOOY","YOOOOOOOOOOY","YOOOOOOOOOOY","DDDDDDDDDDDD"];pal={Y:'#A4E4FC',O:'#0058F8',W:'#3CBCFC',G:'#00A800',D:'#004058'};}
  else if(kind==='q'){rows=["YYYYYYYYYYYY","YOOOOOOOOOOY","YOOOWWWWOOOY","YOOWWDWWWOOY","YOOWWDDWWOOY","YOOWWDWWWOOY","YOOWWDDWWOOY","YOOWWDWWWOOY","YOOOWWWWOOOY","YOOOOOOOOOOY","YOOOOOOOOOOY","DDDDDDDDDDDD"];pal={Y:'#FCE0A8',O:'#F8B800',W:'#FCFCFC',D:'#AC7C00'};}
  else if(kind==='used'){rows=Array.from({length:12},(_,j)=>j===0||j===11?"DDDDDDDDDDDD":"DUUUUUUUUUUD");pal={D:'#3C2010',U:'#8C5028'};}
  else{rows=["LLLLLLLLLLLL","MMMMMDMMMMMD","MMMMMDMMMMMD","DDDDDDDDDDDD","MMDMMMMMDMMM","MMDMMMMMDMMM","DDDDDDDDDDDD","MMMMMDMMMMMD","MMMMMDMMMMMD","DDDDDDDDDDDD","MMDMMMMMDMMM","MMDMMMMMDMMM"];pal={L:shade(mat,.35),M:mat,D:shade(mat,-.45)};}
  const c=bmpCanvas(rows,pal,false);BLKC.set(k,c);return c;}
function randLook(){return {skin:Math.floor(Math.random()*SKINS.length),hair:Math.floor(Math.random()*HAIRS.length),hairCol:Math.floor(Math.random()*3),eyes:Math.floor(Math.random()*2),beard:Math.random()<.3?1:0,tee:0,name:''};}

function buildLevel(co,lvl=0){
  const A={solids:[],planks:[],movers:[],enemies:[],coins:[],items:[],pows:[],npcs:[],flags:[],drums:[],doors:[],gaps:[],water:[],mounts:[],gongs:[],lanterns:[],drops:[],falls:[],shots:[],LW:8*SECW+1080,djHit:0,djDone:false};
  // jour, coucher de soleil, nuit : les mondes alternent
  A.amb=['day','dusk','day','night'][(lvl+(ADV_TOD0??(ADV_TOD0=Math.floor(Math.random()*4))))%4];
  // 1re visite : on commence par le lieu culte (Gizeh, Masai Mara…), puis on enchaîne les autres lieux du pays
  const n=co.ch.length,z0=stOf(co.c).v?Math.floor(Math.random()*n):iconZ(co);A.zi=[0,1,2,3,4,5,6,7].map(i=>(z0+i)%n);
  A.tods=[0,1,2,3,4,5,6,7].map(i=>A.amb==='night'?'night':A.amb==='dusk'?(i<3?'day':i<5?'dusk':'night'):'day');
  A.scs=A.tods.map((td,i)=>todScene(sceneOf(co,A.zi[i]),td));A.wx=weatherFor(A.scs[0]);
  const mountSec=1+Math.floor(Math.random()*6),gongSec=1+Math.floor(Math.random()*6);
  const used=[];const free=(x0,x1)=>!used.some(([a,b])=>x1>a&&x0<b);const take=(x0,x1)=>used.push([x0,x1]);
  const coinLine=(x,y,n,dx=16)=>{for(let i=0;i<n;i++)A.coins.push({x:x+i*dx,y});};
  const coinArc=(x,n,dx,base,h)=>{for(let i=0;i<n;i++)A.coins.push({x:x+i*dx,y:base-Math.sin((i+.5)/n*Math.PI)*h});};
  const warpSec=Math.random()<.75?1+Math.floor(Math.random()*6):-1,portalSec=Math.random()<.6?2+Math.floor(Math.random()*5):-1,compassSec=Math.random()<.45?1+Math.floor(Math.random()*6):-1;
  A.portals=[];A.compasses=[];
  const itemSecs=[1,2,3,4,5,6,7].sort(()=>Math.random()-.5).slice(0,3);
  const hiddenSec=1+Math.floor(Math.random()*7);
  for(let i=0;i<8;i++){
    const s0=i*SECW,sc=A.scs[i],S=MOBSETS[mobKey(sc)]||MOBSETS.savanna,mat=MATS[sc.t]||'#B07040';
    const watery=['river','lake','beach','wetland','island'].includes(sc.t);
    if(i>0)A.flags.push({x:s0+20,i,done:false});
    A.npcs.push({x:s0+(i?78:150),look:randLook(),sec:i,said:false,face:-1});
    // ---- level design par blocs, difficulté croissante (monde = niveau atteint dans la partie, + lieu dans le pays)
    const d=lvl*0.8+i*0.28,spd=1+Math.min(.9,d*.1),flat=[];
    const gap=(gx,gw,water)=>{A.gaps.push({x:gx,w:gw,water:!!water});take(gx-24,gx+gw+24);};
    const bricksCol=(x,h)=>{for(let k=0;k<h;k++)A.solids.push({x,y:GY-(k+1)*BK,w:BK,h:BK,k:'brick',mat});};
    const C={
     coins:x=>{coinArc(x,6,18,GY-14,30);flat.push([x,x+110]);},
     qrow:x=>{const kinds=['q','brick','q','brick','q'],wb=i===warpSec?(Math.random()<.5?1:3):-1;kinds.forEach((k,n)=>A.solids.push(n===wb?{x:x+n*BK,y:GY-72,w:BK,h:BK,k:'warpq',mat,c:'warp',bump:0}:{x:x+n*BK,y:GY-72,w:BK,h:BK,k,mat,c:k==='q'?(n===2?'pow':'coin'):null,bump:0}));coinLine(x+4,GY-100,4,20);
       if(i===hiddenSec)A.solids.push({x:x+6*BK+20,y:GY-72,w:BK,h:BK,k:'hidden',mat,c:'heart',bump:0});flat.push([x-10,x+120]);},
     stairs:x=>{for(let k=0;k<4;k++)bricksCol(x+k*BK,k+1);for(let k=0;k<3;k++)bricksCol(x+(5+k)*BK,3-k);coinLine(x+3*BK,GY-4*BK-24,3,16);},
     stairsPit:x=>{const gw=Math.min(96,46+d*10);for(let k=0;k<4;k++)bricksCol(x+k*BK,k+1);gap(x+4*BK,gw);const x2=x+4*BK+gw;for(let k=0;k<4;k++)bricksCol(x2+k*BK,4-k);coinArc(x+3*BK,5,(gw+2*BK)/5,GY-4*BK-10,30);},
     pit:x=>{const gw=Math.min(104,52+d*9);gap(x+20,gw,watery);if(watery)A.movers.push({x:x+24,y:GY-4,w:52,x0:x+22,x1:x+20+gw-54,v:30,dir:1,water:1});coinArc(x+10,5,(gw+20)/5,GY-24,46);
       if(d>=2&&Math.random()<.6){const key=sc.n?'bat':pick(S.fl),[w,h]=mobDims(key);A.enemies.push({k:key,x:x+20+gw/2,y:GY-60,y0:GY-60,w,h,vx:-24*spd,fly:1,ph:Math.random()*6,alive:true,squash:0,beh:d>=1.5?'swoop':''});}},
     doublePit:x=>{const gw=Math.min(84,44+d*7);gap(x+10,gw);gap(x+10+gw+40,gw);coinArc(x,4,gw/4+4,GY-24,40);coinArc(x+gw+40,4,gw/4+4,GY-24,40);},
     float:x=>{A.planks.push({x,y:GY-58,w:72},{x:x+92,y:GY-100,w:72});coinLine(x+8,GY-70,4);coinLine(x+100,GY-112,4);flat.push([x,x+170]);},
     floatPit:x=>{const gw=150+Math.min(40,d*8);gap(x+10,gw,watery);[[30,-40],[82,-62],[134,-40]].forEach(([o,y],n)=>A.planks.push({x:x+o,y:GY+y,w:34,cr:d>=3&&n===1?1:0,y0:GY+y}));coinLine(x+36,GY-78,6,20);},
     crumble:x=>{const gw=140;gap(x+10,gw,watery);A.planks.push({x:x+26,y:GY-40,w:40,cr:1,y0:GY-40},{x:x+92,y:GY-56,w:40,cr:1,y0:GY-56});coinLine(x+30,GY-72,6,20);},
     mover:x=>{const gw=170;gap(x+10,gw,watery);A.movers.push({x:x+16,y:watery?GY-4:GY-34,w:52,x0:x+14,x1:x+10+gw-56,v:30+d*4,dir:1,water:watery?1:0});coinLine(x+40,GY-80,5,22);},
     vmover:x=>{bricksCol(x+64,6);bricksCol(x+64+BK,6);A.movers.push({x:x+12,y:GY-14,w:44,axis:'y',y0:GY-6*BK-6,y1:GY-14,v:34,dir:-1});coinLine(x+66,GY-6*BK-20,3,14);coinLine(x+100,GY-14,3,16);},
     tower:x=>{[[0,2],[1,3],[2,4],[3,2]].forEach(([n,h])=>{const px=x+n*72;bricksCol(px,h);bricksCol(px+BK,h);coinLine(px+4,GY-h*BK-16,2,14);if(n<3)gap(px+2*BK,72-2*BK);});},
     gauntlet:x=>{coinLine(x,GY-50,8,18);flat.push([x,x+150],[x,x+150],[x,x+150]);},
     coconut:x=>{A.drops.push({x:x+40,t:1+Math.random()*2,per:Math.max(1.3,2.6-d*.15)},{x:x+120,t:2+Math.random()*2,per:Math.max(1.3,2.6-d*.15)});coinLine(x+20,GY-12,6,20);flat.push([x,x+150]);},
     djembe:x=>{for(let n=0;n<3;n++)A.drums.push({x:x+n*44,n,hit:false});coinLine(x,GY-110,7,18);},
     high:x=>{A.drums.push({x,n:-1,hit:false,spring:1});A.planks.push({x:x+40,y:GY-140,w:96});coinLine(x+48,GY-152,5);
       if(itemSecs.includes(i)){const idx=itemSecs.indexOf(i);A.items.push({x:x+88,y:GY-166,idx,cc:co.c});}},
    };
    const CW={coins:110,qrow:150,stairs:160,stairsPit:260,pit:140,doublePit:230,float:175,floatPit:220,crumble:170,mover:200,vmover:130,tower:300,gauntlet:160,coconut:160,djembe:140,high:140};
    const POOL=[['coins',1,0],['qrow',1.4,0],['stairs',1,0],['float',1.2,0],['pit',1.2,0],['stairsPit',1.4,1],['mover',1.2,1],['gauntlet',1.3,1],['coconut',1.1,1.2],['floatPit',1.3,1.8],['doublePit',1.3,1.8],['crumble',1.2,2],['tower',1.1,2],['vmover',1,2.8]];
    const want=[];if(itemSecs.includes(i))want.push('high');if(i===3)want.push('djembe');if(i===warpSec)want.push('qrow');
    const nCh=i===0?2:d<1?2:3;
    while(want.length<nCh){const opts=POOL.filter(([k,,m])=>d>=m&&!want.includes(k)&&(i>0||m===0));let tot=opts.reduce((a,o)=>a+o[1]*(o[2]>0?1+Math.min(2,d*.4):1),0),r=Math.random()*tot,ch=opts[0][0];for(const o of opts){r-=o[1]*(o[2]>0?1+Math.min(2,d*.4):1);if(r<0){ch=o[0];break;}}want.push(ch);}
    want.sort(()=>Math.random()-.5);
    let cx=s0+(i===0?250:120);
    for(const f of want){const w=CW[f];if(cx+w>s0+SECW-24)continue;C[f](cx);cx+=w+30+Math.random()*30;}
    // ennemis : plus nombreux, plus rapides et plus variés avec la difficulté
    const okE=x=>!A.gaps.some(g=>x>g.x-34&&x<g.x+g.w+34)&&!A.solids.some(o=>o.k!=='ground'&&x+24>o.x&&x<o.x+o.w&&o.y+o.h>=GY-2)&&!A.drums.some(dr=>Math.abs(dr.x-x)<40);
    const nE=Math.min(5,1+Math.floor(d*.6))+(want.includes('gauntlet')?2:0)-(i===0?1:0);
    for(let k=0;k<nE;k++){let x=0,tries=0;do{const fs=flat.length&&Math.random()<.6?pick(flat):[s0+140,s0+SECW-30];x=fs[0]+Math.random()*(fs[1]-fs[0]);}while(!okE(x)&&tries++<14);if(!okE(x))continue;
      const behs=['walk'];if(d>=1)behs.push('hop');if(d>=1.5)behs.push('charge');if(d>=2)behs.push('spit');if(d>=2.5)behs.push('spiky');
      const beh=pick(behs),key=beh==='spiky'?'beetle':beh==='spit'?pick(['snake','scorpion','croc'].filter(k=>MOB[k]))||'snake':pick(S.wk.filter(w=>w!=='moto'&&w!=='croc'))||'goat',[w,h]=mobDims(key);
      A.enemies.push({k:key,x,y:GY,w,h,vx:beh==='spit'?0:-(28+Math.random()*18)*spd,vy:0,alive:true,squash:0,heard:false,beh,spiky:beh==='spiky',t:Math.random()*2,spd});}
    if(Math.random()<.3+d*.1){const key=sc.n?'bat':pick(S.fl),[w,h]=mobDims(key);A.enemies.push({k:key,x:s0+260+Math.random()*300,y:GY-70,y0:GY-70,w,h,vx:-26*spd,fly:1,ph:Math.random()*6,alive:true,squash:0,heard:false,beh:d>=1.5?'swoop':''});}
    if(Math.random()<.5)A.pows.push({x:s0+560,y:GY-40,k:pick(['magnet','shield','x2','heart','wings','speed'])});
    if(A.tods[i]==='night'||sc.n)for(let k=0;k<4;k++)A.lanterns.push({x:s0+60+k*160});
    const okX=x=>!A.gaps.some(g=>x>g.x-40&&x<g.x+g.w+40);
    if(i===mountSec&&MOUNTS[sc.t]&&Math.random()<.85){let x=s0+220;for(let k=0;k<6&&!okX(x);k++)x+=60;if(okX(x))A.mounts.push({k:MOUNTS[sc.t],x,face:-1});}
    if(i===portalSec){let x=s0+600;for(let k=0;k<5&&!okX(x);k++)x-=40;if(okX(x))A.portals.push({x,co:pickCountry(co),s:1});}
    if(i===compassSec)A.compasses.push({x:s0+330,y:GY-118});
    if(i===gongSec){let x=s0+420;for(let k=0;k<6&&!okX(x);k++)x+=50;if(okX(x))A.gongs.push({x,used:false});}
    coinLine(s0+40,GY-12,4);
  }
  // fin : deux portes vers deux pays
  const e0=8*SECW;A.boss=advBoss(A,e0);const d0=e0+520;A.planks.push({x:d0+290,y:GY-74,w:100});
  const a=pickCountry(co);let b=pickCountry(co),tr2=0;while((b===a||b.r===a.r)&&tr2++<20)b=pickCountry(co);
  A.doors.push({x:d0+190,y:GY,co:a},{x:d0+336,y:GY-74,co:b});
  // sol découpé par les trous
  let x=-200;for(const g of [...A.gaps].sort((p,q)=>p.x-q.x)){A.solids.push({x,y:GY,w:g.x-x,h:80,k:'ground'});x=g.x+g.w;}A.solids.push({x,y:GY,w:A.LW+400-x,h:80,k:'ground'});
  return A;
}
function newAdv(co,keep){
  const prev=keep?G:null;
  G={mode:'adv',t:0,dist:0,lives:prev?prev.lives:3,score:prev?prev.score:0,cauris:prev?prev.cauris:0,combo:0,maxCombo:prev?prev.maxCombo:0,mult:1,hit:0,bounces:0,itemsGot:prev?prev.itemsGot:0,events:0,misDone:[],mis:[],
    p:{x:40,y:GY,vx:0,vy:0,ground:true,jumps:0,inv:0,coyote:0,buffer:0,ph:0,spin:0,face:1,say:null,sayT:0,slide:0},
    pits:[],texts:[],parts:[],pw:prev?{...prev.pw}:{magnet:0,x2:0,slow:0,fever:0,shield:0,wings:0,giant:0,speed:0},bossWins:prev?prev.bossWins:0,prevSc:null,fade:0,wipe:prev?.5:0,pop:null,evBan:null,ev:null,
    cset:prev?prev.cset:new Set(),visited:prev?prev.visited:[],newFound:prev?prev.newFound:[],shake:0,timeAcc:0,ended:false,layerT:0,ready:0,dlg:null,sec:0,cp:40,co,
    totalT:prev?prev.totalT:0,levelNo:prev?(prev.levelNo||0)+1:0,cmile:prev?prev.cmile:0};
  setTimeout(()=>{if(G&&G.mode==='adv'&&G.co===co&&!G.evBan)G.evBan={t:0,txt:'MONDE '+(G.levelNo+1)+(G.levelNo>=2?' · ÇA SE CORSE !':'')};},1200);
  G.A=buildLevel(co,G.levelNo);if(co.bonus)setTimeout(()=>{if(G&&G.mode==='adv'&&G.co===co){G.evBan={t:0,txt:co.c==='sol'?'ARMURE SOLAIRE ! GARDE A POUR PLANER':'PAYS BONUS : '+asc(co.n.toUpperCase())};sfx('fanfare');}},2300);G.pits=G.A.gaps;G.sc=G.A.scs[0];G.boss=G.A.boss;G.wx=G.A.wx;
  if(G.A.amb==='night')setTimeout(()=>{if(G&&G.mode==='adv'&&!G.evBan)G.evBan={t:0,txt:'MONDE DE NUIT : SUIS LES LANTERNES'};},2300);G.pop={t:0,co,place:G.sc.p};if(G.sc.safari)setTimeout(()=>{if(G&&G.mode==='adv'&&G.co===co)G.evBan={t:0,txt:'MODE SAFARI ! OUVRE LES YEUX'};},4200);
  const st=stOf(co.c);if(!st.v){G.newFound.push(co.c);setTimeout(()=>{if(G&&G.mode==='adv')floatText(G.p.x-G.dist,G.p.y-62,'NOUVEAU TAMPON !','#58f898');},600);}st.v++;st.pl|=1<<G.A.zi[0];G.cset.add(co.c);G.visited.push(co.c);persist();
  AU.layers=2;auMood('normal');auPlay(co,true,G.A.zi[0],G.sc);if(keep)auStinger(co);
}
function startAdv(){if(!SAVE.tutoAdv){SAVE.tutoAdv=1;persist();openTuto('adv',startAdv);return;}LASTMODE='adv';setPadMode(true);INPUT.left=INPUT.right=INPUT.run=false;auResume();const open=COUNTRIES.filter(c=>landOpen(c)),unseen=open.filter(c=>!stOf(c.c).v);newAdv(pick(unseen.length?unseen:open),false);paused=false;show('play');}
// ---------- collisions ----------
const PW=12,PH=26;
function solidHit(x0,y0,x1,y1){for(const s of G.A.solids){if(s.k==='hidden'||s.broken||(s.k==='gate'&&!s.closed))continue;if(x1>s.x&&x0<s.x+s.w&&y1>s.y&&y0<s.y+s.h)return s;}return null;}
function updateAdv(dt){
  if(G.warp){updWarp(dt);G.t+=dt;return;}
  const A=G.A,p=G.p;G.t+=dt;G.totalT+=dt;G.layerT+=dt;if(G.fade>0)G.fade-=dt;if(G.wipe>0)G.wipe-=dt;
  if(G.pop){G.pop.t+=dt;if(G.pop.t>2.2)G.pop=null;}if(G.evBan){G.evBan.t+=dt;if(G.evBan.t>2.6)G.evBan=null;}
  for(const k of PWK)if(G.pw[k]>0){G.pw[k]-=dt;if(G.pw[k]<=0){G.pw[k]=0;if(k==='afrika')endAfrika();floatText(p.x-G.dist,p.y-50,'FIN : '+POW[k][1]);}}
  if(G.pw.afrika>0)afrikaTick(p.x-G.dist,p.y);
  if(G.partyT>0){G.partyT-=dt;if(G.partyT<=0)auMood('normal');}
  if(G.cauriRain>0&&Math.random()<.5){G.cauriRain--;A.coins.push({x:p.x+rnd(-140,240),y:-10,fall:1,vy:rnd(70,120)});}
  tickWeather(dt,G.partyT>0?null:G.wx);
  if(p.mount){p.mount.t-=dt;if(p.mount.t<=0){floatText(p.x-G.dist,p.y-60,'MERCI '+MOUNTNM[p.mount.k]+' !','#f8b800');puff(p.x-G.dist,p.y,10);sfx(MOUNTSND[p.mount.k]);p.mount=null;}}
  AU.layers=G.layerT<1.5?2:3;
  G.timeAcc+=dt;if(G.timeAcc>=2){stOf(G.co.c).t+=G.timeAcc;G.timeAcc=0;persist();}
  // déplacements
  const dir=(INPUT.right?1:0)-(INPUT.left?1:0),maxV=(p.mount?(p.mount.k==='moto'?250:205):INPUT.run?168:108)*(G.pw.speed>0?1.45:1),acc=(p.ground?760:460)*(p.mount||G.pw.speed>0?1.4:1);
  if(dir){p.vx+=dir*acc*dt;p.face=dir;}else{const f=(p.ground?950:200)*dt;p.vx=Math.abs(p.vx)<=f?0:p.vx-Math.sign(p.vx)*f;}
  p.vx=clamp(p.vx,-maxV,maxV);
  p.buffer-=dt;p.coyote-=dt;if(p.inv>0)p.inv-=dt;if(p.spin>0)p.spin-=dt*1.6;if(p.sayT>0)p.sayT-=dt;
  if(INPUT.jump){INPUT.jump=false;p.buffer=.14;}if(INPUT.down){INPUT.down=false;if(!p.ground)p.vy=Math.max(p.vy,380);}
  if(p.buffer>0){if(p.ground||p.coyote>0){p.vy=(p.mount?-470:-395)-Math.abs(p.vx)*.2;p.ground=false;p.coyote=0;p.jumps=1;p.buffer=0;sfx('jump');puff(p.x-G.dist,p.y,5);}else if(p.jumps<2||G.pw.wings>0){p.vy=-320;p.jumps=2;if(G.pw.wings>0)for(let k=0;k<5;k++)G.parts.push({x:p.x-G.dist+rnd(-8,8),y:p.y-6,vx:rnd(-40,40),vy:rnd(20,60),life:.5,col:'#fcfcfc'});p.buffer=0;sfx('jump2');}}
  if(!INPUT.jumpHeld&&p.vy<-170)p.vy=-170;
  if(canGlide()&&INPUT.jumpHeld&&p.vy>70&&!p.ground){p.vy=70;if(Math.random()<.5)G.parts.push({x:p.x-G.dist-p.face*8,y:p.y-14,vx:-p.face*30,vy:rnd(-10,10),life:.4,col:pick(['#f8b800','#3cbcfc','#fc5a30'])});}
  // axe X
  let nx=p.x+p.vx*dt;const hit=solidHit(nx-PW/2,p.y-PH,nx+PW/2,p.y-1);
  if(hit){nx=p.vx>0?hit.x-PW/2-.01:hit.x+hit.w+PW/2+.01;p.vx=0;}p.x=clamp(nx,10,A.LW-10);
  // axe Y
  const prevY=p.y;p.vy=Math.min(p.vy+1150*dt,640);let ny=p.y+p.vy*dt,landed=false;
  if(p.vy<0){const hb=solidHit(p.x-PW/2+2,ny-PH,p.x+PW/2-2,ny-PH+2);let hid=null;for(const s of A.solids)if(s.k==='hidden'&&p.x>s.x-2&&p.x<s.x+s.w+2&&ny-PH<s.y+s.h&&prevY-PH>=s.y+s.h-2)hid=s;
    const hb2=hb||hid;if(hb2){ny=hb2.y+hb2.h+PH;p.vy=0;bumpBlock(hb2);}}
  else{const hs=solidHit(p.x-PW/2+1,prevY-2,p.x+PW/2-1,ny);if(hs&&prevY<=hs.y+1){ny=hs.y;landed=true;}
    for(const pl of [...A.planks,...A.movers])if(!pl.gone&&p.x>pl.x-4&&p.x<pl.x+pl.w+4&&prevY<=pl.y+1&&ny>=pl.y){ny=pl.y;landed=true;if(pl.dir&&pl.axis!=='y')p.x+=pl.v*pl.dir*dt;if(pl.cr&&!pl.crT){pl.crT=.5;sfx('click');}}}
  p.y=ny;
  if(landed){if(!p.ground){if(p.vy>250)puff(p.x-G.dist,p.y,4);sfx('step');}p.ground=true;p.vy=0;p.jumps=0;}else{if(p.ground)p.coyote=.09;p.ground=false;}
  if(p.ground&&Math.abs(p.vx)>10){const before=Math.floor(p.ph/2.6);p.ph+=dt*Math.abs(p.vx)/8;if(Math.floor(p.ph/2.6)!==before){AU.stepF={desert:500,oasis:500,beach:450,island:450,city:2400,souk:1800,medina:1800,mountain:1500,highland:900}[G.sc.t]||900;sfx('step');}}
  // chute
  if(p.y>HH+40){const g=A.gaps.find(g=>p.x>g.x-10&&p.x<g.x+g.w+10);sfx(g&&g.water?'splash':'hit');hurtAdv(true);}
  // pirogues
  for(const m of A.movers){if(m.axis==='y'){m.y+=m.v*m.dir*dt;if(m.y<m.y0){m.y=m.y0;m.dir=1;}if(m.y>m.y1){m.y=m.y1;m.dir=-1;}continue;}m.x+=m.v*m.dir*dt;if(m.x>m.x1){m.x=m.x1;m.dir=-1;}if(m.x<m.x0){m.x=m.x0;m.dir=1;}}
  // planches qui s'effritent (reviennent après 3 s)
  for(const pl of A.planks){if(pl.crT>0){pl.crT-=dt;if(pl.crT<=0){pl.gone=3;pl.crT=0;A.falls.push({x:pl.x,y:pl.y,w:pl.w,vy:0});sfx('bump');}}else if(pl.gone>0){pl.gone-=dt;if(pl.gone<=0)pl.gone=0;}}
  for(const f of A.falls){f.vy+=900*dt;f.y+=f.vy*dt;}A.falls=A.falls.filter(f=>f.y<HH+40);
  // noix de coco qui tombent des palmiers
  for(const dr of A.drops){if(Math.abs(dr.x-p.x)>W)continue;dr.t-=dt;if(dr.t<=0){dr.t=dr.per;A.shots.push({x:dr.x,y:-6,vx:0,vy:40,g:1,k:'nut',warn:.6});sfx('blip');}}
  // projectiles
  for(const q of A.shots){if(q.warn>0){q.warn-=dt;continue;}q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.g)q.vy+=520*dt;q.life=(q.life??3)-dt;
    if(q.y>GY-3||q.life<=0||(!q.g&&solidHit(q.x-2,q.y-2,q.x+2,q.y+2))){q.dead=1;if(q.k==='nut')puff(q.x-G.dist,GY,4);continue;}
    if(Math.abs(q.x-p.x)<PW/2+3&&q.y>p.y-PH&&q.y<p.y+2){q.dead=1;hurtAdv(false);}}
  A.shots=A.shots.filter(q=>!q.dead);
  // section courante
  const sec=clamp(Math.floor(p.x/SECW),0,7);
  if(sec!==G.sec){const ptod=A.tods[G.sec];G.sec=sec;G.prevSc=G.sc;G.fade=.7;G.sc=A.scs[sec];if(A.tods[sec]!==ptod){G.evBan={t:0,txt:A.tods[sec]==='dusk'?'LE SOLEIL SE COUCHE SUR '+asc(G.co.n.toUpperCase()):'LA NUIT TOMBE : SUIS LES LANTERNES'};setTimeout(()=>sfx(A.tods[sec]==='night'?'call':'cheer'),300);}G.pop={t:0,co:G.co,place:G.sc.p};if(G.sc.safari&&!G.evBan)G.evBan={t:0,txt:'MODE SAFARI ! OUVRE LES YEUX'};const st=stOf(G.co.c);st.pl|=1<<A.zi[sec];persist();auPlay(G.co,false,A.zi[sec],G.sc);sfx('zone');}
  // drapeaux de contrôle
  for(const f of A.flags)if(!f.done&&p.x>f.x){f.done=true;G.cp=f.x+10;sfx('checkpoint');floatText(f.x-G.dist,GY-96,'CONTROLE !','#58f898');}
  // PNJ
  G.dlg=null;for(const n of A.npcs){const d=p.x-n.x;n.face=d>0?1:-1;if(Math.abs(d)<46){const ch=G.co.ch[A.zi[n.sec]];if(!n.said){n.said=true;n.t=0;sfx('blip');}n.t+=dt;G.dlg={n,ch,t:n.t};if(Math.floor(n.t*40)%3===0&&n.t*45<ch.txt.length)sfx('blip');}}
  // tambours
  for(const d of A.drums){const top=GY-mobDims('drum')[1];if(p.vy>0&&p.x>d.x-4&&p.x<d.x+mobDims('drum')[0]+4&&prevY<=top+4&&p.y>=top){p.y=top;p.vy=d.spring?-610:-520;p.jumps=1;
      if(AU.ctx&&AU.ctx.state==='running'){drum('dj',d.n===0?'b':d.n===1?'t':'s',AU.ctx.currentTime);drum('tk','u',AU.ctx.currentTime+.05);}
      if(!d.spring&&!d.hit){d.hit=true;A.djHit++;floatText(d.x-G.dist+6,top-14,['DOUM','TAK','PA'][d.n],'#f8b800');
        if(A.drums.filter(x=>!x.spring&&x.hit).length%3===0&&A.drums.filter(x=>!x.spring).every(x=>x.hit)&&!A.djDone){A.djDone=true;G.score+=800;G.evBan={t:0,txt:'DJEMBES MUSICAUX ! +800'};sfx('win');for(let k=0;k<12;k++)A.coins.push({x:d.x-60+k*14,y:GY-150-Math.random()*40});}}}}
  // pièces
  const mag=G.pw.magnet>0;
  for(const c of A.coins){if(c.got)continue;let dx=c.x-p.x,dy=c.y-(p.y-14);if(mag&&Math.abs(dx)<110&&Math.abs(dy)<110){c.x-=dx*dt*7;c.y-=dy*dt*7;dx=c.x-p.x;dy=c.y-(p.y-14);}if(c.fall){c.y+=c.vy*dt;if(c.y>GY-8){c.y=GY-8;c.fall=0;}}if(c.pop){c.y+=c.vy*dt;c.vy+=600*dt;if(c.vy>0){c.got=true;getCoin(c.x-G.dist,c.y);}continue;}const big=p.mount||G.pw.giant>0;if(Math.abs(dx)<(big?20:15)&&c.y>p.y-(big?52:36)&&c.y<p.y+8){c.got=true;getCoin(c.x-G.dist,c.y);}}
  for(const it of A.items)if(!it.got&&Math.abs(it.x-p.x)<14&&Math.abs(it.y-(p.y-14))<22){it.got=true;getItem({cc:it.cc,idx:it.idx,y:it.y},it.x-G.dist);}
  for(const w of A.pows)if(!w.got&&Math.abs(w.x-p.x)<14&&Math.abs(w.y-(p.y-14))<20){w.got=true;getPow(w.k,w.x-G.dist,w.y);}
  // ennemis
  for(const e of A.enemies){
    if(!e.alive){if(e.squash>0)e.squash-=dt;continue;}
    const sx=e.x-G.dist;if(sx>-40&&sx<W+20&&!e.heard){e.heard=true;const s=MOBSND[e.k];if(s)sfx(s);}
    if(Math.abs(e.x-p.x)>W)continue;
    const ecx=e.x+e.w/2,toP=p.x-ecx;e.t=(e.t||0)+dt;
    if(e.fly){e.ph+=dt;e.x+=e.vx*dt;
      if(e.beh==='swoop'){if(!e.sw&&Math.abs(toP)<70&&p.y>e.y0+30&&e.t>1.5){e.sw=1;e.t=0;sfx(MOBSND[e.k]||'screech');}
        if(e.sw===1){e.y+=(Math.min(GY-14,p.y-12)-e.y)*dt*3.2;if(e.t>.75){e.sw=2;e.t=0;}}else if(e.sw===2){e.y+=(e.y0-e.y)*dt*2.5;if(e.t>1){e.sw=0;e.t=0;}}else e.y=e.y0+Math.sin(e.ph*2)*16;}
      else e.y=e.y0+Math.sin(e.ph*2)*16;
      if(Math.abs(e.x-(e.x0??(e.x0=e.x)))>90)e.vx*=-1;}
    else if(e.beh==='spit'){e.face=toP>0?1:-1;e.vx=e.face*.001;if(Math.abs(toP)<W*.8&&e.t>2.4/(e.spd||1)){e.t=0;e.spitT=.35;}
      if(e.spitT>0){e.spitT-=dt;if(e.spitT<=0){A.shots.push({x:ecx+e.face*e.w/2,y:e.y-e.h*.6,vx:e.face*(95+30*(e.spd||1)),vy:0,k:'spit',life:3});sfx('hiss');}}}
    else if(e.vx){let v=e.vx;
      if(e.beh==='charge'){if(!e.ch&&Math.abs(toP)<130&&Math.sign(toP)===Math.sign(e.vx)&&Math.abs(p.y-e.y)<30&&e.t>1){e.ch=.45;e.t=0;sfx(MOBSND[e.k]||'grunt');}
        if(e.ch>0){e.ch-=dt;v=0;if(e.ch<=0)e.ch=-.9;}else if(e.ch<0){e.ch+=dt;v=e.vx*2.8;if(e.ch>=0)e.ch=0;}}
      const nx=e.x+v*dt,ahead=e.vx<0?nx:nx+e.w,onGround=!A.gaps.some(g=>ahead>g.x&&ahead<g.x+g.w),wall=solidHit(nx,GY-e.h+2,nx+e.w,GY-2);if(!onGround||wall){e.vx*=-1;if(e.ch<0)e.ch=0;}else e.x=nx;
      if(e.beh==='hop'){e.jvy=(e.jvy||0)+900*dt;e.jy=Math.min(0,(e.jy||0)+e.jvy*dt);if(e.jy===0){e.jvy=0;if(e.t>1.3){e.t=Math.random()*.4;e.jvy=-330;}}e.y=GY+e.jy;}}
    const ex0=e.x,ex1=e.x+e.w,ey0=e.fly?e.y-e.h/2:e.y-e.h,ey1=e.fly?e.y+e.h/2:e.y;
    if(p.x+PW/2>ex0+2&&p.x-PW/2<ex1-2&&p.y>ey0+2&&p.y-PH<ey1){
      if(p.vy>0&&prevY<=ey0+7&&!(e.spiky&&!(G.pw.fever>0||G.pw.giant>0||p.mount))){e.alive=false;e.squash=.5;p.vy=INPUT.jumpHeld?-420:-300;p.jumps=1;G.combo++;G.bounces++;const pts=100*Math.min(8,G.combo);G.score+=pts;floatText(ex0-G.dist+e.w/2,ey0-6,String(pts));sfx('stomp');}
      else if(G.pw.fever>0||G.pw.giant>0||p.mount){e.alive=false;e.squash=.5;G.score+=100;floatText(ex0-G.dist,ey0-6,'BAM');sfx('stomp');}
      else hurtAdv(false);}
  }
  // blocs qui rebondissent
  for(const s of A.solids)if(s.bump>0)s.bump-=dt;
  // montures
  for(const m of A.mounts){if(m.taken)continue;const [mw]=mobDims(m.k);if(!p.mount&&Math.abs(p.x-(m.x+mw/2))<mw/2+4&&p.y>GY-30){m.taken=true;p.mount={k:m.k,t:15};sfx(MOUNTSND[m.k]);sfx('powup');G.evBan={t:0,txt:'EN SELLE : '+MOUNTNM[m.k]+' !'};}}
  // grand tam-tam : la fête du village
  for(const g of A.gongs)if(!g.used&&Math.abs(p.x-g.x)<16&&p.y>GY-60){g.used=true;sfx('gong');G.partyT=9;G.cauriRain=30;auMood('sped');G.evBan={t:0,txt:'FÊTE AU VILLAGE ! PLUIE DE CAURIS'};G.shake=.2;}
  // boss
  if(G.boss)updBoss(dt,prevY);
  // portails de voyage (cachés, ouverts par une brique ou par la boussole)
  for(const pt of A.portals){if(pt.s<1)pt.s=Math.min(1,pt.s+dt*1.6);const sx=pt.x-G.dist;if(!pt.hum&&sx<W&&sx>-40){pt.hum=1;sfx('portal');}
    if(pt.s>=1&&Math.abs(p.x-pt.x)<12&&p.y>GY-70){G.score+=500;floatText(p.x-G.dist,p.y-50,'+500','#f8b800');startWarp(pt.co,pt.x-G.dist,GY-42,()=>newAdv(pt.co,true));return;}}
  for(const cp of A.compasses)if(!cp.got&&Math.abs(cp.x-p.x)<14&&Math.abs(cp.y-(p.y-14))<22){cp.got=1;sfx('item');floatText(cp.x-G.dist,cp.y-14,'BOUSSOLE MAGIQUE !','#3cbcfc');openPortal(p.x+(p.face||1)*90);}
  // portes
  for(const d of A.doors)if(Math.abs(p.x-(d.x+12))<10&&p.y>d.y-30&&p.y<=d.y+1){sfx('door');G.score+=1000;floatText(p.x-G.dist,p.y-50,'+1000','#f8b800');startWarp(d.co,p.x-G.dist,p.y-16,()=>newAdv(d.co,true));return;}
  const fight=G.boss&&(G.boss.st==='intro'||G.boss.st==='act');G.dist+= ((fight?A.ax0-20:clamp(p.x-150,0,A.LW-W))-G.dist)*Math.min(1,dt*(fight?4:8));
  if(G.parts.length>1200)G.parts.splice(0,G.parts.length-1200);for(const q of G.parts){q.life-=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.g)q.vy+=500*dt;}G.parts=G.parts.filter(q=>q.life>0);
  for(const tx of G.texts){tx.t-=dt;tx.y-=22*dt;}G.texts=G.texts.filter(tx=>tx.t>0);
  if(G.shake>0)G.shake-=dt;
  if(p.ground)G.combo=0;
}
function openPortal(x){const A=G.A;x=clamp(x,60,A.LW-60);for(const g of A.gaps)if(x>g.x-30&&x<g.x+g.w+30)x=g.x+g.w+40;const co=pickCountry(G.co);A.portals.push({x,co,s:0});sfx('portal');setTimeout(()=>sfx('warpout'),150);G.shake=.2;G.evBan={t:0,txt:'PORTAIL VERS '+asc(co.n.toUpperCase())+' !'};for(let i=0;i<20;i++)G.parts.push({x:x-G.dist,y:GY-40,vx:rnd(-120,120),vy:rnd(-160,40),life:.7,col:pick(flagCols(co.c).concat(['#fcfcfc']))});}
function bumpBlock(s){
  s.bump=.15;
  if(s.k==='q'||s.k==='hidden'||s.k==='warpq'){const c=s.c;s.k='used';
    if(c==='warp'){openPortal(s.x+s.w/2+60);return;}
    if(c==='coin'){G.A.coins.push({x:s.x+s.w/2,y:s.y-10,pop:1,vy:-260});sfx('blockcoin');}
    else if(c==='heart'){G.A.pows.push({x:s.x+s.w/2,y:s.y-16,k:'heart'});sfx('powup');floatText(s.x-G.dist,s.y-20,'BLOC SECRET !','#58f898');}
    else{G.A.pows.push({x:s.x+s.w/2,y:s.y-16,k:Math.random()<.12?'afrika':pick(['magnet','x2','shield','fever','heart'])});sfx('powup');}}
  else if(s.k==='brick'){s.broken=true;sfx('stomp');G.score+=50;for(let i=0;i<8;i++)G.parts.push({x:s.x-G.dist+9,y:s.y+9,vx:rnd(-80,80),vy:rnd(-220,-60),life:.8,col:s.mat,s:3,g:1});}
  else sfx('bump');
}
function hurtAdv(fell){
  const p=G.p;if(G.ended)return;
  if(!fell&&(p.inv>0||G.pw.fever>0))return;
  if(!fell&&(G.pw.giant>0))return;
  if(!fell&&G.pw.shield){G.pw.shield=0;p.inv=1;sfx('power');return;}
  if(!fell&&p.mount){floatText(p.x-G.dist,p.y-50,'TA MONTURE S\'ENFUIT !','#e40058');sfx(MOUNTSND[p.mount.k]);p.mount=null;p.inv=1.2;p.vy=-300;return;}
  if(fell)p.mount=null;
  G.lives--;G.hit++;p.inv=2;G.shake=.3;sfx('hit');auMood('slowed',2200);say(pick(HURT));
  if(fell){p.x=G.cp;p.y=GY-40;p.vx=0;p.vy=0;}else{p.vx=-p.face*140;p.vy=-220;}
  if(G.lives<=0)endRun();
}
// ---------- rendu ----------
function renderAdv(){
  const A=G.A,t=G.t,sc=G.sc;ctx.setTransform(RS,0,0,RS,0,0);ctx.save();if(G.shake>0)ctx.translate(Math.round(rnd(-3,3)*G.shake*3),0);
  const labels=[];
  if(G.fade>0&&G.prevSc){drawBG(G.prevSc,[]);ctx.globalAlpha=clamp(1-G.fade/.7,0,1);drawBG(sc,labels);ctx.globalAlpha=1;}else drawBG(sc,labels);
  for(const g of A.gaps){if(!g.water)continue;const x=g.x-G.dist;R(ctx,x,GY+6,g.w,HH-GY,'#0058f8');for(let k=0;k<g.w;k+=10)R(ctx,x+k+((t*20+k)%10),GY+6+(k%3),6,1.5,'#3cbcfc');}
  for(const f of A.flags){const x=f.x-G.dist;if(x>-60&&x<W+20)drawPole(ctx,sc,x,t);}
  for(const l of A.lanterns){const x=l.x-G.dist;if(x<-20||x>W+20)continue;R(ctx,x,GY-46,3,46,'#5c3418');R(ctx,x-5,GY-50,13,3,'#3c2010');R(ctx,x-4,GY-47,11,11,'#3c2010');R(ctx,x-2,GY-45,7,7,Math.floor(t*5+l.x)%7?'#f8d878':'#f8b800');}
  for(const g of A.gongs){const x=g.x-G.dist;if(x<-40||x>W+40)continue;R(ctx,x-22,GY-70,4,70,'#5c3418');R(ctx,x+18,GY-70,4,70,'#5c3418');R(ctx,x-24,GY-74,48,5,'#8c5028');
    const sw=g.used?Math.sin(t*12)*2:0;C(ctx,x+sw,GY-42,17,'#ac7c00');C(ctx,x+sw,GY-42,14,g.used?'#f8d878':'#f8b800');C(ctx,x+sw,GY-42,5,'#ac7c00');if(!g.used&&Math.floor(t*3)%2)txt('TAM-TAM',(x)*RS,(GY-92)*RS,'#f8b800','center');}
  for(const pl of A.planks){if(pl.gone)continue;const x=pl.x-G.dist+(pl.crT>0?Math.sin(G.t*60):0);if(x>W||x+pl.w<0)continue;R(ctx,x,pl.y,pl.w,6,'#8b5a2b');R(ctx,x,pl.y,pl.w,2,'#c48a4a');patFill(ctx,'kente',['#f8b800','#e40058','#00a800'],x+4,pl.y+6,pl.w-8,3);}
  for(const pl of A.planks)if(pl.cr&&!pl.gone){const x=pl.x-G.dist;if(x<W&&x+pl.w>0)for(let k=2;k<pl.w-2;k+=8)R(ctx,x+k,pl.y+1,2,1,'#3c2010');}
  for(const f of A.falls){const x=f.x-G.dist;R(ctx,x,f.y,f.w/2-1,6,'#8b5a2b');R(ctx,x+f.w/2+1,f.y+2,f.w/2-1,6,'#8b5a2b');}
  for(const m of A.movers){const x=m.x-G.dist;P(ctx,[x-4,m.y,x+m.w+4,m.y,x+m.w-4,m.y+8,x+4,m.y+8],'#8c5028');R(ctx,x,m.y,m.w,2,flagCols(G.co.c)[0]);R(ctx,x+6,m.y+3,m.w-12,1.5,flagCols(G.co.c)[1]);}
  for(const d of A.doors){const x=d.x+12-G.dist;if(x<-60||x>W+60)continue;drawPortalGate(ctx,x,d.y,d.co,t,.7,G.boss&&G.boss.st!=='gone'&&G.boss.st!=='dying');}
  for(const pt of A.portals){const x=pt.x-G.dist;if(x<-60||x>W+60)continue;drawPortalGate(ctx,x,GY,pt.co,t,pt.s*.8);}
  for(const cp of A.compasses){if(cp.got)continue;const x=cp.x-G.dist,by=cp.y+Math.sin(t*3)*3;C(ctx,x,by,13,'rgba(60,188,252,.45)');emoji(ctx,'🧭',x,by,18);}
  for(const it of A.items){if(it.got)continue;const x=it.x-G.dist,by=it.y+Math.round(Math.sin(t*3)*3);C(ctx,x,by,15,'rgba(248,216,120,.45)');emoji(ctx,BY[it.cc].items[it.idx][0],x,by,22);}
  for(const w of A.pows){if(w.got)continue;const x=w.x-G.dist,by=w.y+Math.round(Math.sin(t*4)*2);powIcon(ctx,w.k,x,by,t);}
  ctx.restore();ctx.setTransform(1,0,0,1,0,0);
  if(sc.s&&!sc.n)drawDusk();
  if(sc.n){const L=[[(G.p.x-G.dist)*RS,(G.p.y-16)*RS,G.pw.giant>0?84:64]];for(const l of A.lanterns)L.push([(l.x-G.dist)*RS,(GY-42)*RS,40]);for(const n of A.npcs)L.push([(n.x-G.dist)*RS,(GY-16)*RS,26]);for(const g of A.gongs)L.push([(g.x-G.dist)*RS,(GY-42)*RS,30]);
    if(G.boss&&G.boss.st!=='wait'&&G.boss.st!=='gone')L.push([(G.boss.x+G.boss.w/2-G.dist)*RS,(G.boss.y-G.boss.h/2)*RS,50]);drawNight(sc,G.dist,t,L);drawFireflies(t);}
  // passe native
  for(const s of A.solids){if(s.k==='ground'||s.k==='hidden'||s.broken)continue;const x=(s.x-G.dist)*RS;if(x<-20||x>NW+10)continue;const bc=blockCanvas(s.k==='q'||s.k==='warpq'?s.k:s.k==='used'?'used':'brick',s.mat);ctx.drawImage(bc,Math.round(x),Math.round(s.y*RS-(s.bump>0?3:0)));if((s.k==='q'||s.k==='warpq')&&Math.floor(t*3)%2)R(ctx,Math.round(x)+2,Math.round(s.y*RS)+2,2,2,'#fcfcfc');}
  for(const d of A.drums){const x=(d.x-G.dist)*RS;if(x<-20||x>NW+10)continue;const mc=mobCanvas('drum',0);ctx.drawImage(mc,Math.round(x),Math.round(GY*RS)-mc.height+1);if(d.hit||d.spring){ctx.fillStyle=d.spring?'#58f898':'#f8b800';ctx.fillRect(Math.round(x)+mc.width/2-1,Math.round(GY*RS)-mc.height-5+(Math.floor(t*4)%2),3,3);}}
  for(const c of A.coins){if(c.got)continue;const x=(c.x-G.dist)*RS;if(x<-10||x>NW+10)continue;drawCauriPx(ctx,x,c.y*RS,t,c.x);}
  for(const e of A.enemies){const x=(e.x-G.dist)*RS;if(x<-40||x>NW+20)continue;if(!e.alive&&e.squash<=0)continue;const m=MOB[e.k],mc=mobCanvas(e.k,e.alive?Math.floor(t*(e.fly?6:6)):0);
    if(e.alive&&!e.fly){ctx.fillStyle='rgba(0,0,0,.5)';ctx.fillRect(Math.round(x)+1,Math.round(GY*RS),mc.width-2,2);ctx.fillRect(Math.round(x)+3,Math.round(GY*RS)+2,mc.width-6,1);}
    ctx.save();const yb=e.fly?e.y*RS+mc.height/2:e.y*RS+1;ctx.translate(Math.round(x)+(e.vx>0?mc.width:0),Math.round(yb));ctx.scale(e.vx>0?-1:1,e.alive?1:.35);ctx.drawImage(mc,0,-mc.height);ctx.restore();
    if(e.alive&&e.spiky){for(let k=0;k<4;k++){const sx=Math.round(x)+3+k*(mc.width-6)/3,sy=Math.round(yb)-mc.height;P(ctx,[sx-2,sy+1,sx,sy-4,sx+2,sy+1],'#fcfcfc');}}
    if(e.alive&&(e.ch>0||e.spitT>0)&&Math.floor(t*10)%2)txt('!',Math.round(x+mc.width/2),Math.round(yb)-mc.height-12,'#e40058','center');
    if(e.alive&&e.fly&&e.sw===1)txt('!',Math.round(x+mc.width/2),Math.round(yb)-mc.height-12,'#e40058','center');}
  for(const q of A.shots){const x=(q.x-G.dist)*RS,y=q.y*RS;if(x<-10||x>NW+10)continue;
    if(q.warn>0){if(Math.floor(t*12)%2)R(ctx,Math.round(x)-4,Math.round(GY*RS)-2,8,2,'#000000');continue;}
    if(q.k==='nut'){R(ctx,Math.round(x)-3,Math.round(y)-3,6,6,'#5c3010');R(ctx,Math.round(x)-2,Math.round(y)-2,2,2,'#b07040');}
    else{R(ctx,Math.round(x)-2,Math.round(y)-2,4,4,'#58f898');R(ctx,Math.round(x)-1,Math.round(y)-1,2,2,'#fcfcfc');}}
  for(const g of A.solids){if(g.k!=='gate'||!g.closed)continue;const x=(g.x-G.dist)*RS;if(x<-20||x>NW+10)continue;const bc=blockCanvas('brick','#787878');for(let y=g.y;y<g.y+g.h;y+=BK)ctx.drawImage(bc,Math.round(x),Math.round(y*RS));}
  for(const m of A.mounts){if(m.taken)continue;const x=(m.x-G.dist)*RS;if(x<-40||x>NW+20)continue;const mc=mobCanvas(m.k,Math.floor(t*1.5));ctx.drawImage(mc,Math.round(x),Math.round(GY*RS)-mc.height+1);if(Math.floor(t*3)%2)txt('MONTE !',Math.round(x+mc.width/2),Math.round(GY*RS)-mc.height-12,'#58f898','center');}
  if(G.boss&&G.boss.st!=='wait'&&G.boss.st!=='gone'){const b=G.boss;drawBossNative(b,(b.x-G.dist)*RS,b.y*RS,t);drawBossFx(b);}
  else if(G.boss&&G.boss.st==='wait'){const b=G.boss;const x=(b.x-G.dist)*RS;if(x<NW+40){drawBossNative({...b,act:['tired'],inv:0},x,b.y*RS,t);}}
  for(const n of A.npcs){const x=(n.x-G.dist)*RS;if(x<-30||x>NW+20)continue;const sp=heroSprite(n.look,G.co.npcOut||G.co.out,'stand');if(G.co.c==='sol'){ctx.setTransform(RS,0,0,RS,0,0);drawDrone(ctx,n.x-G.dist+(n.face<0?-14:14),GY-58+Math.sin(t*3+n.x)*3,t);ctx.setTransform(1,0,0,1,0,0);}ctx.save();ctx.translate(Math.round(x)+(n.face<0?12:-12),Math.round(GY*RS)-33);ctx.scale(n.face<0?-1:1,1);ctx.drawImage(sp,0,0);ctx.restore();if(Math.abs(G.p.x-n.x)<70&&Math.floor(t*3)%2)txt('!',Math.round(x),Math.round(GY*RS)-44,'#f8b800','center');}
  if(G.pw.afrika>0)drawAfrikaFX((G.p.x-G.dist)*RS,(G.p.y-14)*RS,t);
  const p=G.p;if(!warpHideHero()&&!(p.inv>0&&Math.floor(p.inv*12)%2)){const fr=!p.ground?'jump':Math.abs(p.vx)>10?'r'+(Math.floor(p.ph/2.6)%4):'stand';const sp=heroSprite(SAVE.look,heroOut(),p.mount?'stand':fr),hx=Math.round((p.x-G.dist)*RS);let lift=0;
    if(p.mount){const mc=mobCanvas(p.mount.k,Math.abs(p.vx)>10?Math.floor(t*10):0);lift=Math.round(mc.height*.6);ctx.save();ctx.translate(hx+(p.face>0?mc.width/2:-mc.width/2),Math.round(p.y*RS)-mc.height+1);ctx.scale(p.face>0?-1:1,1);ctx.drawImage(mc,0,0);ctx.restore();}
    const gs=G.pw.giant>0?1.6:1;ctx.save();ctx.translate(hx+(p.face<0?12*gs:-12*gs),Math.round(p.y*RS)-Math.round(33*gs)-lift);ctx.scale(p.face<0?-gs:gs,gs);ctx.drawImage(sp,0,0);ctx.restore();
    if(G.pw.shield){ctx.strokeStyle='#58f898';ctx.lineWidth=1;ctx.beginPath();ctx.arc(Math.round((p.x-G.dist)*RS),Math.round((p.y-16)*RS),15,0,7);ctx.stroke();}}
  for(const q of G.parts){if(q.life>.05){ctx.fillStyle=q.col;ctx.fillRect(Math.round(q.x*RS),Math.round(q.y*RS),2,2);}}
  if(G.wipe>0){const u=1-G.wipe/.5,bx=-120+u*(NW+240);ctx.save();ctx.beginPath();ctx.moveTo(bx,0);ctx.lineTo(bx+70,0);ctx.lineTo(bx+30,NH);ctx.lineTo(bx-40,NH);ctx.closePath();ctx.clip();drawFlag(ctx,G.co.c,bx-50,0,130,NH);ctx.restore();}
  for(const d of A.doors){const x=(d.x+12-G.dist)*RS;if(x>-60&&x<NW+60)portalLabel(x,(d.y-80)*RS,d.co,t);}
  for(const pt of A.portals){const x=(pt.x-G.dist)*RS;if(x>-60&&x<NW+60&&pt.s>.8)portalLabel(x,(GY-90)*RS,pt.co,t);}
  if(!G.pop&&!G.dlg)for(const [x,s] of labels.slice(0,1)){const n=asc(s),w=n.length*8+8,lx=Math.round(clamp(x*RS-w/2,2,NW-w-2));R(ctx,lx,165,w,12,'#000');txt(n,lx+4,167,'#fcfcfc','left',8,false);}
  for(const tx of G.texts)txt(tx.txt,Math.round(tx.x*RS),Math.round(tx.y*RS),tx.col,'center');
  if(G.p.sayT>0&&G.p.say&&!G.dlg){const s=asc(G.p.say),w=Math.min(s.length,22)*8+8,bx=Math.round(clamp((p.x-G.dist)*RS+8,2,NW-w-2)),by=Math.round((p.y-58)*RS);R(ctx,bx,by,w,13,'#fcfcfc');txt(s.slice(0,22),bx+4,by+3,'#000','left',8,false);}
  drawWeather(G.partyT>0?'confetti':G.wx,t);
  if(G.dlg){const d=G.dlg,lines=wrap(d.ch.txt,36).slice(0,3),h=16+lines.length*9,y=NH-h-4;R(ctx,6,y,NW-12,h,'#000');R(ctx,6,y,NW-12,1,'#fcfcfc');R(ctx,6,y+h-1,NW-12,1,'#fcfcfc');
    txt(asc('HABITANT · '+d.ch.p.toUpperCase()).slice(0,36),12,y+4,'#f8b800','left',8,false);const shown=Math.floor(d.t*45);let acc=0;lines.forEach((l,i)=>{const n=clamp(shown-acc,0,l.length);acc+=l.length;txt(l.slice(0,n),12,y+14+i*9,'#fcfcfc','left',8,false);});}
  drawWarp();
  quantize();
  hudBegin();drawTopHUD();drawPop();drawEvBan();if(G.boss&&(G.boss.st==='act'||G.boss.st==='intro'))drawBossBar(G.boss);hudEnd();
}
