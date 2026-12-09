// ===================== BOSS, NUITS, MÉTÉO, MONTURES, FÊTES =====================
const legs2=rows=>rows.map((r,i)=>i>=rows.length-4?(i%2?'.'+r.slice(0,-1):r.slice(1)+'.'):r);
const BBMP={
 // KANKOURANG : gardien masqué du rite d'initiation mandingue (Casamance, Gambie) : fibres rouges de faara, masque d'écorce, deux coupe-coupe
 kank:{pal:{M:'#BCBCBC',H:'#3C2010',b:'#8C5028',B:'#5C3418',R:'#C83C14',O:'#E8743C',D:'#7C2808'},r:["M..............M", "MM.....bb.....MM", ".MM...bBBb...MM.", "..MM..bBBb..MM..", "...HH.bBBb.HH...", "....HRBBBBRH....", "....ORRBBRRO....", "...ORDRRRRDRO...", "...RORDRRDROR...", "..ORDROROORDRO..", "..RORDRORRDROR..", "..ORDRORRORDRO..", ".ORDRORDDRORDRO.", ".RORDRORRORDROR.", ".ORDRODRRDORDRO.", "ORDRORDRRDRORDRO", "RORDRORDDRORDROR", "ORDRORDRRDRORDRO", "RDRORDRORDRODROR", "ODRDRODRODRDRODO", "D.D.D.D..D.D.D.D", "....HH....HH...."]},
 // BIDA : le grand serpent noir à sept têtes, gardien du puits du Wagadou (légende soninké) ; les chiffres = ses têtes
 bida:{pal:{'K':'#181818','G':'#58705A','g':'#C8A028','1':'#2C2C2C','2':'#2C2C2C','3':'#2C2C2C','4':'#2C2C2C','5':'#2C2C2C','6':'#2C2C2C','7':'#2C2C2C','a':'#F8D800','b':'#F8D800','c':'#F8D800','d':'#F8D800','e':'#F8D800','f':'#F8D800','g':'#F8D800','h':'#E40058','i':'#E40058','j':'#E40058','k':'#E40058','l':'#E40058','m':'#E40058','n':'#E40058'},r:["................1a11..............", "...........2bh211111.3c33.........", "........i.2222h.11j133333.........", ".......4di422h2..11j.33335e55.....", "....k.44i4422...11j...l355555.....", ".....k.444422...11....3l.5555.....", "....k..444..22..11...3l....55.....", "...6f66.444.22..11...33...55.7g77.", "m.66666...4422..11..33...5n.77777.", ".m.6666...44422.11..33..555n.7777.", "m....666...4422211.333.555n..777..", ".......666..442211.33..55...777...", "........666..42211333.55...777....", "..........66.4421133.55...77......", "...........66.422133555.777.......", "............6644213555.77.........", "............66K421355777..........", "........KKKKgKKKKKKKKKKgKKK.......", ".......KKKKKKKgKKKKKKKKKKgKK......", ".......KKKKKKKKKgKKKKKKKKKKg......", ".....KKgKKKKKKKKKKgKKKKKKKKKKg....", "...KKKKKKgKKKKKKKKKKgKKKKKKKKKKg..", "..KKKKKKKKKgKKKKKKKKKKgKKKKKKKKKK.", "...KKKKKKKKKKgKKKKKKKKKKgKKKKKKK..", ".....GGGGGGGGGGGGGGGGGGGGGGGGG....", ".........KKKKKKKKgKKKKKKKK........"]},
 camel:{pal:{H:'#C88848',h:'#8C5028',E:'#181818',R:'#E40058',Y:'#F8B800',D:'#5C3418'},r:[
  "....HH................","...HHHH...............","..EHHHH......HHH......","..HHHHH.....HHHHH.HHH.","h...HHH....HHRRRRHHHHH","....HHH...HHRYYYYRHHHH",
  "....HHHHHHHHRRRRRRHHHH",".....HHHHHHHHHHHHHHHHH","......HHHHHHHHHHHHHHH.",".......HHHHHHHHHHHHH..",".......HH.HH....HH.HH.",".......HH.HH....HH.HH.",
  ".......HH..HH..HH..HH.",".......H...H...H...H..","......DD..DD..DD..DD.."]},
 lion:{pal:{M:'#8C5028',m:'#5C3418',Y:'#F8B800',y:'#C88848',E:'#181818',K:'#3C2010',W:'#F8F8F8',D:'#5C3418'},r:[
  "..MMMMM...............",".MMMMMMMm.............","MMYYYYMMMm............","MYEYYYYMMm............","MYYYYYYMMYYYYYYYYYYY..","KKYYYYYMYYYYYYYYYYYYY.",
  "MYWWYYMMYYYYYYYYYYYYYM",".MMMMMMYyYYYYYYYYYYY.M","..mMMMYYyyyyyyyyyyYY.M","......YYYYYYYYYYYYYY..","......YY.YY.....YY.YY.","......YY.YY.....YY.YY.",
  "......YY..YY...YY..YY.",".....DD..DD...DD..DD.."]},
 gorilla:{pal:{K:'#383838',k:'#181818',G:'#7C7C7C',E:'#F8F8F8',R:'#E40058'},r:[
  "......kkkkk.......",".....kKKKKKk......","....kKGGGGGKk.....","....KGEGGEGGK.....","....KGGGGGGGK.....","....KKGRRRGKK.....",
  "..KKKKKKKKKKKKK...",".KKKKKKKKKKKKKKK..","KKKKKGGGGGGKKKKKK.","KKK.KGGGGGGK.KKKK.","KKK.KGGGGGGK..KKK.","KK..KKKKKKKK...KK.",
  "GG..KKKKKKKK...GG.","....KKKK.KKKK.....","....KKK...KKK.....","...GGGG...GGGG...."]},
 hippo:{pal:{G:'#7C7C7C',g:'#383838',P:'#F8A4C0',W:'#F8F8F8',E:'#181818'},r:[
  "..GG.GG.................",".GGGGGGGG...............","GGEGGGGGGG..............","GGGGGGGGGGGGGGGGGGGGG...","PPGGGGGGGGGGGGGGGGGGGGG.","WPGGGGGGGGGGGGGGGGGGGGGG",
  "PPPGGGGGGGGGGGGGGGGGGGGG",".PPGGGGGGGGGGGGGGGGGGGGg","...GGGGGGGGGGGGGGGGGGGG.","....GGGGGGGGGGGGGGGGGG..","....GGGG.GGGG..GGGG.GGG.","....GGGG.GGGG..GGGG.GGG.",
  "....GGGG.GGGG..GGGG.GGG.","....ggg..ggg....ggg..gg."]},
 ostrich:{pal:{K:'#181818',W:'#F8F8F8',P:'#F8A4C0',Y:'#F8B800',E:'#F8F8F8'},r:[
  "...KK...........","..KEKY..........","..KKKYY.........","...P............","...P............","...P............",
  "...P......K.....","...PP...KKKK....","....PKKKKKKKKK..","....KKKKKKKWKKK.","...KKKKKKKKKWWK.","....KKKKKKKKKK..",
  ".....KKKKKKKK...","......P...P.....","......P...P.....","......P...P.....",".....P....P.....","....PP....PP...."]},
 mask:{pal:{B:'#5C3418',Y:'#C88848',K:'#181818',R:'#E40058',T:'#AC7C00',W:'#F8F8F8'},r:[
  "....BBBBBBB.....","...BYYYYYYYB....","...BYKYYYKYB....","...BYWYRYWYB....","...BYYYRYYYB....","...BYYKKKYYB....",
  "....BYYYYYB.....",".....BBBBB......","...RRRRRRRRR....","..TTTTTTTTTTT...",".TTTTTTTTTTTTT..","TTT.TTTTTTT.TTT.",
  "TT..TTTTTTT..TT.","....TTTTTTT.....","...TTTTTTTTT....","..TTTTTTTTTTT...","..TT..TT.TT.TT..","....BB...BB.....","....BB...BB.....","...BBB...BBB...."]},
 sphinx:{pal:{Y:'#F8B800',B:'#0058F8',S:'#E0B46A',E:'#181818',K:'#AC7C00',D:'#AC7C00'},r:[
  "..YYYYY...................",".YBYBYBY..................","YBYYYYYBY.................","BYESYESYB.................","YYSSSSSYY.................","BYSSKSSYB.................",
  "YBSSSSSBY.................",".Y.SSS.Y..................","...SSSSSSSSSSSSSSSSSS.....","..SSSSSSSSSSSSSSSSSSSS....","..SSSSSSSSSSSSSSSSSSSSS.S.",".SSSSSSSSSSSSSSSSSSSSSS..S",
  "SSSSSS.SSSSSSSSSSSSSSSS..S","SSSSSS..SSSS....SSSSSSSSS.","DDDDDD..DDDD....DDDDDDDD.."]},
 robot:{pal:{M:'#BCBCBC',m:'#585858',L:'#FCFCFC',B:'#3CBCFC',Y:'#F8B800',R:'#E40058',K:'#181818'},r:[
  "......YY......",".....MMMM.....","....MBBBBM....","....MBKBKM....","....MBBBBM....",".....MRRM.....","...YYMMMMYY...","..MMMMYYMMMM..",".MM.MYLLYM.MM.",".MM.MYYYYM.MM.",".BB.MMMMMM.BB.","....MMMMMM....","....mM..Mm....","....MM..MM....","....MM..MM....","...YYY..YYY..."]},
 buffalo:{pal:{K:'#383838',k:'#181818',H:'#BCBCBC',E:'#E40058',g:'#181818'},r:[
  "HHH......HHH............","..HHHHHHHH..............","...KKKKKK...............","..KEKKKKKKKKKKKKKKKK....","..KKKKKKKKKKKKKKKKKKKK..","..kKKKKKKKKKKKKKKKKKKKK.",
  "...KKKKKKKKKKKKKKKKKKK.K","....KKKKKKKKKKKKKKKKKK..","....KKKKKKKKKKKKKKKKKK..","....KK.KK......KK.KK....","....KK.KK......KK.KK....","....KK.KK......KK.KK....","....gg.gg......gg.gg...."]},
};
// les montures et les masques servent aussi d'obstacles dans le runner
MOB.mask={k:'wk',vx:-20,big:1,pal:BBMP.mask.pal,f:[BBMP.mask.r,legs2(BBMP.mask.r)]};
MOB.camel={k:'wk',vx:0,big:1,pal:BBMP.camel.pal,f:[BBMP.camel.r,legs2(BBMP.camel.r)]};
MOB.ostrich={k:'wk',vx:0,big:1,pal:BBMP.ostrich.pal,f:[BBMP.ostrich.r,legs2(BBMP.ostrich.r)]};
const BC=new Map();
// Bida perd une tête à chaque coup : on efface les pixels marqués 1..7 (têtes), a..g (yeux), h..n (langues) au-delà des PV
function bidaImg(hp,fr){return bidaPx(hp,fr%2);}
function bidaImgOld(hp,fr){const k='bida'+hp+'_'+fr;if(BC.has(k))return BC.get(k);const b=BBMP.bida,keep=c=>{const d='1234567'.indexOf(c),e='abcdefg'.indexOf(c),t='hijklmn'.indexOf(c);const i=Math.max(d,e,t);return i<0||i<hp;};
  const rows=b.r.map((r,y)=>[...r].map((c,x)=>keep(c)?c:'.').join(''));const rr=fr?rows.map((r,y)=>y<16?(' '+r).slice(0,r.length).replace(/ /g,'.'):r):rows;const c=bmpCanvas(rr,b.pal,true);BC.set(k,c);return c;}
