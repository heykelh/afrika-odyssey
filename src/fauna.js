// ===================== ANIMAUX DU DÉCOR ET FOULE EN VRAI PIXEL ART =====================
const FAUNA={
 elephant:{pal:{G:'#7C7C7C',g:'#383838',W:'#F8F8F8',E:'#181818',P:'#F8A4C0'},r:[
  "......gggggg..............","....gGGGGGGGg.............","...gGGGGGGGGGg.GGGGGGGG...","..gGGEGGPPPGGgGGGGGGGGGG..","..GGGGGGPPPGGGGGGGGGGGGGG.","..GGGGGGPPGGGGGGGGGGGGGGG.",
  ".WWGGGGGGGGGGGGGGGGGGGGGGg","W.GGGGGGGGGGGGGGGGGGGGGGG.","..GG.GGGGGGGGGGGGGGGGGGGG.","..GG..GGGGGGGGGGGGGGGGGG..","..GG..GGGGGGGGGGGGGGGGGG..","..GG...GGGG.GGGG.GGG.GGG..",
  "..GGg..GGGG.GGGG.GGG.GGG..","...g...GGGG.GGGG.GGG.GGG..",".......gggg.gggg.ggg.ggg.."]},
 giraffe:{pal:{Y:'#F8B800',B:'#8C5028',E:'#181818',K:'#5C3418'},r:[
  "..KK............","..YY............",".YYYY...........","EYYYYY..........","YYYYY...........","...YB...........","...YY...........","...BY...........","...YY...........","...YB...........",
  "...YYY..........","...BYY..........","...YYBY.........","....YYYYYYYYYYY.","....YBYYBYYBYYYK","....YYYBYYYBYYY.","....YBYYYBYYYBY.",".....YYYYYYYYYY.",".....YY.Y...YY.Y",
  ".....YY.Y...YY.Y",".....YY.Y...YY.Y",".....YY.Y...YY.Y",".....KK.K...KK.K"]},
 flamingo:{pal:{P:'#F8A4C0',M:'#F85898',E:'#181818',K:'#181818'},r:[
  "..PP........",".PPEK.......",".PP.KK......",".P..........","..P.........","..P.........","...P........","...P........","...PPPPP....","..PPMMMPPP..",
  "...PPPPPPPPP",".....PPPP...","......P.....","......P.....","......P.....","......PP....","......P.....","......P.....",".....PP....."]},
 cow:{pal:{H:'#F8D878',W:'#F8F8F8',w:'#BCBCBC',E:'#181818',K:'#383838'},r:[
  "H...H.................",".HWWH.................","..WEW......ww.........","..WWW.....wwww........","..WWWWWWWWWWWWWWWWWW..","..KWWWWWWWWWWWWWWWWWW.",
  "...WWWWwwWWWWWWWWWWWWK","....WWWwwwWWWWWWWWWW.K","....WWWWWWWWWWWWWWWW..",".....WWWWWWWWWWWWWW...",".....WW.WW.....WW.WW..",".....WW.WW.....WW.WW..",".....WW.WW.....WW.WW..",".....KK.KK.....KK.KK.."]},
 antelope:{pal:{H:'#383838',Y:'#C86838',W:'#F8F8F8',E:'#181818',K:'#5C3418'},r:[
  ".H.H..............",".H.H..............","..HH..............",".YYY..............","EYYY..............","YYYY..............","..YYY.............","...YYYYYYYYYY.....",
  "...YYYYYYYYYYYK...","...YWWWWWWWWYY....","....WWWWWWWWW.....","....Y.Y....Y.Y....","....Y.Y....Y.Y....","....Y..Y..Y..Y....","...KK..K..K..KK..."]},
 lemur:{pal:{G:'#BCBCBC',K:'#181818',W:'#F8F8F8',Y:'#F8B800'},r:[
  "............KG..","............GK..","............KG..",".KK.........GK..","KYKG........KG..","GGGGG.......GK..",".WGGGGGGGGGGG...","..GGGGGGGGGGG...","..GG.G....G.G...","..GG.G....G.G...","..K..K....K.K..."]},
 turtle:{pal:{G:'#00A800',g:'#005800',Y:'#AC7C00',E:'#181818'},r:[
  ".....YYYYY......","...YYgYYYgYY....","..YgYYYgYYYgY...","GGYYYYYYYYYYYG..","GEGGGGGGGGGGGGG.","GGG.GG....GG....","....GG....GG...."]},
 penguin:{pal:{K:'#181818',W:'#F8F8F8',Y:'#F8B800',E:'#F8F8F8'},r:[
  "..KKK....",".KKKKK...","YKEKKK...",".KKWWK...",".KWWWWK..","KKWWWWKK.","KKWWWWKK.","KKWWWWKK.",".KWWWWK..",".KWWWWK..","..KWWK...","..YY.YY.."]},
 horse:{pal:{B:'#8C5028',b:'#3C2010',E:'#181818'},r:[
  "...bb.................","..BBBb................",".BEBBbb...............","BBBBBBb...............","BB.BBBbb..............","....BBBb..............","....BBBBBBBBBBBBBBb...",
  "....BBBBBBBBBBBBBBBbb.",".....BBBBBBBBBBBBBB.bb",".....BBBBBBBBBBBBBB..b",".....BB.BB.....BB.BB..",".....BB.BB.....BB.BB..",".....BB.BB.....BB.BB..",".....BB..BB...BB..BB..",".....bb..bb...bb..bb.."]},
 rhino:{pal:{G:'#9C9C9C',g:'#585858',W:'#F8F8F8',E:'#181818'},r:[
  ".W......................",".WW.....................","..WW.gg.................","..GGGGGGGGGGGGGGGGGG....",".GEGGGGGGGGGGGGGGGGGG...","GGGGGGGGGGGGGGGGGGGGGG..",
  "GGGGGGgGGGGGGGGGGGGGGGg.",".GGGGGgGGGGGGGGGGGGGGG.g","...GGGGGGGGGGGGGGGGGGG..","....GGGGGGGGGGGGGGGGG...","....GGG.GGG....GGG.GGG..","....GGG.GGG....GGG.GGG..","....ggg.ggg....ggg.ggg.."]},
 monkey:{pal:{B:'#8C5028',S:'#F0D0B0',E:'#181818'},r:[
  "..BBB.........",".BSSSB........","BSESESB.......",".BSSSB........","..BBB.......B.",".BBBBB.....B..","BBBBBBB...B...","BB.BBBBBBB....","B..BBBBBB.....","...BB..BB.....","...BB..BB.....","..BB...BB....."]},
};
const FAUNA_MOB={zebra:'zebra',croc:'croc',goat:'goat',gnu:'gnu',sheep:'sheep',chicken:'chicken'};
const FAUNA_BOSS={camel:'camel',lion:'lion',gorilla:'gorilla',hippo:'hippo',ostrich:'ostrich'};
const FC=new Map();
function faunaImg(k,fr){fr=fr%2;if(FAUNA_MOB[k])return mobCanvas(FAUNA_MOB[k],fr);const key=k+fr;if(FC.has(key))return FC.get(key);
  const d=FAUNA[k]||BBMP[FAUNA_BOSS[k]];if(!d)return null;const c=bmpCanvas(fr?legs2(d.r):d.r,d.pal,true);FC.set(key,c);return c;}
