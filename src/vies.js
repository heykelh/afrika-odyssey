// ===================== VIES À LA SUPER MARIO, VERSION AFRIKA ODYSSEY =====================
// Le héros commence PETIT. Le PAIN DE SINGE (fruit du baobab) le fait GRANDIR ; le PILI-PILI lui fait lancer des piments de feu.
// Un coup quand il est grand = il redevient petit. Un coup quand il est petit, ou une chute dans un trou = une vie perdue :
// écran noir « KOFI × 02 » avec le lieu et un « LE SAVAIS-TU ? », puis on repart du même endroit.
const FORM_TXT={baobab:['PAIN DE SINGE : TU GRANDIS !','BAOBAB FRUIT: YOU GROW!'],pili:['PILI-PILI : LANCE LE FEU !','PILI-PILI: THROW FIRE!'],calebasse:['CALEBASSE : +1 VIE !','CALABASH: +1 LIFE!'],
  shrink:['AÏE ! TU RAPETISSES','OUCH! YOU SHRINK'],know:['LE SAVAIS-TU ?','DID YOU KNOW?'],over:['FIN DU VOYAGE','END OF THE JOURNEY']};
const FT=k=>FORM_TXT[k][LANG==='en'?1:0];
function heroName(){return asc((SAVE.look&&SAVE.look.name)||'JOUEUR').toUpperCase().slice(0,10);}
function formScale(){const p=G.p;if(G.mode==='demo'||!p)return 1;const base=(p.form||0)>0?1:.72;if(p.grow>0){const big=Math.floor(p.grow*14)%2;return big?1:.72;}return base;}
function formUp(k,x,y,quiet){const p=G.p;sfx('powup');if(quiet){const ft=floatText;floatText=()=>{};try{return formUp(k,x,y);}finally{floatText=ft;}}
  if(k==='baobab'){if((p.form||0)<1){p.form=1;p.grow=.7;}else G.score+=1000;floatText(x,y-14,FT('baobab'),'#58f898');}
  else if(k==='pili'){p.form=2;p.grow=.7;floatText(x,y-14,FT('pili'),'#fc7840');}
  else if(k==='calebasse'){G.lives=Math.min(9,G.lives+1);setTimeout(()=>sfx('1up'),80);floatText(x,y-14,FT('calebasse'),'#58f898');}
  burst(x,y,'#58f898',16);}
// coup reçu : grand → petit ; petit → une vie en moins
function takeHit(){const p=G.p;if((p.form||0)>0){p.form=0;p.grow=.7;p.inv=1.8;G.shake=.3;sfx('hit');floatText(PX,p.y-46,FT('shrink'),'#fc9838');return false;}loseLife('hit');return true;}
function loseLife(why){const p=G.p;if(G.dying||G.ended)return;G.lives--;G.hit++;G.streak=0;G.combo=0;G.mult=1;G.ride=null;
  G.dying={t:0,ph:'fall',why};p.vy=why==='pit'?40:-430;p.inv=0;p.form=0;p.grow=0;sfx('hit');setTimeout(()=>sfx('lose'),250);auMood('slowed',3000);G.shake=.3;}
// écran noir façon Mario, avec le lieu et une fiche à apprendre (comptée dans le carnet du savoir)
function blackScreen(intro){const cc=G.co.c,lst=(typeof SAVOIR!=='undefined'&&SAVOIR[cc])||[];let fact=null;
  if(lst.length){const known=knowOf(cc);let idx=lst.map((_,i)=>i).filter(i=>!(known&(1<<i)));if(!idx.length)idx=lst.map((_,i)=>i);const i=pick(idx),f=lst[i];knowSet(cc,i);fact={n:f[1],d:LANG==='en'?f[3]:f[2]};}
  G.ready=0;const seg=G.plan&&G.plan[G.pi],z=seg&&G.co.ch[seg.z];G.dying={t:0,ph:'black',intro:!!intro,fact,place:z?(z.p0||z.p||''):''};}
