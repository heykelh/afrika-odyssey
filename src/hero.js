// ===================== PERSONNAGE =====================
const SKINS=['#f6d0b1','#e5b48a','#c98b5a','#a8693e','#8a5230','#6b3d22','#4a2a17'];
const HAIRS=[['court','Court'],['afro','Afro'],['tresses','Tresses'],['locks','Locks'],['chignon','Chignon'],['crete','Crête'],['chauve','Chauve'],
 ['degrade','Dégradé'],['waves','Waves'],['vanilles','Vanilles'],['puffs','Afro puffs'],['bantu','Bantu knots'],['nattes','Nattes'],['boxbraids','Box braids'],['long','Longs'],['queue','Queue de cheval'],['carre','Carré']];
const HAIRCOL=['#1b120c','#4a2e1a','#8a5a2b','#d9a441','#c0392b','#ececec','#6a4cff','#7a1f3d','#f0d080','#e05090','#2e86de','#9a9a9a'];
const EYES=[['normal','Normal'],['joie','Joyeux'],['lunettes','Lunettes'],['soleil','Lunettes de soleil']];
const TEES=['#ff6b35','#2ec4b6','#e71d36','#7b2cbf','#ffbe0b','#3a86ff','#06d6a0','#f15bb5','#1b1b1b','#f2f2f2','#7a7f88','#8c5a2b'];
const DEFAULT_LOOK={skin:3,hair:1,hairCol:0,eyes:0,beard:0,tee:0,name:'Kofi',sex:0,top:0,pants:0,shoes:0,acc:0};
const SEXES=[[0,'Homme'],[1,'Femme']];
const BEARDS=[[0,'Sans'],[1,'Barbe'],[2,'Moustache'],[3,'Bouc'],[4,'Barbe courte']];
const ACCS=[['none','Aucun'],['boucles','Boucles d’oreilles'],['creoles','Créoles'],['collier','Collier de perles'],['casquette','Casquette'],['bandeau','Bandeau'],['foulard','Foulard']];
const TOPS=[['tee','T-shirt'],['maillot','Maillot'],['debardeur','Débardeur'],['sweat','Sweat'],['crop','Haut court'],['robe','Robe']];
const PANTS=['#2058c0','#1b1b1b','#f2f2f2','#c8a070','#2e7d32','#7b2cbf','#c0392b','#f8b800'];
const SHOES=['#e40058','#fcfcfc','#1b1b1b','#f8b800','#3cbcfc','#8c5028','#00a800'];
const BASE_OUTFIT={t:'base',c:['#ff6b35','#2058c0','#ffffff'],hat:'none',pat:'plain',acc:'none'};

function patFill(c,pat,cols,x,y,w,h){
  const [a,b,d]=cols;c.fillStyle=a;c.fillRect(x,y,w,h);
  if(pat==='stripes'){c.fillStyle=b;for(let yy=y+1;yy<y+h;yy+=3)c.fillRect(x,yy,w,1);}
  else if(pat==='kente'){for(let yy=y,r=0;yy<y+h;yy+=3,r++)for(let xx=x,k=0;xx<x+w;xx+=3,k++){c.fillStyle=[a,b,d][(r+k)%3];c.fillRect(xx,yy,3,3);}c.fillStyle='rgba(0,0,0,.25)';for(let xx=x;xx<x+w;xx+=6)c.fillRect(xx,y,.5,h);}
  else if(pat==='check'){c.fillStyle=b;for(let yy=y;yy<y+h;yy+=4)c.fillRect(x,yy,w,1.2);for(let xx=x;xx<x+w;xx+=4)c.fillRect(xx,y,1.2,h);}
  else if(pat==='dots'||pat==='wax'){c.fillStyle=b;for(let yy=y+1,r=0;yy<y+h;yy+=3,r++)for(let xx=x+(r%2?1.5:0);xx<x+w;xx+=3){c.beginPath();c.arc(xx,yy,pat==='wax'?1.1:.7,0,7);c.fill();}if(pat==='wax'){c.fillStyle=d;for(let yy=y+2.5,r=0;yy<y+h;yy+=6,r++)for(let xx=x+(r%2?3:0);xx<x+w;xx+=6)c.fillRect(xx,yy,1,1);}}
  else if(pat==='zigzag'){c.strokeStyle=b;c.lineWidth=1;for(let yy=y+2;yy<y+h;yy+=4){c.beginPath();for(let xx=x,k=0;xx<=x+w+2;xx+=2,k++)c.lineTo(xx,yy+(k%2?1.5:-1.5));c.stroke();}c.fillStyle=d;for(let yy=y+4;yy<y+h;yy+=8)c.fillRect(x,yy,w,.8);}
  else if(pat==='border'){c.fillStyle=b;c.fillRect(x,y+h-3,w,3);c.fillStyle=d;c.fillRect(x,y+h-2,w,1);c.fillStyle=b;c.fillRect(x+w/2-.8,y,1.6,h*.45);}
}
function clipPoly(c,pts){c.beginPath();for(let i=0;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);c.closePath();}
function cloth(c,pts,o,col){c.save();clipPoly(c,pts);c.clip();const xs=pts.filter((_,i)=>i%2==0),ys=pts.filter((_,i)=>i%2);const x0=Math.min(...xs),y0=Math.min(...ys);patFill(c,o.pat,col||o.c,x0,y0,Math.max(...xs)-x0,Math.max(...ys)-y0);c.restore();c.strokeStyle='rgba(0,0,0,.28)';c.lineWidth=.6;clipPoly(c,pts);c.stroke();}

