// ===================== LE QUIZ DU GRIOT, LE CARNET DU SAVOIR & L'AMBIANCE =====================
// Le griot pose une question ; trois réponses arrivent à trois hauteurs :
//   au sol = reste au sol · au milieu = un saut · tout en haut = double saut.
// Bonne ou mauvaise réponse, la fiche s'affiche : on apprend en jouant.
// Qui pose la question ? Le griot n'existe qu'en Afrique de l'Ouest : ailleurs, c'est le conteur de la région.
const HOSTS={griot:['LE GRIOT','THE GRIOT'],hakawati:['LE HAKAWATI','THE HAKAWATI'],mvet:['LE JOUEUR DE MVET','THE MVET BARD'],azmari:['L’AZMARI','THE AZMARI'],
  imbongi:['L’IMBONGI','THE IMBONGI'],mpikabary:['LE MPIKABARY','THE MPIKABARY'],rakonter:['LE RAKONTÈR','THE STORYTELLER'],ancien:['L’ANCIEN','THE ELDER'],scribe:['LE SCRIBE','THE SCRIBE'],conteur:['LE CONTEUR','THE STORYTELLER']};
const HOST_CO={cm:'mvet',ga:'mvet',gq:'mvet',et:'azmari',er:'azmari',aks:'azmari',sba:'azmari',pjn:'azmari',za:'imbongi',zul:'imbongi',sz:'imbongi',ls:'imbongi',
  mg:'mpikabary',re:'rakonter',mu:'rakonter',sc:'rakonter',ke:'ancien',tz:'ancien',msi:'ancien',kmt:'scribe',ksh:'scribe',mns:'griot',sgh:'griot',wgd:'griot',ash:'griot',dah:'griot',edo:'griot',knb:'griot'};
function hostKey(co){return HOST_CO[co.c]||(co.r==='O'?'griot':co.r==='N'?'hakawati':'conteur');}
function hostName(co){return HOSTS[hostKey(co)][LANG==='en'?1:0];}
const Q_TXT={fact:[' DEMANDE : DE QUOI JE PARLE ?',' ASKS: WHAT AM I TALKING ABOUT?'],cap:['CAPITALE : ','CAPITAL OF '],fab:['D\'OÙ VIENT CE TISSU : ','WHERE IS THIS CLOTH FROM: '],
  hint:['SOL · 1 SAUT · 2 SAUTS','GROUND · 1 JUMP · 2 JUMPS'],ok:['BRAVO, SAVANT !','WELL DONE, SCHOLAR!'],ko:['PAS TOUT À FAIT…','NOT QUITE…'],none:['TROP TARD !','TOO LATE!']};