function dieUpdate(dt){const D=G.dying,p=G.p;D.t+=dt;
  if(D.ph==='fall'){p.vy+=1150*dt;p.y+=p.vy*dt;if(D.t>1.3){if(G.lives<=0){if(canContinue()){offerContinue();return;}G.dying=null;endRun();return;}blackScreen(false);}}
  else if(D.ph==='black'&&(D.t>(D.intro?2.4:2.8)||(D.intro&&INPUT.jump))){G.dying=null;respawn(D.intro);}}
function respawn(intro){const p=G.p;p.y=GY;p.vy=0;p.ground=true;p.jumps=0;p.form=intro?(p.form||0):0;p.inv=intro?0:2.2;G.fire=[];
  if(!intro){const far=G.dist+W*1.4;G.ents=G.ents.filter(e=>!((e.type==='obst'||e.type==='bird')&&e.x>G.dist-40&&e.x<far));G.pits=G.pits.filter(pt=>pt.x+pt.w<G.dist-20||pt.x>far);}
  G.ready=intro?.9:1.1;auMood(speedMood());}
function drawBlack(){const D=G.dying;if(!D||D.ph!=='black')return;R(TC,0,0,NW,NH,'#000');const co=G.co,cy=Math.round(NH*.3);
  try{TC.drawImage(flagCanvas(co.c,36,24),NW/2-18,cy-36);}catch(e){}
  txt(asc(tr(co.n)).toUpperCase(),NW/2,cy-6,'#fcfcfc','center',8,false);if(D.place)txt(asc(D.place),NW/2,cy+6,'#a8a8a8','center',6,false);
  const sp=heroSprite(SAVE.look,heroOut(),'stand');TC.drawImage(sp,NW/2-44,cy+18,20,31);
  txt(heroName()+'  × '+String(Math.max(0,G.lives)).padStart(2,'0'),NW/2-18,cy+30,'#fcfcfc','left',8,false);
  if(D.fact&&D.t>.35){const lines=wrap(asc(D.fact.d),48).slice(0,3);txt(FT('know')+' '+asc(D.fact.n).toUpperCase(),NW/2,cy+64,'#f8b800','center',6,false);lines.forEach((l,i)=>txt(l,NW/2,cy+76+i*9,'#d8d8d8','center',6,false));}}
// ---------- piments de feu (forme PILI-PILI) : un lancer automatique toutes les 1,2 s ----------
function fireUpdate(dt){const p=G.p;G.fire=G.fire||[];if((p.form||0)===2&&!G.dying&&G.mode!=='demo'){G.fireT=(G.fireT||0)-dt;if(G.fireT<=0){G.fireT=1.2;G.fire.push({x:PX+10,y:p.y-16,vx:330,vy:-60,b:0});sfx('blip');}}
  for(const f of G.fire){f.vy+=700*dt;f.x+=f.vx*dt;f.y+=f.vy*dt;if(f.y>GY-4){f.y=GY-4;f.vy=-200;f.b++;}
    for(const e of G.ents){if(e.dead||(e.type!=='obst'&&e.type!=='bird'))continue;const sx=e.x-G.dist;if(Math.abs(sx+(e.w||14)/2-f.x)<14&&f.y>(e.y||GY)-(e.h||22)-6&&f.y<(e.y||GY)+6){e.dead=true;f.dead=true;G.score+=200;burst(f.x,f.y,'#fc7840',12);floatText(f.x,f.y-14,'200','#fcfcfc');break;}}}
  G.fire=G.fire.filter(f=>!f.dead&&f.x<W+20&&f.b<4);}
function drawFire(t){for(const f of G.fire||[]){const x=Math.round(f.x),y=Math.round(f.y);R(ctx,x-4,y-2,7,4,'#d82818');R(ctx,x+3,y-1,2,2,'#2c8a2c');R(ctx,x-3,y-2,4,1,'#fc7860');
  for(let i=1;i<4;i++)R(ctx,x-4-i*3,y-1+Math.round(Math.sin(t*30+i)*1.5),2,2,i%2?'#f8b800':'#fc7840');}}