// chaque animal : il broute, marche un peu, tourne la tête ; les oiseaux du décor battent des ailes
function drawFaunaPx(c,sc,cam,t){
  if(!sc.a||!sc.a.length)return;const sp=sc.safari?105:230,off=cam*.5,i0=Math.floor(off/sp)-1;
  if(sc.safari)drawJeep(c,cam,t);
  for(let i=i0;i<i0+Math.ceil(W/sp)+3;i++){const k=sc.a[((i%sc.a.length)+sc.a.length)%sc.a.length],im=faunaImg(k,0);if(!im)continue;
    const walk=hsh(i+5)<.45,dir=hsh(i+9)<.5?-1:1,wx=walk?Math.sin(t*.35+i)*28:0,moving=walk&&Math.cos(t*.35+i)*dir<0;
    const fr=moving?Math.floor(t*5+i):Math.floor(t*.8+hsh(i)*3);const img=faunaImg(k,fr);
    const x=i*sp-off+hsh(i)*60+wx,w=img.width/RS*.78,h=img.height/RS*.78,nx=Math.round(x*RS)/RS,face=walk?(Math.cos(t*.35+i)>0?1:-1):dir;
    const y=GY-13-h+((k==='penguin'||k==='lemur')&&Math.floor(t*3+i)%4===0?-1.5:0);
    c.save();c.globalAlpha*=.72;c.translate(nx+(face>0?w:0),Math.round(y*RS)/RS);c.scale(face>0?-1:1,1);c.drawImage(img,0,0,w,h);c.restore();
    if(k==='elephant'&&Math.sin(t*.6+i)>.97){c.fillStyle='rgba(60,188,252,.8)';c.fillRect(nx-6,y+6,3,3);}}
}
// la foule de fête : de vrais petits personnages en tenue du pays qui dansent
const CROWDLOOKS=Array.from({length:10},(_,i)=>({skin:i%SKINS.length,hair:(i*3)%HAIRS.length,hairCol:i%3,eyes:i%2,beard:i%4===1?1:0,tee:i%TEES.length,name:''}));
function drawCrowdPx(c,cam,t,co){
  const sp=30,off=cam*.6,i0=Math.floor(off/sp)-1,out=(co&&(co.npcOut||co.out))||BASE_OUTFIT;
  for(let i=i0;i<i0+22;i++){const look=CROWDLOOKS[((i%10)+10)%10],fr=Math.floor(t*6+i)%3===0?'jump':'stand',sp2=heroSprite(look,i%3?out:BASE_OUTFIT,fr);
    const b=Math.abs(Math.sin(t*5+i*1.3))*3,x=i*sp-off+(hsh(i)-.5)*6,w=sp2.width/RS*.62,h=sp2.height/RS*.62;
    c.save();c.globalAlpha*=.55;const fx=Math.round(x*RS)/RS;c.translate(fx+(i%2?w:0),Math.round((GY-12-h-b)*RS)/RS);c.scale(i%2?-1:1,1);c.drawImage(sp2,0,0,w,h);c.restore();
    if(Math.floor(t*4+i)%5===0){R(c,fx+(i%2?w-3:1),GY-15-h-b-2,3,3,['#f8b800','#e40058','#fcfcfc'][i%3]);}}
}
// ---------- portails : le passage d'un pays à l'autre ----------
// Porte de pierre aux couleurs du pays d'arrivée, vortex animé et étincelles (coordonnées logiques).
function drawPortalGate(c,x,g,co,t,s=1,locked=false){
  if(s<=0.02)return;
  const cols=flagCols(co.c),h=84*s,w=26*s,cy=g-h/2-6*s,pw=8*s;
  // halo au sol
  c.fillStyle='rgba(60,188,252,'+(0.18+0.08*Math.sin(t*4))+')';c.beginPath();c.ellipse(x,g-1,w*1.9,5*s,0,0,7);c.fill();
  // piliers de pierre gravés
  for(const sx of [-1,1]){const px=sx<0?x-w-pw-3*s:x+w+3*s;R(c,px,g-h-8*s,pw,h+8*s,'#6c6c7c');R(c,px,g-h-8*s,2*s,h+8*s,'#9c9cac');R(c,px+pw-2*s,g-h-8*s,2*s,h+8*s,'#4c4c5c');
    for(let k=0;k<4;k++)R(c,px+2*s,g-h+k*20*s,pw-4*s,3*s,k%2?cols[0]:cols[1]);R(c,px-2*s,g-h-12*s,pw+4*s,5*s,'#f8b800');R(c,px-2*s,g-4*s,pw+4*s,4*s,'#585868');}
  // linteau
  R(c,x-w-pw-6*s,g-h-14*s,2*(w+pw+6*s),6*s,'#f8b800');R(c,x-w-pw-6*s,g-h-14*s,2*(w+pw+6*s),2*s,'#fce0a8');
  if(locked){c.fillStyle='rgba(20,20,40,.85)';c.beginPath();c.ellipse(x,cy,w,h/2,0,0,7);c.fill();return;}
  // vortex
  c.save();c.beginPath();c.ellipse(x,cy,w,h/2,0,0,7);c.clip();
  const gr=c.createRadialGradient(x,cy,1,x,cy,h/2);gr.addColorStop(0,'#fcfcfc');gr.addColorStop(.25,cols[0]);gr.addColorStop(.7,cols[1]);gr.addColorStop(1,'#10103c');c.fillStyle=gr;c.fillRect(x-w,cy-h/2,w*2,h);
  c.globalAlpha=.35;drawFlag(c,co.c,x-w*.7,cy-h*.16,w*1.4,h*.32);c.globalAlpha=1;
  for(let i=0;i<9;i++){const r=((i*7+t*34)%(h/2))*1,a0=t*(i%2?3:-3)+i*.9;c.strokeStyle=i%3===0?'#fcfcfc':i%3===1?cols[0]:cols[1];c.lineWidth=1.6*s;c.globalAlpha=.75*(1-r/(h/2));
    c.beginPath();c.ellipse(x,cy,Math.max(1,r*w/(h/2)),Math.max(1,r),0,a0,a0+2.2);c.stroke();}
  c.globalAlpha=1;c.restore();
  // anneau extérieur qui tourne, en segments aux couleurs du drapeau
  for(let k=0;k<12;k++){const a=k/12*6.283+t*1.5;c.strokeStyle=k%2?cols[0]:cols[1];c.lineWidth=3*s;c.beginPath();c.ellipse(x,cy,w+2*s,h/2+2*s,0,a,a+.42);c.stroke();}
  // étincelles en orbite
  for(let k=0;k<8;k++){const a=t*2.2+k*.785,rx=(w+8*s)*Math.cos(a),ry=(h/2+6*s)*Math.sin(a);R(c,x+rx-1,cy+ry-1,2*s,2*s,k%2?'#f8d878':'#fcfcfc');}
}
function portalLabel(xNative,yNative,co,t){const nm=asc(co.n.toUpperCase()).slice(0,16),w=nm.length*8+20,x=Math.round(xNative-w/2),y=Math.round(yNative);
  R(ctx,x,y,w,12,'rgba(0,0,0,.75)');drawFlag(ctx,co.c,x+3,y+2,12,8);txt(nm,x+17,y+2,Math.floor(t*4)%2?'#f8d878':'#fcfcfc','left',8,false);}