const QT=k=>Q_TXT[k][LANG==='en'?1:0];
function knowOf(cc){SAVE.know=SAVE.know||{};return SAVE.know[cc]||0;}
function knowSet(cc,i){SAVE.know=SAVE.know||{};SAVE.know[cc]=(SAVE.know[cc]||0)|(1<<i);persist();}
function knowCount(){let n=0;for(const v of Object.values(SAVE.know||{}))for(let b=v;b;b&=b-1)n++;return n;}
function knowTotal(){let n=0;for(const v of Object.values(SAVOIR))n+=v.length;return n;}
const cut=(s,n)=>s.length>n?s.slice(0,n-1)+'…':s;
function coName(cc){const c=BY[cc];return c?tr(c.n):cc;}
function otherCountries(cc,n){const nb=neighbours(BONUS_HOME[cc]||cc).filter(c=>c!==cc&&BY[c]);const pool=shuffle(nb.slice());const all=shuffle(COUNTRIES.filter(c=>!c.bonus&&c.c!==cc).map(c=>c.c));
  for(const c of all)if(!pool.includes(c))pool.push(c);return pool.slice(0,n);}
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function hideName(text,name){let s=text;for(const w of name.split(/[\s’'-]+/))if(w.length>3)s=s.replace(new RegExp(w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'gi'),'…');return s;}
// construit une question (fiche du pays, capitale, ou tissu) ; renvoie null si rien ne convient
function makeQuestion(cc){const co=BY[cc],lst=SAVOIR[cc]||[],en=LANG==='en',roll=Math.random();
  if(lst.length&&(roll<.6||co.bonus)){const known=knowOf(cc);let idx=lst.map((_,i)=>i).filter(i=>!(known&(1<<i)));if(!idx.length)idx=lst.map((_,i)=>i);const i=pick(idx),e=lst[i];
    const same=[],other=[];for(const [k,v] of Object.entries(SAVOIR))if(k!==cc)for(const f of v)(f[0]===e[0]?same:other).push(f[1]);
    const wrong=shuffle(same).filter(n=>n!==e[1]).slice(0,2);while(wrong.length<2)wrong.push(pick(other));
    return {kind:'fact',cc,i,q:hostName(co)+QT('fact'),sub:hideName(en?e[3]:e[2],e[1]),right:e[1],wrong,card:{n:e[1],d:en?e[3]:e[2]}};}
  if(TISSU[cc]&&roll<.8){const f=fabricOf(cc);return {kind:'fab',cc,q:QT('fab')+f.n+' ?',sub:'',right:coName(cc),wrong:otherCountries(cc,2).map(coName),card:{n:f.n,d:f.d,img:fabricCanvas(cc)}};}
  if(co.cap&&!co.bonus){const caps=otherCountries(cc,2).map(c=>BY[c].cap);return {kind:'cap',cc,q:QT('cap')+tr(co.n)+' ?',sub:'',right:co.cap,wrong:caps,card:{n:co.cap,d:(en?'Capital of ':'Capitale de ')+tr(co.n)}};}
  return null;}
function quizStart(){const cc=G.co.c,q=makeQuestion(cc);if(!q)return false;const ans=shuffle([q.right,...q.wrong].map(s=>cut(asc(s),20)));
  G.quiz=Object.assign(q,{ans,ok:ans.indexOf(cut(asc(q.right),20)),ph:'ask',t:0,x:0,res:null});G.evBan=null;sfx('gong');return true;}
function quizUpdate(dt){const Q=G.quiz;if(!Q)return;Q.t+=dt;const p=G.p;
  if(Q.ph==='ask'&&Q.t>2.2){Q.ph='answers';Q.x=G.dist+W+60;G.pw.slow=Math.max(G.pw.slow||0,4.5);}
  else if(Q.ph==='answers'&&G.dist+PX>=Q.x){const hy=p.y;const lvl=hy>GY-25?0:hy>GY-75?1:2;Q.pick=lvl;Q.res=lvl===Q.ok;Q.ph='done';Q.t=0;
    if(Q.res){G.score+=600*(G.pw.x2>0?2:1);G.quizOk=(G.quizOk||0)+1;sfx('item');burst(PX,p.y-20,'#58f898',26);G.partyT=2.5;G.cheerT=1.6;floatText(PX,p.y-50,QT('ok'),'#58f898');}
    else{sfx('hurt');floatText(PX,p.y-50,QT('ko'),'#fc9838');}
    if(Q.kind==='fact')knowSet(Q.cc,Q.i);G.card={t0:G.t,n:Q.card.n,d:Q.card.d,img:Q.card.img};}
  else if(Q.ph==='done'&&Q.t>1.2){G.quiz=null;}}
const QH=[GY-20,GY-72,GY-124];
function drawQuiz(){const Q=G.quiz;if(!Q)return;
  if(Q.ph!=='done'){const lines=Q.sub?wrap(asc(Q.sub),58).slice(0,3):[],w=NW-24,h=16+lines.length*7,x=12,y=cardY();
    R(TC,x,y,w,h,'rgba(10,6,20,.78)');R(TC,x,y,2,h,'#58f898');griotIcon(x+5,y+2);txt(asc(Q.q),x+20,y+3,'#58f898','left',6,false);
    lines.forEach((l,i)=>txt(l,x+20,y+12+i*7,'#fcfcfc','left',5,false));if(Q.ph==='ask')txt(QT('hint'),NW/2,y+h+3,'#f8d878','center',5,false);}
  if(Q.ph==='answers'||(Q.ph==='done'&&Q.t<.8)){const sx=Math.round((Q.x-G.dist)*RS);
    Q.ans.forEach((a,i)=>{const y=Math.round(QH[i]*RS)-6,w=a.length*5+10,x=sx-4;let col='#f8b800',bg='rgba(10,6,20,.82)';
      if(Q.ph==='done'){if(i===Q.ok){col='#58f898';bg='rgba(0,80,30,.9)';}else if(i===Q.pick){col='#fc6080';}}
      R(TC,x,y,w,11,bg);R(TC,x,y,w,1,col);R(TC,x,y+10,w,1,col);R(TC,x,y,1,11,col);txt(a,x+5,y+3,col,'left',5,false);});}}
function griotIcon(x,y){const P={K:'#2c1c14',W:'#f8f8f0',B:'#2848a8',Y:'#f8b800',G:'#c88848'};const rows=["..WWW...","..KKK...","..KKK..Y","BBBBB.GY","BBBBBGG.","BBBBB...",".B.B...."];
  rows.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]!=='.')R(TC,x+i,y+j,1,1,P[r[i]]);});}