// HUD : « KOFI × 03 » à la place des cœurs
function drawLivesHUD(x,y,align){const s=heroName()+' × '+String(Math.max(0,G.lives)).padStart(2,'0');txt(s,x,y,'#fcfcfc',align||'left');const f=G.p&&G.p.form||0;if(f&&G.mode!=='adv')TC.drawImage(pixIcon(f===1?'BAO':'PIL',8),x+s.length*8+3,y-1);}

// ---------- LA JARRE MYSTÈRE (le « bloc ? » d'Afrika Odyssey) ----------
// Un canari (jarre en terre cuite) flotte à hauteur de saut. Saute dedans : il se brise et libère
// le pain de singe (petit → grand), puis le pili-pili (grand → feu), puis une calebasse ou une pluie de cauris.
function jarItem(){const f=G.p.form||0;return f===0?'baobab':f===1?'pili':(Math.random()<.3?'calebasse':'coins');}
function jarSpawn(){const x=G.dist+W+30;G.ents.push({type:'jar',x,y:GY-78,ph:Math.random()*6});if(!SAVE.jarHint){G.jarHint=x;}}
function jarUpdate(){if(G.mode==='demo'||G.ev&&(G.ev.k==='boss'))return;G.jarNext=G.jarNext||5;if(G.t>=G.jarNext){G.jarNext=G.t+rnd(9,13);jarSpawn();}}
function jarHit(e,sx){e.dead=true;sfx('item');G.shake=.15;for(let i=0;i<14;i++)G.parts.push({x:sx,y:e.y,vx:rnd(-120,120),vy:rnd(-260,-60),life:.8,col:pick(['#b8602c','#8c4220','#e8a050']),s:3,g:1});
  const k=jarItem();if(!SAVE.jarHint){SAVE.jarHint=1;persist();}
  if(k==='coins'){for(let i=0;i<10;i++)G.ents.push({type:'coin',x:e.x+i*14-60,y:e.y-10-(i%3)*8});floatText(sx,e.y-20,'CAURIS !','#f8d878');return;}
  G.ents.push({type:'pow',k,x:e.x,y:e.y-6,fly:.25});}
// l'objet sorti de la jarre vient tout seul vers le héros (comme le champignon qui glisse vers Mario)
function powFly(e,dt){if(!e.fly&&e.fly!==0)return;e.fly-=dt;if(e.fly>0){e.y-=60*dt;return;}const dx=(e.x-G.dist)-PX,dy=e.y-(G.p.y-14);e.x-=dx*Math.min(1,dt*6);e.y-=dy*Math.min(1,dt*6);}
function drawJar(e,x,t){const y=Math.round(e.y+Math.sin(t*3+e.ph)*2),c=ctx;x=Math.round(x);
  R(c,x-8,y-6,16,12,'#b8602c');R(c,x-6,y-8,12,2,'#b8602c');R(c,x-4,y-11,8,3,'#8c4220');R(c,x-5,y-12,10,1,'#d88848');
  R(c,x-8,y-6,2,12,'#d88848');R(c,x+6,y-6,2,12,'#7c3818');R(c,x-6,y+6,12,2,'#7c3818');R(c,x-8,y-2,16,1,'#f0d098');R(c,x-8,y+2,16,1,'#f0d098');
  const g=Math.floor(t*4)%2?'#f8f8f0':'#f8d878';R(c,x-2,y-5,4,1,g);R(c,x+1,y-4,1,2,g);R(c,x-1,y-2,2,1,g);R(c,x-1,y+1,2,1,g);   // « ? »
  if(G.jarHint&&Math.abs(e.x-G.jarHint)<1&&Math.floor(t*3)%2)txt(LANG==='en'?'JUMP INTO THE JAR!':'SAUTE DANS LA JARRE !',x,y-26,'#f8d878','center');}
// étincelles autour du héros en forme PILI-PILI (pour qu'on voie qu'il est « en feu »)
function formFx(dt){const p=G.p;if((p.form||0)===2&&Math.random()<dt*14)G.parts.push({x:PX+rnd(-8,8),y:p.y-rnd(10,40),vx:rnd(-20,20),vy:rnd(-80,-30),life:.4,col:pick(['#fc7840','#f8b800','#d82818']),s:2});}