// x,y = pieds ; ph = phase de course ; st = état ('run','jump','slide','idle')
function drawHero(c,x,y,ph,st,look,o,sc=1,face=1){
  look=look||DEFAULT_LOOK;o=o||BASE_OUTFIT;
  const skin=SKINS[look.skin]||SKINS[3],hc=HAIRCOL[look.hairCol]||HAIRCOL[0];
  c.save();c.translate(x,y);c.scale(sc*face,sc);
  if(st==='slide'){c.translate(0,0);c.rotate(-.9);c.translate(4,2);}
  const run=st==='run',air=st==='jump';
  const sw=run?Math.sin(ph):air?.6:st==='slide'?.9:0;
  const legL=run?Math.sin(ph)*4:air?-3:0, legR=run?-Math.sin(ph)*4:air?3:0;
  const liftL=run?Math.max(0,Math.cos(ph))*2.5:air?3:0, liftR=run?Math.max(0,-Math.cos(ph))*2.5:air?1:0;
  const bob=run?Math.abs(Math.sin(ph))*-1.2:0;
  c.translate(0,bob);
  const pants=o.t==='base'?'#2b4c7e':o.t==='suit'?o.c[1]:o.t==='tunic'||o.t==='cape'?o.c[1]==='#ffffff'?'#e8e8e8':shade(o.c[1],-.25):skin;
  const longRobe=o.t==='robe'||o.t==='dress';
  // ombre
  c.fillStyle='rgba(0,0,0,.18)';c.beginPath();c.ellipse(0,-bob+.5,7,1.6,0,0,7);c.fill();
  // jambes
  c.lineCap='round';
  const leg=(dx,lift,col,shoe)=>{c.strokeStyle=col;c.lineWidth=3.2;c.beginPath();c.moveTo(dx*.4,-10);c.lineTo(dx,-1.5-lift);c.stroke();c.fillStyle=shoe;c.fillRect(dx-1.6,-2.2-lift,4.4,2.2);};
  const shoe=o.t==='suit'?'#7a1f1f':o.t==='base'?'#ffffff':'#5a3a22';
  leg(legR-1,liftR,shade(pants,-.12),shoe);
  // bras arrière
  const sleeve=o.t==='base'?skin:o.t==='wrap'?skin:o.t==='dress'?skin:o.c[0];
  const arm=(ang,col,front)=>{c.strokeStyle=col;c.lineWidth=2.6;c.beginPath();c.moveTo(0,-18);const ax=Math.sin(ang)*6,ay=-18+Math.cos(ang)*8;c.lineTo(ax,ay);c.stroke();c.fillStyle=skin;c.beginPath();c.arc(ax,ay,1.4,0,7);c.fill();return [ax,ay];};
  if(o.t!=='cape')arm(-sw*.9-.2,shade(sleeve,-.15));
  leg(legL+1,liftL,pants,shoe);
  // corps / tenue
  const T=o.t;
  if(T==='base'){c.fillStyle=TEES[look.tee]||o.c[0];c.fillRect(-5,-20,10,11);c.fillStyle='rgba(255,255,255,.35)';c.fillRect(-1,-17,4,3);c.fillStyle='#2b4c7e';c.fillRect(-5,-10,10,2);}
  else if(T==='robe'){cloth(c,[-5,-20,5,-20,8,-2,-8,-2],o);}
  else if(T==='tunic'){cloth(c,[-5,-20,5,-20,6.5,-6,-6.5,-6],o);}
  else if(T==='wrap'){cloth(c,[-5,-19,5,-19,6,-5,-6,-5],o);c.fillStyle=o.c[1];c.save();clipPoly(c,[-5,-19,5,-19,6,-5,-6,-5]);c.clip();c.beginPath();c.moveTo(-6,-20);c.lineTo(-2,-20);c.lineTo(6,-8);c.lineTo(6,-4);c.closePath();c.fill();c.restore();c.fillStyle=skin;c.fillRect(2.5,-20,2.5,3);}
  else if(T==='dress'){cloth(c,[-5,-20,5,-20,4,-12,-4,-12],o);cloth(c,[-4.5,-12,4.5,-12,10,-1,-10,-1],o);c.fillStyle=o.c[1];c.fillRect(-4.5,-13,9,1.6);c.fillStyle=o.c[0];c.beginPath();c.ellipse(-5,-19,2.4,2,0,0,7);c.ellipse(5,-19,2.4,2,0,0,7);c.fill();}
  else if(T==='cape'){c.fillStyle=pants;c.fillRect(-4,-12,8,3);cloth(c,[-6,-21,6,-21,9,-6,-9,-6],o);c.fillStyle=shade(o.c[0],.2);c.fillRect(-9,-8,18,1);}
  else if(T==='suit'){c.fillStyle=o.c[0];c.fillRect(-5.5,-20,11,12);c.fillStyle='#fff';c.beginPath();c.moveTo(-2,-20);c.lineTo(2,-20);c.lineTo(0,-15);c.fill();c.fillStyle=o.c[2];c.fillRect(-.7,-19,1.4,6);c.fillStyle=shade(o.c[0],-.25);c.fillRect(-5.5,-10,11,1);c.fillStyle='#fff';c.fillRect(2.5,-17,1.5,1.5);}
  // accessoires sur le corps
  if(o.acc==='beads'){const cols=['#e63946','#f1faee','#ffb703','#219ebc','#2a9d8f'];for(let i=0;i<9;i++){c.fillStyle=cols[i%5];c.beginPath();c.arc(-4+i,-19.5+Math.sin(i/8*Math.PI)*2.4,1,0,7);c.fill();}}
  if(o.acc==='netela'){c.fillStyle='rgba(255,255,255,.95)';c.beginPath();c.moveTo(-6,-21);c.lineTo(6,-21);c.lineTo(7,-12);c.lineTo(-7,-14);c.closePath();c.fill();c.fillStyle=o.c[1];c.fillRect(-7,-14,14,1);}
  if(o.acc==='sash'){c.fillStyle=o.c[1];c.fillRect(-5,-13,10,2);}
  if(o.acc==='drum'){c.fillStyle='#8b4513';c.fillRect(-9,-14,5,7);c.fillStyle='#f4e1c1';c.fillRect(-9,-15,5,1.5);c.strokeStyle='#ce1126';c.lineWidth=.6;c.beginPath();c.moveTo(-9,-13);c.lineTo(-4,-8);c.moveTo(-4,-13);c.lineTo(-9,-8);c.stroke();}
  // tête
  const hatCovers=['fez','chechia','turban','tag','moko','gele','straw','bowler','crown','kofia','fila','kufi','horn'].includes(o.hat);
  drawHair(c,look.hair,hc,hatCovers,'back');
  c.fillStyle=skin;c.fillRect(-1.2,-22,2.4,3);
  c.beginPath();c.ellipse(.5,-26,5.2,5.4,0,0,7);c.fill();
  drawHair(c,look.hair,hc,hatCovers,'front');
  // visage
  if(o.hat!=='tag'||true)drawFace(c,look,skin,hc,o.hat==='tag');
  drawHat(c,o.hat,o.hc||o.c[2],o);
  // bras avant
  let hand;
  if(o.t==='cape'){c.fillStyle=skin;c.beginPath();c.arc(4+sw*1.5,-11,1.4,0,7);c.fill();hand=[4,-11];}
  else hand=arm(sw*.9+.2,sleeve);
  if(o.acc==='staff'){c.strokeStyle='#6b4423';c.lineWidth=1.2;c.beginPath();c.moveTo(hand[0],hand[1]-12);c.lineTo(hand[0],hand[1]+9);c.stroke();}
  if(o.acc==='cane'){c.strokeStyle='#222';c.lineWidth=1;c.beginPath();c.moveTo(hand[0],hand[1]);c.lineTo(hand[0]+2,hand[1]+10);c.stroke();c.fillStyle='#d4af37';c.fillRect(hand[0]-1,hand[1]-1,2,2);}
  if(o.acc==='shield'){c.fillStyle='#f4f1e8';c.beginPath();c.ellipse(hand[0]+2,hand[1]-3,3.2,6.5,0,0,7);c.fill();c.fillStyle='#222';c.beginPath();c.ellipse(hand[0]+2,hand[1]-3,3.2,6.5,0,Math.PI/2,Math.PI*1.5);c.fill();c.strokeStyle='#6b4423';c.lineWidth=.6;c.beginPath();c.moveTo(hand[0]+2,hand[1]-10);c.lineTo(hand[0]+2,hand[1]+4);c.stroke();}
  c.restore();
}
function drawHair(c,h,col,covered,layer){
  c.fillStyle=col;
  const key=(HAIRS[h]||HAIRS[0])[0];
  if(layer==='back'){if(covered){if(key==='tresses'||key==='locks'){c.fillRect(-5.2,-26,2,10);c.fillRect(-3.4,-26,1.6,11);}if(key==='afro'){c.beginPath();c.arc(-2,-27,5.6,0,7);c.fill();}return;}
    if(key==='afro'){c.beginPath();c.arc(-1.2,-28.6,7.6,0,7);c.fill();c.fillStyle='rgba(255,255,255,.08)';c.beginPath();c.arc(-3,-32,3,0,7);c.fill();}
    if(key==='tresses')for(let i=0;i<4;i++)c.fillRect(-5.6+i*1.3,-29,1,12+i%2);
    if(key==='locks')for(let i=0;i<5;i++)c.fillRect(-6.2+i*1.4,-30,1.5,10+(i%3));
    if(key==='chignon'){c.beginPath();c.arc(-2,-34,3,0,7);c.fill();}
    return;}
  if(covered)return;
  if(key==='court'){c.beginPath();c.ellipse(0,-29,5.2,3,0,Math.PI,0);c.fill();c.fillRect(-5.2,-29,2,4);}
  else if(key==='afro'){c.beginPath();c.ellipse(.3,-29.4,5.6,2.4,0,Math.PI,0);c.fill();c.fillRect(-5.4,-29.6,2.4,5);}
  else if(key==='tresses'){c.beginPath();c.ellipse(0,-29,5.4,3.2,0,Math.PI,0);c.fill();c.fillRect(-5.3,-29,2,5);}
  else if(key==='locks'){c.beginPath();c.ellipse(0,-29.5,5.8,3.6,0,Math.PI,0);c.fill();c.fillRect(-5.8,-29.5,2.4,6);}
  else if(key==='chignon'){c.beginPath();c.ellipse(0,-29,5.2,3,0,Math.PI,0);c.fill();}
  else if(key==='crete'){c.fillRect(-1.5,-35,3,6);c.beginPath();c.ellipse(0,-29.5,4,1.6,0,Math.PI,0);c.fill();}
  else if(key==='chauve'){c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.arc(-1,-29.5,1.4,0,7);c.fill();}
}
function drawFace(c,look,skin,hc,veil){
  const e=(EYES[look.eyes]||EYES[0])[0];
  c.fillStyle='#1a1a1a';
  if(e==='joie'){c.strokeStyle='#1a1a1a';c.lineWidth=.7;c.beginPath();c.arc(1.5,-26,.9,Math.PI,0);c.arc(4.3,-26,.9,Math.PI,0);c.stroke();}
  else if(e==='soleil'){c.fillRect(.2,-27.3,5.4,1.9);c.fillRect(-3.5,-27,4,.6);c.fillStyle='rgba(255,255,255,.5)';c.fillRect(.8,-27,1,.6);}
  else {c.fillRect(1.1,-27,1.1,1.5);c.fillRect(3.9,-27,1.1,1.5);c.fillStyle='#fff';c.fillRect(1.1,-27,.5,.5);c.fillRect(3.9,-27,.5,.5);
    if(e==='lunettes'){c.strokeStyle='#222';c.lineWidth=.5;c.strokeRect(.5,-27.6,2.2,2.2);c.strokeRect(3.3,-27.6,2.2,2.2);c.beginPath();c.moveTo(2.7,-26.6);c.lineTo(3.3,-26.6);c.moveTo(.5,-26.6);c.lineTo(-3.8,-27);c.stroke();}}
  if(veil)return;
  c.fillStyle=shade(skin,-.25);c.fillRect(2.6,-25,1.1,1);
  c.strokeStyle='#5a2a1a';c.lineWidth=.6;c.beginPath();c.arc(3,-23.6,1.3,.2,Math.PI-.2);c.stroke();
  if(look.beard){c.fillStyle=hc;c.beginPath();c.ellipse(2,-21.8,3.6,1.8,0,0,Math.PI);c.fill();c.fillRect(-1.8,-24,1,2.6);}
  c.fillStyle='rgba(255,90,90,.18)';c.beginPath();c.arc(4.8,-24.5,1,0,7);c.fill();
}
function drawHat(c,h,col,o){
  switch(h){
    case 'fez':c.fillStyle='#b5121b';c.beginPath();c.moveTo(-3.6,-30);c.lineTo(3.8,-30);c.lineTo(3,-36);c.lineTo(-2.8,-36);c.fill();c.strokeStyle='#111';c.lineWidth=.7;c.beginPath();c.moveTo(0,-36);c.quadraticCurveTo(-4,-35,-4.5,-31);c.stroke();break;
    case 'chechia':c.fillStyle='#b5121b';c.beginPath();c.ellipse(.3,-30.5,5.2,3.6,0,Math.PI,0);c.fill();c.fillRect(-4.9,-30.6,10.4,1.4);break;
    case 'kufi':case 'kofia':c.fillStyle=h==='kofia'?'#ffffff':col;c.fillRect(-4.6,-34,9.8,4.3);c.fillStyle=h==='kofia'?'#c9a227':shade(col,-.3);for(let i=-4;i<5;i+=2)c.fillRect(i,-32.5,1,1);break;
    case 'fila':c.fillStyle=col;c.beginPath();c.moveTo(-5,-30);c.lineTo(5,-30);c.lineTo(5.5,-34);c.lineTo(-2,-36);c.lineTo(-7,-33);c.closePath();c.fill();c.fillStyle='rgba(255,255,255,.3)';c.fillRect(-4,-32,8,.7);break;
    case 'turban':c.fillStyle=col;c.beginPath();c.ellipse(.2,-31,6.2,4.4,0,Math.PI,0);c.fill();c.fillRect(-6,-31,12.4,2);c.strokeStyle='rgba(0,0,0,.15)';c.lineWidth=.6;c.beginPath();c.moveTo(-5,-32);c.lineTo(5,-34.5);c.moveTo(-5.5,-30.5);c.lineTo(5.5,-33);c.stroke();break;
    case 'tag':c.fillStyle=col;c.beginPath();c.ellipse(.3,-28.5,6.4,7.2,0,0,7);c.fill();c.fillStyle=shade(col,.15);c.fillRect(-6,-25,12,4.5);c.fillStyle='#e8c9a0';c.fillRect(.4,-27.8,5.6,2.4);c.fillStyle='#111';c.fillRect(1.2,-27.2,1,1.3);c.fillRect(4,-27.2,1,1.3);break;
    case 'moko':c.fillStyle='#d9b26f';c.beginPath();c.moveTo(-8,-29);c.lineTo(8.6,-29);c.lineTo(.3,-40);c.closePath();c.fill();c.fillStyle='#b8893f';c.fillRect(-1,-43,2.6,4);c.beginPath();c.arc(.3,-44,1.8,0,7);c.fill();c.strokeStyle='#a0753a';c.lineWidth=.5;for(let i=1;i<4;i++){c.beginPath();c.moveTo(-8+i*2,-29-i*2.6);c.lineTo(8.6-i*2,-29-i*2.6);c.stroke();}break;
    case 'gele':c.fillStyle=col;c.beginPath();c.moveTo(-5.4,-29);c.quadraticCurveTo(-9,-38,0,-39);c.quadraticCurveTo(9,-40,6,-29);c.closePath();c.fill();c.strokeStyle=shade(col,-.3);c.lineWidth=.6;c.beginPath();c.moveTo(-4,-31);c.quadraticCurveTo(0,-36,5,-31);c.moveTo(-3,-34);c.quadraticCurveTo(1,-38,4,-35);c.stroke();break;
    case 'straw':c.fillStyle='#e3c27a';c.beginPath();c.ellipse(.3,-30,9.5,2,0,0,7);c.fill();c.fillRect(-4,-35,8.6,5);c.fillStyle=o&&o.c?o.c[1]:'#c0392b';c.fillRect(-4,-31.6,8.6,1.4);break;
    case 'bowler':c.fillStyle='#1a1a1a';c.beginPath();c.ellipse(.3,-30,7.5,1.6,0,0,7);c.fill();c.beginPath();c.ellipse(.3,-31,4.8,4.4,0,Math.PI,0);c.fill();c.fillStyle=o.c[2];c.fillRect(-4.5,-31.6,9.6,1.1);break;
    case 'crown':c.fillStyle='#e9c46a';c.beginPath();c.moveTo(-4.8,-30);c.lineTo(5.4,-30);c.lineTo(5.4,-35);c.lineTo(3,-32.5);c.lineTo(.3,-36);c.lineTo(-2.4,-32.5);c.lineTo(-4.8,-35);c.closePath();c.fill();c.fillStyle='#d62828';c.fillRect(-.3,-32,1.2,1.2);break;
    case 'feather':c.fillStyle=col;c.fillRect(-5.2,-31,10.8,1.6);[[-3,'#e63946'],[0,'#f4a261'],[3,'#2a9d8f']].forEach(([dx,fc],i)=>{c.fillStyle=fc;c.beginPath();c.ellipse(dx,-36,1.4,5,(i-1)*.25,0,7);c.fill();});break;
    case 'beads':['#e63946','#f1faee','#ffb703','#219ebc'].forEach((bc,i)=>{c.fillStyle=bc;for(let k=0;k<3;k++)c.fillRect(-5+i*2.6+k*.8,-30.2,.8,1.6);});c.fillStyle='#d4af37';c.beginPath();c.arc(-4.8,-27,1,0,7);c.fill();break;
    case 'horn':c.fillStyle=col;c.beginPath();c.moveTo(-5,-29);c.lineTo(5.6,-29);c.lineTo(6,-33);c.quadraticCurveTo(12,-34,11,-37);c.quadraticCurveTo(7,-36,3,-35);c.lineTo(-2,-35);c.quadraticCurveTo(-7,-36,-10.4,-37);c.quadraticCurveTo(-11.4,-34,-5.4,-33);c.closePath();c.fill();c.fillStyle='rgba(255,255,255,.3)';c.fillRect(-4,-32,9,.8);break;
    case 'mane':c.fillStyle='#f3e3b3';for(let i=-7;i<=7;i++){c.beginPath();c.ellipse(i*.9,-28+Math.abs(i)*.3,1,7+Math.abs(i)*.35,0,0,7);c.fill();}c.fillStyle='#c0392b';c.fillRect(-5.4,-32,11,1.6);break;
  }
}
function shade(hex,p){if(!hex||hex[0]!=='#')return hex;hex=hex6(hex);let n=parseInt(hex.slice(1),16),r=n>>16,g=n>>8&255,b=n&255;const f=v=>Math.max(0,Math.min(255,Math.round(p<0?v*(1+p):v+(255-v)*p)));return '#'+((1<<24)|(f(r)<<16)|(f(g)<<8)|f(b)).toString(16).slice(1);}
function hex6(h){return typeof h==='string'&&/^#[0-9a-f]{3}$/i.test(h)?'#'+h[1]+h[1]+h[2]+h[2]+h[3]+h[3]:h;}
function mix(a,b,t){a=hex6(a);b=hex6(b);const pa=parseInt(a.slice(1),16),pb=parseInt(b.slice(1),16);const r=Math.round((pa>>16)*(1-t)+(pb>>16)*t),g=Math.round((pa>>8&255)*(1-t)+(pb>>8&255)*t),bl=Math.round((pa&255)*(1-t)+(pb&255)*t);return '#'+((1<<24)|(r<<16)|(g<<8)|bl).toString(16).slice(1);}
