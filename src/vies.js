// ===================== VIES, CAURI ARGENTÉ & CAURI DORÉ =====================
// Le héros garde toujours la même taille. Les cauris magiques l'entourent d'une aura qui le protège :
//   CAURI ARGENTÉ : aura d'argent, encaisse UN coup à ta place.
//   CAURI DORÉ    : aura d'or, encaisse un coup (tu repasses en argent) ; en plus, les cauris viennent à toi et valent double.
// Sans aura, un coup ou une chute dans un trou = une vie en moins : écran noir « KOFI × 02 » + un « LE SAVAIS-TU ? ».
const FORM_TXT={argent:['CAURI ARGENTÉ : TU ES PROTÉGÉ !','SILVER COWRIE: YOU ARE PROTECTED!'],or:['CAURI DORÉ : PROTECTION + AIMANT !','GOLD COWRIE: SHIELD + MAGNET!'],calebasse:['CALEBASSE : +1 VIE !','CALABASH: +1 LIFE!'],
  shrink:['TON CAURI T’A PROTÉGÉ !','YOUR COWRIE PROTECTED YOU!'],know:['LE SAVAIS-TU ?','DID YOU KNOW?'],over:['FIN DU VOYAGE','END OF THE JOURNEY']};
const FT=k=>FORM_TXT[k][LANG==='en'?1:0];
function heroName(){return asc((SAVE.look&&SAVE.look.name)||'JOUEUR').toUpperCase().slice(0,10);}
function formScale(){return 1;}
function formUp(k,x,y,quiet){const p=G.p;sfx('powup');const say=quiet?()=>{}:floatText;
  if(k==='argent'){if((p.form||0)<1)p.form=1;else G.score+=500;p.grow=.6;say(x,y-14,FT('argent'),'#e8f0f8');}
  else if(k==='or'){p.form=2;p.grow=.6;say(x,y-14,FT('or'),'#f8d878');}
  else if(k==='calebasse'){G.lives=Math.min(9,G.lives+1);setTimeout(()=>sfx('1up'),80);say(x,y-14,FT('calebasse'),'#58f898');}
  burst(x,y,k==='or'?'#f8d878':'#e8f0f8',18);}
// coup reçu : grand → petit ; petit → une vie en moins
function takeHit(){const p=G.p;if((p.form||0)>0){p.form--;p.grow=.7;p.inv=1.8;G.shake=.3;sfx('hit');floatText(PX,p.y-46,FT('shrink'),'#fc9838');return false;}loseLife('hit');return true;}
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
// (plus de piments de feu : les cauris protègent, ils n’attaquent pas)
function fireUpdate(){G.fire=[];}
function drawFire(){}
// HUD : « KOFI × 03 » à la place des cœurs
function drawLivesHUD(x,y,align){const s=heroName()+' × '+String(Math.max(0,G.lives)).padStart(2,'0');txt(s,x,y,'#fcfcfc',align||'left');const f=G.p&&G.p.form||0;if(f&&G.mode!=='adv')TC.drawImage(pixIcon(f===1?'CAG':'COR',8),x+s.length*8+3,y-1);}

// ---------- LE BLOC « ? » ----------
// Un bloc tissé en kente, marqué d'un gros « ? » doré, flotte à hauteur de saut. Touche-le : il libère
// le CAURI ARGENTÉ, puis le CAURI DORÉ, puis une calebasse (+1 vie) ou une pluie de cauris.
function jarItem(){const f=G.p.form||0;return f===0?'argent':f===1?'or':(Math.random()<.3?'calebasse':'coins');}
function jarSpawn(){const x=G.dist+W+30;G.ents.push({type:'jar',x,y:GY-78,ph:Math.random()*6});if(!SAVE.jarHint){G.jarHint=x;}}
function jarUpdate(){if(G.mode==='demo'||G.ev&&(G.ev.k==='boss'))return;G.jarNext=G.jarNext||5;if(G.t>=G.jarNext){G.jarNext=G.t+rnd(9,13);jarSpawn();}}
function jarHit(e,sx){e.dead=true;sfx('item');G.shake=.15;for(let i=0;i<12;i++)G.parts.push({x:sx,y:e.y,vx:rnd(-120,120),vy:rnd(-240,-60),life:.7,col:pick(['#f8b800','#c81818','#208838','#202020']),s:3,g:1});
  const k=jarItem();if(!SAVE.jarHint){SAVE.jarHint=1;persist();}
  if(k==='coins'){for(let i=0;i<10;i++)G.ents.push({type:'coin',x:e.x+i*14-60,y:e.y-10-(i%3)*8});floatText(sx,e.y-20,'CAURIS !','#f8d878');return;}
  G.ents.push({type:'pow',k,x:e.x,y:e.y-6,fly:.25});}
function powFly(e,dt){if(!e.fly&&e.fly!==0)return;e.fly-=dt;if(e.fly>0){e.y-=60*dt;return;}const dx=(e.x-G.dist)-PX,dy=e.y-(G.p.y-14);e.x-=dx*Math.min(1,dt*6);e.y-=dy*Math.min(1,dt*6);}
function drawJar(e,x,t){const y=Math.round(e.y+Math.sin(t*3+e.ph)*2),c=ctx;x=Math.round(x);const K=['#f8b800','#208838','#c81818','#202020'];
  R(c,x-9,y-9,18,18,'#3a2410');for(let i=0;i<18;i+=3){R(c,x-9+i,y-9,3,3,K[(i/3)%4]);R(c,x-9+i,y+6,3,3,K[(i/3+2)%4]);R(c,x-9,y-9+i,3,3,K[(i/3+1)%4]);R(c,x+6,y-9+i,3,3,K[(i/3+3)%4]);}
  R(c,x-6,y-6,12,12,'#5a3418');R(c,x-6,y-6,12,1,'#7a4a24');
  const g=Math.floor(t*4)%2?'#f8f8f0':'#f8d878';R(c,x-3,y-5,6,2,g);R(c,x+2,y-4,2,3,g);R(c,x-1,y-1,3,2,g);R(c,x-1,y+1,2,1,g);R(c,x-1,y+3,2,2,g);   // « ? »
  if(G.jarHint&&Math.abs(e.x-G.jarHint)<1&&Math.floor(t*3)%2)txt(LANG==='en'?'TOUCH THE ? BLOCK!':'TOUCHE LE BLOC ?',x,y-24,'#f8d878','center');}
// étincelles autour du héros en forme PILI-PILI (pour qu'on voie qu'il est « en feu »)
// aura du cauri : scintillements argent ou or autour du héros
function formFx(dt){const p=G.p,f=p.form||0;if(f&&Math.random()<dt*(f===2?16:10))G.parts.push({x:PX+rnd(-10,10),y:p.y-rnd(6,42),vx:rnd(-15,15),vy:rnd(-60,-20),life:.45,col:pick(f===2?['#f8d878','#f8b800','#fcfcfc']:['#e8f0f8','#b8c8d8','#fcfcfc']),s:2});
  if(f===2){G.pw.magnet=Math.max(G.pw.magnet||0,.3);}}
function drawAura(t){const p=G.p,f=p.form||0;if(!f||G.mode==='demo')return;const x=Math.round(PX*RS),y=Math.round((p.y-18)*RS),r=15+Math.sin(t*6)*1.5;
  ctx.save();ctx.globalAlpha=.5+Math.sin(t*8)*.12;ctx.strokeStyle=f===2?'#f8d060':'#e8f0fc';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,y,r*.75,r,0,0,7);ctx.stroke();ctx.globalAlpha=.12;ctx.fillStyle=ctx.strokeStyle;ctx.fill();ctx.restore();}