function bossImg(d,fr,hp){fr=fr%2;{const hd=bossPx(d.src||d.mob,fr);if(hd)return hd;}if(d.src==='bida')return bidaImg(hp==null?(d.hp||7):hp,fr);if(d.mob)return mobCanvas(d.mob,fr);if(d.src==='taxi')return busCanvas(G.co.c,fr);const k=d.src+fr;if(BC.has(k))return BC.get(k);const b=BBMP[d.src]||FAUNA[d.src];const c=bmpCanvas(fr?legs2(b.r):b.r,b.pal,true);BC.set(k,c);return c;}

const BOSSES={
 camel:{n:'LE CHAMEAU FOU',src:'camel',s:2.4,seq:[['charge'],['tired'],['hop',2],['charge'],['tired']],sp:170,bon:'wings',bn:'AILES DU DÉSERT',bd:'SAUTS INFINIS 15 S',snd:'grunt'},
 scorpion:{n:'LE ROI SCORPION',mob:'scorpion',s:3.2,seq:[['throw',3,'🔥'],['charge'],['tired']],sp:150,bon:'fever',bn:'DARD DE FEU',bd:'INVINCIBLE 12 S',snd:'click'},
 lion:{n:'LE ROI DE LA SAVANE',src:'lion',s:2.4,seq:[['hop',3],['charge'],['tired']],sp:190,bon:'fever',bn:'CŒUR DE LION',bd:'INVINCIBLE 12 S',snd:'roar'},
 ostrich:{n:"L'AUTRUCHE ÉCLAIR",src:'ostrich',s:2.4,seq:[['charge'],['charge'],['tired'],['hop',2],['tired']],sp:240,bon:'speed',bn:"PLUMES D'AUTRUCHE",bd:'SUPER VITESSE 15 S',snd:'squawk'},
 gorilla:{n:'LE GORILLE DES BRUMES',src:'gorilla',s:2.6,seq:[['throw',3,'🥥'],['quake'],['tired'],['hop',2],['tired']],sp:120,bon:'giant',bn:'FORCE DU GORILLE',bd:'HÉROS GÉANT 12 S',snd:'roar'},
 hippo:{n:"L'HIPPO GROGNON",src:'hippo',s:2.2,seq:[['quake'],['quake'],['charge'],['tired']],sp:130,bon:'shield',bn:"PEAU D'HIPPO",bd:'BOUCLIER + 2 VIES',snd:'grunt'},
 croc:{n:'LE GRAND CROCO',mob:'croc',s:2.4,seq:[['charge'],['tired'],['throw',3,'💧'],['tired']],sp:180,bon:'magnet',bn:'DENT DU CROCO',bd:'AIMANT GÉANT 20 S',snd:'snap'},
 crab:{n:'LE CRABE CORSAIRE',mob:'crab',s:3.4,seq:[['charge'],['throw',4,'🫧'],['tired'],['hop',3],['tired']],sp:200,bon:'rain',bn:"PINCE D'OR",bd:'PLUIE DE 50 CAURIS',snd:'click'},
 vulture:{n:'LE VAUTOUR ROYAL',mob:'vulture',s:2.8,fly:1,seq:[['dive'],['dive'],['tired'],['throw',3,'🪶'],['tired']],sp:170,bon:'wings',bn:'AILES DU VAUTOUR',bd:'SAUTS INFINIS 15 S',snd:'screech'},
 mask:{n:'LE MASQUE GÉANT',src:'mask',s:2.4,seq:[['hop',3],['throw',4,'⭐'],['tired']],sp:130,bon:'x2',bn:'MASQUE SACRÉ',bd:'SCORE x2 30 S',snd:'boss'},
 robot:{n:'LE GRIOT-ROBOT GÉANT',src:'robot',s:3,seq:[['throw',4,'🎵'],['hop',2],['tired'],['quake'],['charge'],['tired']],sp:190,bon:'wings',bn:'RÉACTEURS SOLAIRES',bd:'SAUTS INFINIS 15 S',snd:'boss'},
 sphinx:{n:'LE SPHINX GARDIEN',src:'sphinx',s:2.2,seq:[['throw',3,'⭐'],['quake'],['tired'],['charge'],['tired']],sp:150,bon:'giant',bn:'SAGESSE DU SPHINX',bd:'HÉROS GÉANT 12 S',snd:'roar'},
 warel:{n:"L'ÉLÉPHANT DE GUERRE",src:'elephant',s:2,seq:[['charge'],['quake'],['tired'],['charge'],['throw',3,'🌰'],['tired']],sp:170,bon:'shield',bn:"BOUCLIER D'HANNIBAL",bd:'BOUCLIER + 2 VIES',snd:'trumpet'},
 buffalo:{n:'LE GRAND BUFFLE',src:'buffalo',s:2.2,seq:[['charge'],['charge'],['tired'],['hop',2],['tired']],sp:225,bon:'speed',bn:'COURSE DU BUFFLE',bd:'SUPER VITESSE 15 S',snd:'grunt'},
 kank:{n:'LE KANKOURANG',src:'kank',s:2.2,trial:1,nocrown:1,seq:[['hop',3],['throw',4,'🍂'],['tired'],['charge'],['tired']],sp:200,bon:'kank',bn:'PROTECTION DU KANKOURANG',bd:'BOUCLIER + 2 VIES',snd:'gong',win:'LE KANKOURANG TE RECONNAÎT !'},
 bida:{n:'BIDA, LE SERPENT DU WAGADOU',src:'bida',s:1.9,hp:7,hard:1,dur:60,seq:[['throw',5,'🟢'],['charge'],['throw',4,'🟢'],['hop',2],['charge'],['tired']],sp:260,bon:'bida',bn:'L’OR DU WAGADOU',bd:'PLUIE D’OR + SCORE x2 + 2 VIES',snd:'snap',win:'SIYA EST SAUVÉE ! BIDA RETOURNE DANS SON PUITS'},
 taxi:{n:'LE TAXI FOU',src:'taxi',s:1.6,seq:[['charge'],['charge'],['tired'],['throw',3,'⭐'],['tired']],sp:240,bon:'taxi',bn:"KLAXON D'OR",bd:'SCORE x2 + AIMANT 20 S',snd:'honk'},
};
const BOSS_BY={desert:['camel','scorpion'],oasis:['camel','scorpion'],savanna:['lion','ostrich'],forest:['gorilla'],falls:['gorilla','croc'],river:['croc','hippo'],lake:['hippo','croc'],wetland:['croc','hippo'],
 beach:['crab'],island:['crab'],mountain:['vulture','gorilla'],highland:['vulture','ostrich'],city:['taxi','mask'],souk:['taxi','mask'],medina:['taxi','mask'],village:['mask','lion']};