// ---------- téléportation : animation en trois temps ----------
function startWarp(co,x,y,then){G.warp={t:0,co,x,y,then,from:G.co};sfx('warp');G.shake=.15;}
function updWarp(dt){const w=G.warp;w.t+=dt;if(w.t>=.8&&!w.done){w.done=1;w.then();G.warp=w;sfx('warpout');}if(w.t>=1.7)G.warp=null;}
const warpHideHero=()=>G&&G.warp&&G.warp.t<1.12;
function drawWarp(){
  const w=G.warp;if(!w)return;const t=w.t,cols=flagCols(w.co.c),cx=Math.round(w.x*RS),cy=Math.round(w.y*RS);
  const hero=heroSprite(SAVE.look,typeof heroOut==='function'?heroOut():G.co.out,'jump');
  if(t<.5){// 1. aspiration : le héros tourne et rétrécit dans le portail
    const k=t/.5;
    for(let i=0;i<40;i++){const a=i*.61+t*9,r=(1-((i/40+k*1.8)%1))*120;ctx.fillStyle=i%3?cols[i%2]:'#fcfcfc';ctx.fillRect(Math.round(cx+Math.cos(a)*r)-1,Math.round(cy+Math.sin(a)*r*.8)-1,2,2);}
    ctx.strokeStyle='#fcfcfc';ctx.lineWidth=2;ctx.globalAlpha=1-k;ctx.beginPath();ctx.ellipse(cx,cy,10+k*40,14+k*50,0,0,7);ctx.stroke();ctx.globalAlpha=1;
    const sc=1-k*.95;ctx.save();ctx.translate(cx,cy);ctx.rotate(k*k*12);ctx.scale(sc,sc);ctx.drawImage(hero,-11,-16);ctx.restore();
    if(k>.7){ctx.fillStyle='rgba(252,252,252,'+((k-.7)/.3*.9)+')';ctx.fillRect(0,0,NW,NH);}
  }else if(t<1.05){// 2. tunnel aux couleurs du pays d'arrivée
    const k=(t-.5)/.55;ctx.fillStyle='#000';ctx.fillRect(0,0,NW,NH);const mx=NW/2,my=NH/2;
    for(let i=0;i<14;i++){const z=((i/14)+t*1.6)%1,r=z*z*260;ctx.strokeStyle=i%3===0?'#fcfcfc':cols[i%2];ctx.globalAlpha=.25+z*.75;ctx.lineWidth=1+z*4;ctx.beginPath();ctx.ellipse(mx,my,r*1.3,r*.8,0,0,7);ctx.stroke();}
    ctx.globalAlpha=1;
    for(let i=0;i<30;i++){const a=i*.837,z=((i*.13+t*2.2)%1),r0=z*z*200,r1=r0+8+z*30;ctx.strokeStyle=i%2?'#fcfcfc':'#f8d878';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(mx+Math.cos(a)*r0,my+Math.sin(a)*r0*.7);ctx.lineTo(mx+Math.cos(a)*r1,my+Math.sin(a)*r1*.7);ctx.stroke();}
    const fw=Math.round(16+k*120),fh=Math.round(fw*.66);drawFlag(ctx,w.co.c,Math.round(mx-fw/2),Math.round(my-fh/2),fw,fh);ctx.strokeStyle='#fcfcfc';ctx.lineWidth=2;ctx.strokeRect(Math.round(mx-fw/2)-1,Math.round(my-fh/2)-1,fw+2,fh+2);
    ctx.save();ctx.translate(mx,my+fh/2+20);ctx.rotate(Math.sin(t*20)*.3);ctx.drawImage(hero,-11,-16);ctx.restore();
    const nm=asc(w.co.n.toUpperCase());txt(nm,mx,16,'#f8b800','center',16);txt(tr('EN ROUTE POUR'),mx,6,'#fcfcfc','center',8,false);
  }else{// 3. arrivée : l'iris s'ouvre sur le portail de sortie, le héros jaillit
    const k=Math.min(1,(t-1.05)/.6),p=G.p,hx=Math.round((G.mode==='adv'?p.x-G.dist:PX)*RS),hy=Math.round((p.y-16)*RS),R0=k*k*360;
    ctx.save();ctx.fillStyle='#000';ctx.beginPath();ctx.rect(0,0,NW,NH);ctx.moveTo(hx+R0,hy);ctx.arc(hx,hy,R0,0,7,true);ctx.fill('evenodd');ctx.restore();
    for(let r=0;r<4;r++){const rr=8+k*70+r*10;ctx.strokeStyle=r%2?cols[0]:cols[1];ctx.globalAlpha=1-k;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(hx,hy,rr*.75,rr,0,0,7);ctx.stroke();}
    ctx.globalAlpha=1;
    for(let i=0;i<18;i++){const a=i/18*6.283,rr=6+k*80;R(ctx,Math.round(hx+Math.cos(a)*rr),Math.round(hy+Math.sin(a)*rr),2,2,i%2?'#f8d878':'#fcfcfc');}
    if(t<1.12){const sc=(t-1.05)/.07;ctx.save();ctx.translate(hx,hy);ctx.scale(sc*1.3,sc*1.3);ctx.drawImage(hero,-11,-16);ctx.restore();}
    if(t<1.5){const nm=asc(w.co.n.toUpperCase());txt(nm,NW/2,48,'#f8b800','center',16);}
  }
}

// la jeep du safari qui roule au loin, toit ouvert, jumelles levées
function drawJeep(c,cam,t){const x=((t*14-cam*.2)%(W+160)+W+160)%(W+160)-80,y=GY-30+Math.sin(t*9)*.4;
  R(c,x,y,34,9,'#6c7c3c');R(c,x+4,y-7,22,7,'#8c9c4c');R(c,x+6,y-6,7,5,'#a4e4fc');R(c,x+15,y-6,7,5,'#a4e4fc');R(c,x+3,y-9,26,2,'#3c4c1c');
  R(c,x+9,y-12,3,4,'#8c5028');R(c,x+17,y-13,3,5,'#3c2010');R(c,x+16,y-14,5,2,'#181818');
  for(const wx of [x+7,x+27]){C(c,wx,y+9,4,'#181818');C(c,wx,y+9,1.6,'#bcbcbc');}if(Math.floor(t*6)%2)R(c,x-5,y+7,4,2,'rgba(200,170,120,.6)');}