// ---------- ambiance de fond : sauts des Maasaï, lucioles, papillons, tourbillons de poussière ----------
const MAASAI_CO=new Set(['ke','tz','msi']);
function ambUpdate(dt){if(G.mode==='demo')return;const sc=G.sc;
  if(MAASAI_CO.has(G.co.c)&&['savanna','highland','village','mountain','lake'].includes(sc.t)){G.maaT=(G.maaT??6)-dt;if(G.maaT<=0&&!G.maasai){G.maasai={x:W+30,t:0};G.maaT=rnd(16,26);}}
  if(G.maasai){G.maasai.t+=dt;G.maasai.x-=G.v*.45*dt;if(G.maasai.x<-120)G.maasai=null;}}
// un Maasaï : shúkà rouge, colliers de perles, lance ; il saute droit comme une lance
function drawMaasai(t){const m=G.maasai;if(!m)return;const S=1.6,c=ctx;
  for(let i=0;i<5;i++){const ph=(m.t*1.5+i*.4)%2,jump=ph<1?Math.sin(ph*Math.PI)*26:0,x0=m.x+i*24,y0=GY-4-jump,sq=ph>=1&&ph<1.1?1:0;
    const r=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(Math.round(x0+x*S),Math.round(y0+y*S),Math.ceil(w*S),Math.ceil(h*S));};
    r(3,-21+sq,4,4,'#3a2418');r(3,-21+sq,4,1,'#c81818');r(2,-17+sq,6,1,'#f8f8f0');r(2,-16+sq,6,1,'#f8b800');r(2,-15+sq,6,1,'#3cbcfc');
    r(2,-14+sq,6,10-sq,'#c81818');r(2,-10+sq,6,1,'#2848a8');r(2,-7,6,1,'#2848a8');r(3,-4,1,4,'#3a2418');r(6,-4,1,4,'#3a2418');
    r(1,-14+sq,1,6,'#3a2418');r(8,-14+sq,1,6,'#3a2418');r(9,-26+sq,1,24,'#8c6c30');r(9,-29+sq,1,3,'#d8d8d8');
    if(jump<1&&ph<1.3){c.fillStyle='rgba(232,200,140,.5)';c.fillRect(Math.round(x0),Math.round(GY-2),16,2);}}
  if(!m.said&&m.x<W*.7){m.said=1;floatText(m.x+60,GY-90,'OOH-HO !','#fc9838');sfx('call');}}
function drawAmb(t){const sc=G.sc,night=sc.n||(G.ev&&G.ev.k==='night');
  if(night)for(let i=0;i<14;i++){const x=((i*97+t*20)%(W+40))-20,y=GY-40-((i*53)%90)+Math.sin(t*2+i)*6;if(Math.sin(t*3+i*1.7)>.2){ctx.fillStyle='#e8fc78';ctx.fillRect(Math.round(x),Math.round(y),2,2);}}
  else if(['forest','savanna','falls','highland','village','lake','wetland'].includes(sc.t))for(let i=0;i<4;i++){const x=((i*131-t*30)%(W+60)+W+60)%(W+60)-30,y=GY-60-(i*23)%50+Math.sin(t*3+i)*8,f=Math.floor(t*10+i)%2,col=['#f8b800','#fc6080','#58b8f8','#fcfcfc'][i];
    ctx.fillStyle=col;ctx.fillRect(Math.round(x),Math.round(y),f?3:1,2);ctx.fillRect(Math.round(x)+(f?4:2),Math.round(y),f?3:1,2);ctx.fillStyle='#202020';ctx.fillRect(Math.round(x)+(f?3:1),Math.round(y),1,2);}
  else if(sc.t==='desert'||sc.t==='oasis'){const x=((-t*55)%(W+200)+W+200)%(W+200)-80;for(let j=0;j<10;j++){ctx.fillStyle='rgba(232,200,140,.35)';const r=4+j*1.4;ctx.fillRect(Math.round(x+Math.sin(t*9+j)*r),Math.round(GY-6-j*5),Math.round(r),2);}}
  drawMaasai(t);}