const BOSS_CO={sn:'kank',gm:'kank',gw:'kank',wgd:'bida',sol:'robot',kmt:'sphinx',ksh:'sphinx',eg:'sphinx',sba:'sphinx',crt:'warel',edo:'warel',ash:'warel',knb:'warel',msi:'buffalo',shr:'camel',zul:'buffalo',gzb:'buffalo'};
const bossFor=sc=>(BOSS_CO[sc.c]&&(sc.c==='sol'||Math.random()<.8))?BOSS_CO[sc.c]:pick(BOSS_BY[sc.t]||['lion']);
function bossDims(d){const im=bossImg(d,0),s=d.s/(im.hd||1);return [im.width*s/RS,im.height*s/RS];}

function giveBossBonus(d,x,y){
  const k=d.bon;
  if(k==='wings')G.pw.wings=15;else if(k==='fever')G.pw.fever=12;else if(k==='speed')G.pw.speed=15;else if(k==='giant')G.pw.giant=12;
  else if(k==='shield'){G.pw.shield=1;G.lives=Math.min(9,G.lives+2);}else if(k==='magnet')G.pw.magnet=20;else if(k==='x2')G.pw.x2=30;
  else if(k==='taxi'){G.pw.x2=20;G.pw.magnet=20;}
  else if(k==='rain')G.cauriRain=50;
  else if(k==='kank'){G.pw.shield=1;G.lives=Math.min(9,G.lives+2);}
  else if(k==='bida'){G.cauriRain=150;G.pw.x2=30;G.lives=Math.min(9,G.lives+2);}
  SAVE.boss=SAVE.boss||{};const key=Object.keys(BOSSES).find(b=>BOSSES[b]===d);SAVE.boss[key]=(SAVE.boss[key]||0)+1;persist();
  G.cheerT=2;const pts=d.hard?25000:5000;G.score+=pts*(G.pw.x2>0?2:1);G.bossWins=(G.bossWins||0)+1;
  G.evBan={t:0,txt:d.win||('BOSS VAINCU ! '+d.bn)};floatText(x,y-40,d.bd,'#58f898');floatText(x,y-56,'+'+pts,'#f8b800');
  sfx('fanfare');setTimeout(()=>sfx('power'),900);auMood(G.pw.fever>0?'sped':'normal');
}
// ---------- boss du mode Aventure ----------
function advBoss(A,e0){
  const ax0=e0+60,ax1=ax0+440,key=bossFor(A.scs[7]),d=BOSSES[key],[w,h]=bossDims(d);
  A.ax0=ax0;A.ax1=ax1;
  A.solids.push({x:ax0-18,y:GY-230,w:18,h:230,k:'gate',closed:false,mat:'#787878'},{x:ax1,y:GY-230,w:18,h:230,k:'gate',closed:true,mat:'#787878'});
  for(let i=0;i<3;i++)A.coins.push({x:ax0+120+i*90,y:GY-120});
  A.planks.push({x:ax0+60,y:GY-78,w:70},{x:ax1-130,y:GY-78,w:70});
  return {key,d,x:ax1-w-40,y:d.fly?GY-130:GY,vx:0,vy:0,w,h,hp:d.hp||3,max:d.hp||3,inv:0,face:-1,ai:0,act:['tired'],t:0,st:'wait',proj:[],waves:[],fr:0,n:0,go:0,ground:true};
}
function bossNext(b){b.act=b.d.seq[b.ai++%b.d.seq.length];b.t=0;b.n=b.act[1]||1;b.go=0;b.vx=0;}
function updBoss(dt,prevY){
  const b=G.boss,p=G.p,A=G.A,d=b.d;if(!b||b.st==='gone')return;
  if(b.st==='wait'){if(p.x>A.ax0+30){b.st='intro';b.t=0;A.solids.forEach(s=>{if(s.k==='gate')s.closed=true;});sfx('door');setTimeout(()=>sfx('boss'),250);G.evBan={t:0,txt:'BOSS : '+d.n};auMood('sped');G.shake=.3;}return;}
  b.t+=dt;b.fr+=dt*(b.act[0]==='charge'&&b.go?14:6);if(b.inv>0)b.inv-=dt;
  if(b.st==='intro'){if(b.t>1.8){b.st='act';sfx(d.snd);bossNext(b);}return;}
  if(b.st==='dying'){b.vy+=900*dt;b.y+=b.vy*dt;if(b.y>HH+120)b.st='gone';return;}
  const spd=d.sp*(1+(b.max-b.hp)*.2),cx=b.x+b.w/2,act=b.act[0];
  const flying=d.fly&&act!=='tired';
  if(!flying){b.vy+=1200*dt;b.y+=b.vy*dt;if(b.y>=GY){if(!b.ground&&b.vy>350){G.shake=.25;sfx('stomp');puff(cx-G.dist,GY,8);if(act==='quake'&&!b.qk){b.qk=1;b.waves.push({x:cx,dir:-1,life:2.4},{x:cx,dir:1,life:2.4});sfx('thunder');G.shake=.5;}}b.y=GY;b.vy=0;b.ground=true;}else b.ground=false;}
  switch(act){
    case 'charge':
      if(!b.go){b.face=p.x<cx?-1:1;b.x+=Math.sin(b.t*60)*.6;if(b.t>.8-(b.max-b.hp)*.12){b.go=1;b.vx=b.face*spd;sfx(d.snd);}}
      else{b.x+=b.vx*dt;if(Math.random()<.3)puff(b.x+(b.face<0?b.w:0)-G.dist,GY,1);
        if(b.x<A.ax0+2||b.x+b.w>A.ax1-2){b.x=clamp(b.x,A.ax0+2,A.ax1-2-b.w);G.shake=.35;sfx('bump');bossNext(b);}}
      break;
    case 'hop':
      if(b.ground){b.vx=0;if(b.t>.35){if(b.n<=0){bossNext(b);break;}b.n--;b.t=0;b.face=p.x<cx?-1:1;b.vy=-470;b.vx=clamp((p.x-cx)*1.3,-spd,spd);sfx('jump');}}
      else b.x=clamp(b.x+b.vx*dt,A.ax0+2,A.ax1-2-b.w);
      break;
    case 'throw':
      b.face=p.x<cx?-1:1;if(b.t>.55){b.t=0;if(b.n<=0){bossNext(b);break;}b.n--;const x0=b.face<0?b.x+4:b.x+b.w-4,y0=b.y-b.h*.75,T=.9;
        b.proj.push({x:x0,y:y0,vx:(p.x-x0)/T,vy:(GY-8-y0-300*T*T)/T,e:b.act[2]||'⭐',life:3});sfx('jump2');}
      break;
    case 'quake':if(b.t<.05&&b.ground){b.vy=-560;b.qk=0;b.face=p.x<cx?-1:1;}if(b.ground&&b.t>.6)bossNext(b);break;
    case 'dive':
      if(!d.fly){bossNext(b);break;}
      if(b.t<1.1){b.x+=((p.x-b.w/2)-b.x)*dt*2.5;b.y+=((GY-140+Math.sin(b.t*6)*8)-b.y)*dt*4;b.tx=p.x;b.face=p.x<cx?-1:1;}
      else if(!b.go){b.y+=420*dt;b.x+=((b.tx-b.w/2)-b.x)*dt*3;if(b.y>=GY){b.y=GY;b.go=1;G.shake=.3;sfx('stomp');b.t=1.1;}}
      else if(b.t>1.6){b.y-=300*dt;if(b.y<GY-130)bossNext(b);}
      b.x=clamp(b.x,A.ax0+2,A.ax1-2-b.w);break;
    case 'tired':if(b.t>1.9-(b.max-b.hp)*.3)bossNext(b);break;
  }
  // projectiles et ondes de choc
  for(const q of b.proj){q.vy+=600*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.life-=dt;if(q.y>GY-6){q.y=GY-6;q.vy=-q.vy*.4;q.vx*=.6;}
    if(Math.abs(q.x-p.x)<9&&q.y>p.y-28&&q.y<p.y+2){q.life=0;if(G.pw.fever>0||G.pw.giant>0)burst(q.x-G.dist,q.y,'#fcfcfc',8);else hurtAdv(false);}}
  b.proj=b.proj.filter(q=>q.life>0);
  for(const w of b.waves){w.x+=w.dir*230*dt;w.life-=dt;if(p.ground&&Math.abs(w.x-p.x)<10&&!(G.pw.fever>0||G.pw.giant>0))hurtAdv(false);if(w.x<A.ax0||w.x>A.ax1)w.life=0;}
  b.waves=b.waves.filter(w=>w.life>0);
  // contact
  const bx0=b.x+4,bx1=b.x+b.w-4,by0=b.y-b.h,by1=b.y;
  if(p.x+6>bx0&&p.x-6<bx1&&p.y>by0+3&&p.y-26<by1){
    if((p.vy>0&&prevY<=by0+12)||((G.pw.fever>0||G.pw.giant>0))){if(b.inv<=0)hitBoss(b);if(p.vy>0){p.vy=INPUT.jumpHeld?-520:-440;p.jumps=1;}}
    else if(act==='tired'){p.vx=(p.x<cx?-1:1)*200;}
    else if(b.inv<=0)hurtAdv(false);
  }
}
function hitBoss(b){
  b.hp--;b.inv=1.3;G.shake=.35;sfx('bosshit');setTimeout(()=>sfx(b.d.snd),120);floatText(b.x+b.w/2-G.dist,b.y-b.h-8,b.hp>0?pick(['AÏE !','OUILLE !','GRRR !','PAS JUSTE !']):'K.O. !','#fcfcfc');
  burst(b.x+b.w/2-G.dist,b.y-b.h,'#f8b800',14);
  if(b.hp<=0){b.st='dying';b.vy=-320;b.proj=[];b.waves=[];G.A.solids.forEach(s=>{if(s.k==='gate')s.closed=false;});giveBossBonus(b.d,G.p.x-G.dist,G.p.y);
    for(let i=0;i<24;i++)G.A.coins.push({x:G.A.ax0+20+Math.random()*400,y:-20-Math.random()*200,fall:1,vy:rnd(40,120)});}
  else{b.ai=b.ai%b.d.seq.length;bossNext(b);if(b.act[0]==='tired')bossNext(b);}
}
function drawBossNative(b,x,y,t){
  const d=b.d,im=bossImg(d,Math.floor(b.fr),b.hp),s=d.s/(im.hd||1),dw=Math.round(im.width*s),dh=Math.round(im.height*s);
  ctx.save();ctx.translate(Math.round(x)+(b.face>0?dw:0),Math.round(y)+1);ctx.scale(b.face>0?-1:1,b.st==='dying'?-1:1);
  if(b.inv>0&&Math.floor(b.inv*14)%2)ctx.globalAlpha=.45;ctx.drawImage(im,0,-dh,dw,dh);ctx.restore();
  if(b.st==='dying'||d.nocrown)return;
  // couronne
  const cx=Math.round(x+dw/2),cy=Math.round(y-dh-6);R(ctx,cx-6,cy+2,13,3,'#f8b800');for(const k of [-6,0,6])R(ctx,cx+k,cy-1,1,3,'#f8b800');R(ctx,cx,cy+3,1,1,'#e40058');
  if(b.act&&b.act[0]==='tired'){for(let i=0;i<3;i++){const a=t*6+i*2.1;R(ctx,Math.round(cx+Math.cos(a)*10),Math.round(cy-4+Math.sin(a)*3),2,2,'#f8d878');}}
  if(b.act&&b.act[0]==='charge'&&!b.go&&Math.floor(t*10)%2)txt('!',cx,cy-14,'#e40058','center');
}
function drawBossBar(b){
  const d=b.d,nm=asc(tr(d.n)),w=Math.max(nm.length*8+16+(b.max||3)*8,120),x=Math.round(NW/2-w/2);
  R(TC,x,37,w,13,'rgba(0,0,0,.7)');txt(nm,x+4,40,'#fcfcfc','left',8,false);
  const n=b.max||3;for(let i=0;i<n;i++)R(TC,x+w-6-(n-i)*8,40,6,7,i<b.hp?'#e40058':'#383838');
}
function drawBossFx(b){
  for(const q of b.proj){const ic=pixIcon(q.e,10);ctx.drawImage(ic,Math.round((q.x-G.dist)*RS-5),Math.round(q.y*RS-5));}
  for(const w of b.waves){const x=Math.round((w.x-G.dist)*RS),y=Math.round(GY*RS);for(let i=0;i<4;i++)R(ctx,x-4+i*3,y-2-((i*7+Math.floor(w.life*20))%5),2,2,'#fce0a8');R(ctx,x-5,y-1,11,2,'#c88848');}
}
// ---------- boss du runner : un duel en pleine course ----------
function rbStart(){
  const key=bossFor(G.sc),d=key==='mask'?Object.assign({},BOSSES.mask,{src:'mask_'+maskKey(G.co.c),n:'LE MASQUE '+MASKS[maskKey(G.co.c)].n}):BOSSES[key],[w,h]=bossDims(d),again=!!(G.beat&&G.beat[key]),hp=(d.hp||3)+(again?1:0);
  // entrée fracassante : il tombe du ciel (ou sort de terre pour Bida), puis il nargue
  const home=PX+250;
  G.rb={key,d,sx:d.fly?W+40:home,y:d.fly?GY-70:d.hard?GY+h:-40,vy:0,w,h,hp,max:hp,inv:0,st:d.fly?'enter':d.hard?'rise':'drop',t:0,n:3,proj:[],fr:0,face:-1,rage:again?1.25:1,again,say:null,sayT:0,dance:0};
  if(d.dur&&G.ev)G.ev.dur=Math.max(G.ev.dur,d.dur);
  G.evBan={t:0,txt:again?'LE RETOUR : '+d.n+' !':d.trial?'ÉPREUVE DU KANKOURANG : PROUVE TON COURAGE !':d.hard?'BIDA SORT DU PUITS ! 7 TÊTES À VAINCRE':'BOSS : '+d.n+' ! SAUTE-LUI DESSUS'};if(META_READY)cardShow(d.trial?'kank':d.hard?'bida':null);sfx('boss');setTimeout(()=>sfx(d.snd),400);auMood('sped');
}
function rbUpdate(dt,prevY){
  const b=G.rb,p=G.p,d=b.d;if(!b)return;b.t+=dt;b.fr+=dt*8;if(b.inv>0)b.inv-=dt;
  if(b.st==='dying'){b.vy+=900*dt;b.y+=b.vy*dt;b.sx-=40*dt;if(b.y>HH+120){G.rb=null;if(G.ev&&G.ev.k==='boss')endEvent();}return;}
  const taunt=()=>{b.st='taunt';b.t=0;b.dance=1.3;bossSay(b,b.again?RETURN:[TAUNT_BY[b.key]||pick(TAUNT)],1);sfx(d.snd);};
  if(b.st==='drop'){b.vy+=1300*dt;b.y+=b.vy*dt;if(b.y>=GY){b.y=GY;b.vy=0;G.shake=.55;sfx('stomp');puff(b.sx+b.w/2,GY,14);burst(b.sx+b.w/2,GY-4,'#fce0a8',10);taunt();}return;}
  if(b.st==='rise'){b.y-=55*dt;G.shake=Math.max(G.shake,.12);if(Math.random()<.4)puff(b.sx+rnd(0,b.w),GY,1);if(b.y<=GY){b.y=GY;taunt();}return;}
  if(b.dance>0){b.dance-=dt;b.face=Math.floor(b.dance*5)%2?1:-1;if(b.dance<=0)b.face=-1;}
  if(b.st==='taunt'){if(!d.fly&&b.y>=GY&&Math.floor(b.t*4)!==Math.floor((b.t-dt)*4))b.vy=-160;if(!d.fly){b.vy+=1200*dt;b.y=Math.min(GY,b.y+b.vy*dt);}if(b.t>1.4){b.st='throw';b.t=0;b.n=3;}return;}
  if(b.st==='throw'&&!SACRED.has(b.key)&&Math.random()<dt*.22){bossSay(b,TAUNT);b.dance=.6;}
  if(b.st==='flee'){b.sx+=260*dt;if(b.sx>W+80){G.rb=null;if(G.ev&&G.ev.k==='boss')endEvent();}return;}
  const home=PX+250;
  if(!d.fly){b.vy+=1200*dt;b.y+=b.vy*dt;if(b.y>=GY){b.y=GY;b.vy=0;}}
  else if(b.st!=='come')b.y+=((GY-80+Math.sin(b.t*4)*10)-b.y)*dt*3;
  if(b.st==='enter'){b.sx-=160*dt;if(b.sx<=home){b.sx=home;taunt();}}
  else if(b.st==='throw'){if(b.y>=GY&&!d.fly&&Math.random()<.02)b.vy=-260;
    if(b.t>.85){b.t=0;if(b.n<=0){b.st='come';sfx(d.snd);}else{b.n--;sfx('jump2');
      if(d.fly||(d.hard&&b.n%2))b.proj.push({sx:b.sx,y:b.y,vx:-(b.sx-PX)/1.1,vy:-60,g:1,e:b.d.seq.find(a=>a[0]==='throw')?.[2]||'🪶'});
      else b.proj.push({sx:b.sx,y:GY-8,vx:-(150+(b.max-b.hp)*30)*b.rage,vy:0,roll:1,e:b.d.seq.find(a=>a[0]==='throw')?.[2]||'🥥'});}}}
  else if(b.st==='come'){b.sx-=(130+(b.max-b.hp)*25)*b.rage*dt;if(d.fly)b.y+=((GY-4)-b.y)*dt*3;if(b.sx+b.w<PX-40){b.st='back';b.vy=-420;}}
  else if(b.st==='back'){b.sx+=300*dt;if(b.sx>=home){b.sx=home;b.st='throw';b.t=0;b.n=2+(b.max-b.hp);}}
  for(const q of b.proj){q.sx+=q.vx*dt;if(q.g){q.vy+=500*dt;q.y+=q.vy*dt;if(q.y>GY-6){q.y=GY-6;q.vy*=-.4;}}else{q.y=GY-8-Math.abs(Math.sin(b.t*10))*4;}
    if(!q.hit&&Math.abs(q.sx-PX)<8&&q.y>p.y-28&&q.y<p.y+2){q.hit=1;if(G.pw.fever>0||G.pw.giant>0)burst(q.sx,q.y,'#fcfcfc',8);else hurt();}}
  b.proj=b.proj.filter(q=>!q.hit&&q.sx>-30);
  const bx0=b.sx+4,bx1=b.sx+b.w-4,by0=b.y-b.h;
  if(PX+5>bx0&&PX-5<bx1&&p.y>by0+3&&p.y-26<b.y){
    if((p.vy>0&&prevY<=by0+12)||G.pw.fever>0||G.pw.giant>0){if(b.inv<=0){b.hp--;b.inv=1.2;G.shake=.3;sfx('bosshit');burst(b.sx+b.w/2,by0,'#f8b800',14);floatText(b.sx+b.w/2,by0-8,d.trial?(b.hp>0?'COURAGE !':'RESPECT !'):d.hard&&b.hp>0?'UNE TÊTE DE MOINS !':b.hp>0?'AÏE !':'K.O. !');
        if(b.hp<=0){G.beat=G.beat||{};G.beat[b.key]=(G.beat[b.key]||0)+1;bossSay(b,SACRED.has(b.key)?['TU ES DIGNE !']:BYE,1);if(d.trial||d.hard){b.st='flee';b.proj=[];}else{b.st='dying';b.vy=-320;b.proj=[];}giveBossBonus(d,PX,p.y);}else{b.st='back';b.vy=-420;if(!SACRED.has(b.key))bossSay(b,OUCH,1);}}
      if(p.vy>0){p.vy=-520;p.jumps=1;}}
    else if(b.inv<=0&&!b.bit){b.bit=1;hurt();setTimeout(()=>{if(G.rb)G.rb.bit=0;},900);}
  }
}
function rbRender(t){
  const b=G.rb;if(!b)return;
  drawBossNative(b,b.sx*RS,b.y*RS,t);
  for(const q of b.proj){const ic=pixIcon(q.e,10);ctx.drawImage(ic,Math.round(q.sx*RS-5),Math.round(q.y*RS-5));}
  if(b.st!=='dying')drawBossBar(b);
}
// ---------- nuit, coucher de soleil, météo ----------
const NIGHT_SKY=['#000000','#0c1030'];
const todScene=(sc,tod)=>tod==='night'?{...sc,n:1,s:0,daySky:sc.n?sc.daySky:(sc.s?null:sc.sky),sky:NIGHT_SKY}:tod==='dusk'?{...sc,s:1,n:0,sky:['#e8603c','#fcd27a']}:sc;
let NCV=null;
function drawDark(alpha,lights){
  if(!NCV){NCV=document.createElement('canvas');NCV.width=NW;NCV.height=NH;}
  const c=NCV.getContext('2d');c.globalCompositeOperation='source-over';c.clearRect(0,0,NW,NH);c.fillStyle='rgba(8,12,70,'+alpha+')';c.fillRect(0,0,NW,NH);
  c.globalCompositeOperation='destination-out';
  for(const [x,y,r] of lights){if(x<-r||x>NW+r)continue;const g=c.createRadialGradient(x,y,2,x,y,r);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(.55,'rgba(0,0,0,.75)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);}
  c.globalCompositeOperation='source-over';ctx.drawImage(NCV,0,0);
}
function drawFireflies(t,n=16){for(let i=0;i<n;i++){const x=((i*73+Math.sin(t*.7+i)*24+t*5*(i%3-1))%NW+NW)%NW,y=70+((i*41)%85)+Math.sin(t*1.3+i*2)*8,b=Math.sin(t*3+i*1.7);
  if(b>-.3){if(b>.6){ctx.fillStyle='rgba(184,248,24,.35)';ctx.fillRect(Math.round(x)-1,Math.round(y)-1,3,3);}ctx.fillStyle=i%3?'#B8F818':'#F8D878';ctx.fillRect(Math.round(x),Math.round(y),1,1);}}}
function drawMoon(t){const x=262,y=34;ctx.fillStyle='rgba(252,252,220,.25)';ctx.beginPath();ctx.arc(x,y,14,0,7);ctx.fill();C(ctx,x,y,9,'#fcfcdc');C(ctx,x+4,y-2,7,'rgba(10,10,60,.85)');}
// ---------- NUIT : clair de lune bleuté (le décor reste lisible) + lumières du pays ----------
// coordonnées logiques (W×HH) ; appelé dans la passe native, avant les ennemis et le héros (qui restent bien visibles)
// couleur → [r,g,b] quel que soit le format (#rgb, #rrggbb, nom) ; jamais de NaN
function rgbOf(c){c=String(c||'');if(/^#[0-9a-f]{3}$/i.test(c))c='#'+c[1]+c[1]+c[2]+c[2]+c[3]+c[3];if(!/^#[0-9a-f]{6}/i.test(c))return [248,184,0];return [1,3,5].map(o=>parseInt(c.slice(o,o+2),16));}
function glow(x,y,r,col,a){const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col.replace('A',a));g.addColorStop(1,col.replace('A',0));ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);}
function drawNight(sc,cam,t,lights){
  // façon Super Mario Bros 3-1 : seul le ciel est noir, le décor garde ses couleurs ; on ajoute juste les lumières du pays
  ctx.save();ctx.setTransform(RS,0,0,RS,0,0);ctx.globalCompositeOperation='lighter';
  const T=sc.t,cols=flagCols(sc.c||G.co.c);
  const FAR=sc.far||[];
  if(FAR.includes('ancient')){const sp=34,off=cam*.08,i0=Math.floor(off/sp)-1;for(let i=i0;i<i0+18;i++){const x=i*sp-off,hv=hsh(i*7+3);if(hv>.86||hsh(i*13+1)>.55)continue;const h=10+hv*16,top=GY-46-h,fl=.8+Math.sin(t*9+i)*.2;glow(x+5.5,top+6.5,7,'rgba(255,150,50,A)',.35*fl);ctx.fillStyle='rgba(255,190,90,.9)';ctx.fillRect(x+4,top+5,3,3);}}
  else if(FAR.includes('skyline')||FAR.includes('medina')){const k=FAR.includes('skyline')?'skyline':'medina',sp=k==='skyline'?26:30,off=cam*.08,base=k==='skyline'?150:160,i0=Math.floor(off/sp)-1;
    for(let i=i0;i<i0+22;i++){const x=i*sp-off,h=(k==='skyline'?30:16)+hsh(i)*(k==='skyline'?60:26),top=base-h+30;for(let r=0;r<h/7;r++)for(let q=0;q<3;q++){if(hsh(i*31+r*7+q)>=.42)continue;ctx.fillStyle='rgba(255,214,120,.55)';ctx.fillRect(x+3+q*7,top+4+r*7,3,3);}}}
  if(['village','savanna','highland','wetland','desert','oasis'].includes(T)){const sp=300,off=cam*.6,i0=Math.floor(off/sp)-1;for(let i=i0;i<i0+3;i++){const x=i*sp-off+120+hsh(i)*90;if(x<-60||x>W+60)continue;const fl=.7+Math.sin(t*13+i)*.15+Math.sin(t*7.3)*.1;
    glow(x,GY-10,40,'rgba(255,140,40,A)',.22*fl);ctx.fillStyle='rgba(255,170,60,.95)';ctx.fillRect(x-3,GY-12-fl*5,6,10);ctx.fillStyle='rgba(255,240,170,.9)';ctx.fillRect(x-1,GY-9-fl*3,2,5);
    for(let k=0;k<4;k++){const ph=(t*.7+k*.25+hsh(i+k))%1;ctx.fillStyle=`rgba(255,200,90,${1-ph})`;ctx.fillRect(x+Math.sin(ph*9+k)*6,GY-16-ph*40,1,1);}}}
  if(T==='forest'||T==='falls'){const sp=90,off=cam*.7,i0=Math.floor(off/sp)-1;for(let i=i0;i<i0+7;i++){const x=i*sp-off+hsh(i)*40,y=GY-24-hsh(i+3)*40;if(Math.sin(t*.9+i*2.1)>.2&&Math.floor(t*3+i)%7){ctx.fillStyle='rgba(248,240,120,.9)';ctx.fillRect(x,y,2,1);ctx.fillRect(x+5,y,2,1);}}}
  if(['beach','island','lake','river','wetland'].includes(T)){for(let r=0;r<10;r++){const y=GY-50+r*4,w=(6+r*3)*(0.6+0.4*Math.sin(t*3+r));ctx.fillStyle=`rgba(252,248,210,${.35-r*.025})`;ctx.fillRect(393-w/2+Math.sin(t*2+r)*3,y,w,1);}}
  // guirlandes : ampoules aux couleurs du drapeau
  {const sp=760,off=cam*.85,i0=Math.floor(off/sp)-1;for(let i=i0;i<i0+3;i++){const x=i*sp-off+200;if(x<-260||x>W+20)continue;for(let k=0;k<=12;k++){const u=k/12,bx=x+1+u*220,by=84+2*u*(1-u)*32+2;const c=cols[k%cols.length],[r,g,b]=rgbOf(c);glow(bx,by,6,`rgba(${r},${g},${b},A)`,.6*(0.6+0.4*Math.sin(t*4+k)));}}}
  ctx.globalCompositeOperation='source-over';ctx.restore();
  drawMoon(t);
}
function drawDusk(){const g=ctx.createLinearGradient(0,0,0,NH);g.addColorStop(0,'rgba(248,88,40,.28)');g.addColorStop(.7,'rgba(248,160,68,.12)');g.addColorStop(1,'rgba(248,120,88,0)');ctx.fillStyle=g;ctx.fillRect(0,0,NW,NH);}
function drawWeather(kind,t){
  if(!kind)return;
  if(kind==='rain'){ctx.fillStyle='rgba(60,188,252,.75)';for(let i=0;i<70;i++){const x=((i*53+t*-60)%NW+NW)%NW,y=((i*97+t*260)%(NH+20))-10;ctx.fillRect(Math.round(x),Math.round(y),1,4);}
    if(G.flashT>0){ctx.fillStyle='rgba(252,252,252,'+(G.flashT*4)+')';ctx.fillRect(0,0,NW,NH);}}
  else if(kind==='sand'){ctx.fillStyle='rgba(216,160,96,.32)';ctx.fillRect(0,0,NW,NH);ctx.fillStyle='#fce0a8';for(let i=0;i<60;i++){const x=((i*71-t*320)%NW+NW)%NW,y=(i*37)%NH;ctx.fillRect(Math.round(x),Math.round(y),3,1);}}
  // feuilles : de vraies petites feuilles qui tournoient (plus de points isolés dans le ciel)
  else if(kind==='leaves'){for(let i=0;i<7;i++){const x=Math.round(((i*97-t*38)%NW+NW)%NW+Math.sin(t*1.6+i)*8),y=Math.round(((i*61+t*24)%(NH*.75)))+8,f=Math.floor(t*4+i)%4,col=i%3?'#58a828':'#d88828',dk=i%3?'#2c7418':'#a85818';
    if(f%2===0){ctx.fillStyle=col;ctx.fillRect(x,y,4,2);ctx.fillRect(x+1,y-1,2,1);ctx.fillRect(x+1,y+2,2,1);ctx.fillStyle=dk;ctx.fillRect(x,y+1,4,1);}else{ctx.fillStyle=col;ctx.fillRect(x+1,y-1,2,4);ctx.fillStyle=dk;ctx.fillRect(x+1,y,1,3);}}}
  else if(kind==='mist'){for(let i=0;i<4;i++){const x=((i*140-t*12)%(NW+160)+NW+160)%(NW+160)-120,y=90+i*18;ctx.fillStyle='rgba(252,252,252,.16)';ctx.fillRect(Math.round(x),y,160,10);ctx.fillRect(Math.round(x)+20,y-4,110,4);}}
  else if(kind==='confetti'){for(let i=0;i<40;i++){const x=((i*47+Math.sin(t+i)*10)%NW+NW)%NW,y=((i*31+t*50)%(NH+10))-5;ctx.fillStyle=['#f8b800','#e40058','#00a800','#3cbcfc','#fcfcfc'][i%5];ctx.fillRect(Math.round(x),Math.round(y),2,2);}}
}
function weatherFor(sc){const r=Math.random(),t=sc.t;if(sc.storm)return 'sand';if(sc.c==='shr'&&(t==='desert'||t==='oasis'))return r<.55?'sand':null;if(sc.safari&&t!=='city'&&r<.5)return r<.12?'rain':'leaves';
  if((t==='desert'||t==='oasis')&&r<.35)return 'sand';if(['forest','falls','mountain','highland'].includes(t)&&r<.35)return 'mist';
  if(!['desert','oasis'].includes(t)&&r<.22)return 'rain';if(['savanna','forest','village'].includes(t)&&r<.45)return 'leaves';return null;}
function tickWeather(dt,kind){if(G.flashT>0)G.flashT-=dt;if(kind==='rain'&&Math.random()<dt*.25){G.flashT=.22;G.shake=.15;setTimeout(()=>sfx('thunder'),200);}}
// ---------- montures du mode Aventure ----------
VEH.sol='NAVETTE SOLAIRE';
const MOUNTS={desert:'camel',oasis:'camel',savanna:'zebra',village:'zebra',highland:'ostrich',mountain:'ostrich',city:'moto',souk:'moto',medina:'moto'};
const MOUNTNM={camel:'DROMADAIRE',zebra:'ZÈBRE',ostrich:'AUTRUCHE',moto:'MOTO-TAXI'};
const MOUNTSND={camel:'grunt',zebra:'neigh',ostrich:'squawk',moto:'honk'};
