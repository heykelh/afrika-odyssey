// ===================== DÉCORS & MONUMENTS =====================
const W=480,HH=270,GY=226;
const hsh=i=>{let x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x);};
let FADE='#ffffff';
const fd=(col,k=.12)=>mix(col,FADE,k*.5);
function R(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h);}
function P(c,pts,col){c.fillStyle=col;c.beginPath();for(let i=0;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);c.closePath();c.fill();}
function C(c,x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill();}
function E(c,x,y,rx,ry,col,a0=0,a1=7){c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,0,a0,a1);c.fill();}
function dome(c,x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,Math.PI,0);c.fill();}
function windows(c,x,y,w,h,col,gx=6,gy=7){c.fillStyle=col;for(let yy=y;yy<y+h-3;yy+=gy)for(let xx=x+2;xx<x+w-3;xx+=gx)c.fillRect(xx,yy,2,3);}
function mtn(c,x,g,pts,col){const a=[];for(let i=0;i<pts.length;i+=2)a.push(x+pts[i],g-pts[i+1]);P(c,a,col);}

// statue de bronze du Monument de la Renaissance (lumière dorée à droite, comme le soleil couchant sur l'océan)
const RENAISSANCE_BMP=["........................................................", "........................................................", "........................................................", "........................................................", "..........................................bbhl..........", ".........................................bsbbhl.......b.", ".........................................ssbbhl......bl.", "........................................bssbblhl....bbbl", "........................................sssbbbll...bbbl.", "........................................sssbbbhl..bbbl..", ".........................................ssbbhl.bbbhl...", ".........................................sssbbbhbhhl....", ".......................................bbssbbbbhhhl.....", ".......................................sssbbbbbhhl......", ".......................................sssbbbbhhl.......", ".......................................sssbbbhhl........", ".......................................sssbbbhl.........", "......................................bssbbbhhl.........", "......................................sssbbbhhl.........", "......................................sssbbbhhl.........", "......................................sssbbbhhl.........", "......................................sssbbbhhl.........", ".....................................bsbhldbl...........", ".....................................sbbldbbl...........", "....................................bbbl.sbbl...........", "....................................sbbldsbhl...........", "...................................bbbl.sbbl............", ".....................................s..sbbl............", "............................bbhl........sbbl............", "...........................bsbbhl.......sbbl............", "..........................bssbbbhl.....bsbhl............", "..........bhl.............sssbbbhl.....ssbhl............", ".........bsbhl...........bssbbbblhl....sbbl.............", "........bsbbbhl..........sssbbbbhll...bsbhl.............", ".......bssbbbhhl.........sssbbbbhhl...ssbhl.............", "......bssbbbbhhl.........sssbbbbhhl...sbbl..............", ".....bssbbbbbhhl..........sssbbbhl...bsbhl..............", "....bsssbbbbhhhl..........sssbbbhl...sbbl...............", "....sssbbbbbhhl...........ssbbbhl....sbbl...............", "...bssbbbbbhhl............ssbbhl...bdsbhl...............", "...ssbhl..sbl.b...........ssbbhl..bldbbl................", "..bsbhl......bbl..bbhl....ssbbhl.bbldbblb...............", "..ssbhl.....bbbl.bsbbhl...ssbbhl.sldbldbl...............", ".bsbhl.....bsbhldssbbbhl....ssbbhhlsdsbhl...............", ".sbbl.....bsbbhldsssssssbbhhbbbbbbhhhhhhl...............", "bsbhl.....ssbbhldssssssbbbbbbbbbbhhhhhhl................", "sbbl......ssbbhldssssssbbbbbbbbbhhhhhhl.................", "...........ssbbhldsssssbbbbbbbbbhhhhhl..................", "..........bsbbbhldsssssbbbbbbbbbhhhhhl..................", ".........bssbbbhldsssssbbbbbbbbbhhhhhl..................", "........bssbbbhldssssssbbbbbbssbhhhhhl..................", "........sssbbbhldssssssbbbbbbbbbhhhhhl..................", ".......bssbbbhhldsssssbbbbbbbbbhhhhhl...................", "......bsbhl.sbldbbl.sssssbbbbbbbhhhhl...................", ".....bsbhl..sbldbbl.sssssbbbbbbbhhhhl...................", "....bsbhl...sldbblsldssssbbbsbbshhhhl...................", "...bsbhl....sldbblsldssssbbbbbbbhhhhl...................", "..bsbhl.....sldbldbldssssbbbbbbbhhhhl...................", ".bsbhl.......sbbldbldssssbbbbbbbhhhhl...................", "..sl.........sbldbbl.sssssbbbbbbhhhhl...................", "..s.........bbbldbbl.sssssbbbbbbhhhhl...................", ".............sldsbhl.sssssbbbbbbhhhhl...................", ".............ssdsbhldssssbbbbbbbhhhhl...................", "............bsbbbhl.sssssbbbbbbbhhhhl...................", "............sssbbbhldssssbbbbbbbhhhhl...................", "...........bssbbbhhldssssbbbbbbbhhhhl...................", "..........bssbbbbhhldssssbbbbbbbhhhhl...................", "..........sssbbbbhhl.sssssbbbbbbhhhl....................", ".........bssbbbbbhhl.sssssbbbbbbhhhl....................", ".........sssbbbbhhl..sssssbbbbbbhhhl....................", "........bssbbbbbhhl..sssssbbbbbbhhhl....................", "........sssbbbbbhhl..sssssbbbbbbhhhl....................", ".......bsssbbbbhhhl..sssssbbbbbbhhhl....................", ".......ssssbbbbhhhl....sbbl.ssbbbhl.....................", ".......ssssbbbbhhhl....sbbl.ssbbbhl.....................", ".......ssssbbbbhhhl....sbbl.ssbbbhl.....................", "......bsssbbbbbhhhl....sbbl.ssbbbhl.....................", "......ssssbbbbbhhhl....sbbl.ssbbbhl.....................", "......ssssbbbbbhhhl....sbbl.sssbbbhl....................", ".....bsssbbbbbhhhl....bsbhl.sssbbbhl....................", ".....ssssbbbbbhhhl....ssbhl.sssbbbhl....................", ".....ssssbbbbbhhhl....ssbhl.sssbbbhl....................", "....bsssbbbbbbhhhl....ssbhl.sssbbbhhl...................", "....ssssbbbbbbhhhl....ssbhl.sssbbbhhl...................", "....ssssbbbbbbhhhl....ssbhl.sssbbbhhl...................", "....ssssbbbbbbhhhl....ssbhl.sssbbbhhl...................", "...bssssbbbbbbhhhl....ssbhl.sssbbbhhl...................", "...sssssbbbbbbhhhl....ssbhl.sssbbbhhl...................", "...ssssbbbbbbhhhl.....ssbhl.sssbbbhhl...................", "..bssssbbbbbbhhhl.....ssbhl.sssbbbhl....................", "..sssssbbbbbbhhhl.....ssbhl.sssbbbhl....................", "..sssssbbbbbbhhhl.....ssbhl.sssbbbhl....................", "..sssssbbbbbbhhhl.....ssbhl.sssbbbhl....................", "..sssssbbbbbbhhhl.....ssbhl.sssbbbhl....................", ".bssssbbbbbbhhhhl.....ssbhl.sssbbbhl....................", ".sssssbbbbbbhhhhl....bsbbhl.sssbbbhl....................", ".sssssbbbbbbhhhhl....ssbbhl.sssbbbhl....................", ".sssssbbbbbbhhhhl....ssbbhl.sssbbbhl....................", ".sssssbbbbbbhhhl.....ssbbhl.ssbbbhl.....................", ".sssssbbbbbbhhhl.....ssbbhl.ssbbbhl.....................", "bssssbbbbbbhhhhl.....ssbbhl.ssbbbhl.....................", "sssssbbbbbbhhhhl.....ssbbhl.ssbbbhl.....................", "sssssbbbbbbhhhhl.....ssbbhl.ssbbbhl.....................", "........................................................"];
const RENC=new Map();
function renaissanceCanvas(){const key=FADE;if(RENC.has(key))return RENC.get(key);const pal={b:'#764c26',h:'#b0783c',l:'#e8b468',s:'#50321a',d:'#2c1a0e'};
  const cv=document.createElement('canvas');cv.width=56;cv.height=104;const x=cv.getContext('2d');RENAISSANCE_BMP.forEach((r,y)=>{for(let i=0;i<r.length;i++){const k=r[i];if(k!=='.'){x.fillStyle=fd(pal[k],.08);x.fillRect(i,y,1,1);}}});
  if(RENC.size>8)RENC.clear();RENC.set(key,cv);return cv;}
// chaque monument : (c, x = pied gauche, g = sol)
const MON={
pyramids(c,x,g){const s='#d9b46a',d='#b88c45';P(c,[x,g,x+60,g-58,x+120,g],fd(s));P(c,[x+60,g-58,x+120,g,x+80,g],fd(d));P(c,[x+95,g,x+135,g-38,x+175,g],fd(s,.4));P(c,[x+135,g-38,x+175,g,x+150,g],fd(d,.4));},
sphinx(c,x,g){const s=fd('#c99a55');R(c,x,g-14,70,14,s);P(c,[x+50,g-14,x+52,g-34,x+66,g-36,x+70,g-14],s);P(c,[x+48,g-26,x+52,g-38,x+66,g-40,x+72,g-26],fd('#b0823f'));R(c,x+57,g-31,6,8,fd('#a07038'));R(c,x-12,g-5,16,5,s);},
meroe(c,x,g){for(let i=0;i<5;i++){const xx=x+i*30,h=40+hsh(i)*25;P(c,[xx,g,xx+11,g-h,xx+22,g],fd(i%2?'#a8643a':'#8f5230'));R(c,xx-2,g-12,8,12,fd('#7a4528'));}},
martyr(c,x,g){const s=fd('#e6e1d3'),d=fd('#bfb8a6');for(const [dx,lean] of [[-14,-.25],[0,0],[14,.25]]){P(c,[x+50+dx,g-30,x+56+dx,g-30,x+53+dx+lean*60,g-118,x+50+dx+lean*55,g-112],dx?d:s);}R(c,x+30,g-30,46,30,s);R(c,x+44,g-48,18,4,d);C(c,x+53,g-62,4,fd('#d4af37'));},
columns(c,x,g){const s=fd('#d8c7a0'),d=fd('#b9a57a');R(c,x,g-6,120,6,d);for(let i=0;i<6;i++){const h=i===4?30:58-hsh(i+3)*10;R(c,x+6+i*19,g-6-h,9,h,s);R(c,x+4+i*19,g-8-h,13,3,d);}R(c,x+4,g-72,60,6,d);},
arch(c,x,g){const s=fd('#cdb98d');R(c,x,g-62,80,62,s);c.fillStyle=fd('#8f7b55');c.beginPath();c.moveTo(x+24,g);c.lineTo(x+24,g-34);c.arc(x+40,g-34,16,Math.PI,0);c.lineTo(x+56,g);c.fill();R(c,x-3,g-66,86,6,fd('#b5a074'));},
minaret(c,x,g){const s=fd('#f0e6d2'),gr=fd('#2e8b57');R(c,x,g-24,120,24,s);for(let i=0;i<6;i++){c.fillStyle=fd('#c9b48c');c.beginPath();c.arc(x+12+i*19,g-6,6,Math.PI,0);c.fill();R(c,x+6+i*19,g-6,12,6,fd('#c9b48c'));}R(c,x+82,g-130,22,106,s);R(c,x+82,g-130,22,4,gr);R(c,x+82,g-70,22,3,gr);for(let i=0;i<4;i++)R(c,x+86,g-120+i*14,4,8,gr),R(c,x+96,g-120+i*14,4,8,gr);R(c,x+87,g-146,12,16,s);dome(c,x+93,g-146,6,gr);R(c,x+92,g-158,2,8,fd('#d4af37'));},
gate(c,x,g){const s=fd('#c9764a'),d=fd('#8f4a28');R(c,x,g-66,110,66,s);c.fillStyle=d;c.beginPath();c.moveTo(x+38,g);c.lineTo(x+38,g-30);c.arc(x+55,g-30,17,Math.PI,0);c.lineTo(x+72,g);c.fill();for(let i=0;i<11;i++)R(c,x+i*10,g-72,6,7,s);c.fillStyle=fd('#2e8b57');for(let i=0;i<5;i++)c.fillRect(x+10+i*20,g-56,6,6);},
amphi(c,x,g){const s=fd('#d6b77d'),d=fd('#9c7d48');R(c,x,g-70,160,70,s);for(let r=0;r<3;r++)for(let i=0;i<9;i++){const ax=x+8+i*17,ay=g-r*23;c.fillStyle=d;c.beginPath();c.moveTo(ax,ay-3);c.lineTo(ax,ay-14);c.arc(ax+5,ay-14,5,Math.PI,0);c.lineTo(ax+10,ay-3);c.fill();}P(c,[x+120,g-70,x+160,g-70,x+160,g-30],FADE);},
bluevillage(c,x,g){for(let i=0;i<5;i++){const xx=x+i*28,h=26+hsh(i)*28;R(c,xx,g-h,26,h,fd('#ffffff',.1));R(c,xx+9,g-14,8,14,fd('#1f6fbf',.15));R(c,xx+4,g-h+6,6,6,fd('#1f6fbf',.15));R(c,xx+16,g-h+6,6,6,fd('#1f6fbf',.15));}dome(c,x+70,g-50,10,fd('#ffffff',.1));C(c,x+30,g-62,7,fd('#e75480'));},
dome(c,x,g){const s=fd('#f2ece0'),d=fd('#3c8d5a');R(c,x,g-40,110,40,s);dome(c,x+55,g-40,26,d);R(c,x+53,g-74,4,8,fd('#d4af37'));for(const mx of [x+4,x+94]){R(c,mx,g-96,12,96,s);dome(c,mx+6,g-96,6,d);R(c,mx,g-70,12,3,d);}for(let i=0;i<5;i++){c.fillStyle=fd('#c9b48c');c.beginPath();c.arc(x+22+i*16,g-14,5,Math.PI,0);c.fill();R(c,x+17+i*16,g-14,10,14,fd('#c9b48c'));}},
eye(c,x,g){for(let i=5;i>0;i--)E(c,x+90,g-8,i*17,i*3.4,fd(i%2?'#b5651d':'#e2a76f',.2));},
stonemosque(c,x,g){const s=fd('#a8774f');R(c,x,g-26,90,26,s);R(c,x+56,g-82,24,82,s);P(c,[x+54,g-82,x+82,g-82,x+68,g-94],s);for(let i=0;i<5;i++)R(c,x+60,g-78+i*14,16,1.5,fd('#7d5535'));C(c,x+68,g-98,3,fd('#ffffff'));for(let i=0;i<4;i++)R(c,x+10+i*12,g-18,6,10,fd('#6b4528'));},
mudmosque(c,x,g){const s=fd('#a9653a'),d=fd('#7f4423'),st=fd('#5a2f17');R(c,x,g-46,150,46,s);for(const [tx,h] of [[x+8,92],[x+60,108],[x+112,92]]){P(c,[tx,g-46,tx+30,g-46,tx+27,g-h,tx+3,g-h],s);P(c,[tx+3,g-h,tx+27,g-h,tx+15,g-h-12],s);C(c,tx+15,g-h-13,3,fd('#f0e0b0'));for(let k=0;k<4;k++)for(let j=0;j<3;j++)R(c,tx+4+j*9,g-h+8+k*12,6,1.8,st);}for(let i=0;i<14;i++)P(c,[x+i*11,g-46,x+i*11+5,g-46,x+i*11+2.5,g-54],s);for(let k=0;k<3;k++)for(let j=0;j<16;j++)R(c,x+3+j*9,g-38+k*12,5,1.6,st);R(c,x+64,g-20,22,20,d);},
dogon(c,x,g){P(c,[x-10,g,x-10,g-90,x+170,g-100,x+170,g],fd('#a0522d'));P(c,[x-10,g-90,x+170,g-100,x+170,g-104,x-10,g-96],fd('#b8693a'));for(let i=0;i<7;i++){const xx=x+i*23,yy=g-20-hsh(i)*30;R(c,xx,yy,12,16,fd('#c08050'));P(c,[xx-3,yy,xx+15,yy,xx+6,yy-10],fd('#d9b26f'));}},
agadez(c,x,g){const s=fd('#b7754a'),st=fd('#5a2f17');R(c,x,g-30,80,30,s);P(c,[x+28,g-30,x+52,g-30,x+44,g-150,x+36,g-150],s);for(let k=0;k<9;k++)R(c,x+30+k*.9,g-40-k*12,20-k*1.8,1.8,st);C(c,x+40,g-153,3,fd('#f0e0b0'));},
dunes(c,x,g){for(let i=0;i<3;i++){c.fillStyle=fd(['#e8b06a','#d9984e','#f0c27e'][i],.15);c.beginPath();c.moveTo(x+i*50-30,g);c.quadraticCurveTo(x+i*50+30,g-50-i*12,x+i*50+110,g);c.fill();}},
// Monument de la Renaissance africaine (Dakar) : sur la colline des Mamelles, l'homme en bronze lève son enfant qui montre
// l'océan, la femme derrière lui, voile au vent ; grand escalier et socle de pierre. Statue en pixel art (56×104 px natifs).
statue(c,x,g){const hl=fd('#86a04c'),hd=fd('#5f7a36'),hr=fd('#a39070'),st=fd('#e2d6bc'),sd=fd('#b4a68a');
  P(c,[x-40,g,x+10,g-44,x+60,g-56,x+150,g-56,x+200,g-40,x+240,g],hl);P(c,[x+150,g-56,x+200,g-40,x+240,g,x+180,g],hd);P(c,[x-40,g,x+10,g-44,x+24,g-38,x+6,g],hd);
  for(let k=0;k<9;k++){const w=52-k*4;R(c,x+100-w/2,g-6-k*6,w,6,k%2?sd:st);R(c,x+100-w/2,g-6-k*6,w,1,fd('#fff6e0'));}
  R(c,x+80,g-72,40,12,st);R(c,x+80,g-62,40,2,sd);R(c,x+80,g-72,40,1,fd('#fff6e0'));
  c.drawImage(renaissanceCanvas(),x+58,g-72-156,84,156);},
arch22(c,x,g){const s=fd('#f0eadc'),d=fd('#c9b48c');R(c,x,g-80,22,80,s);R(c,x+88,g-80,22,80,s);R(c,x-6,g-100,122,22,s);P(c,[x+40,g-100,x+70,g-100,x+70,g-118,x+40,g-118],d);R(c,x+48,g-126,14,8,s);for(let i=0;i<6;i++)R(c,x+2+i*18,g-94,8,10,fd('#7aa3c6'));},
// Saint-Louis du Sénégal : façades coloniales colorées, balcons en fer forgé, volets, toits de tuiles (île classée UNESCO)
stlouis(c,x,g){const cols=['#e9a23b','#d9667a','#f2d16b','#7cb8d8','#c8643c','#e8c49a'],sh=['#2a7a5a','#1d5f8c','#2a7a5a','#8c3a2a','#1d5f8c','#2a7a5a'];
  for(let i=0;i<6;i++){const xx=x+i*31,h=36+((i*7)%3)*6,w=30,col=fd(cols[i]);R(c,xx,g-h,w,h,col);R(c,xx,g-h,w,2,fd(shade(cols[i],.2)));R(c,xx-1,g-h-4,w+2,4,fd('#a8452a'));R(c,xx,g-h-5,w,1,fd('#c8603a'));
    for(const fy of [g-h+6,g-h+20]){if(fy>g-10)continue;for(let k=0;k<3;k++){R(c,xx+3+k*9,fy,6,8,fd('#3a2a20'));R(c,xx+2+k*9,fy,2,8,fd(sh[i]));R(c,xx+7+k*9,fy,2,8,fd(sh[i]));}}
    R(c,xx+1,g-h+16,w-2,1,fd('#2a2a2a'));for(let k=0;k<w-2;k+=3)R(c,xx+1+k,g-h+16,1,3,fd('#2a2a2a'));R(c,xx+11,g-10,8,10,fd('#5a3a20'));}},
pirogue(c,x,g){R(c,x-10,g-14,170,14,fd('#3d8fbf',.2));for(let i=0;i<3;i++){const xx=x+i*55;P(c,[xx,g-16,xx+44,g-16,xx+38,g-8,xx+6,g-8],fd(['#e63946','#ffb703','#2a9d8f'][i]));R(c,xx+4,g-17,36,2,fd(['#ffb703','#2a9d8f','#e63946'][i]));}},
fort(c,x,g){const s=fd('#f2efe6'),d=fd('#c9c2b0');R(c,x,g-50,140,50,s);for(let i=0;i<14;i++)R(c,x+i*10,g-56,6,6,s);R(c,x+100,g-80,30,80,s);for(let i=0;i<3;i++)R(c,x+100+i*11,g-86,6,6,s);R(c,x+20,g-26,18,26,fd('#5a4a3a'));windows(c,x+50,g-42,40,20,d,10,10);R(c,x+113,g-110,2,26,fd('#555'));P(c,[x+115,g-110,x+130,g-105,x+115,g-100],fd('#c0392b'));},
island(c,x,g){E(c,x+80,g-6,90,16,fd('#c9a96a'),Math.PI,0);for(let i=0;i<4;i++)palm(c,x+30+i*35,g-12,.9+hsh(i)*.3,fd('#2e7d32'),fd('#7a5a3a'),i%2?.2:-.2);},
waterfall(c,x,g){P(c,[x,g,x,g-100,x+40,g-110,x+40,g],fd('#5a6b4a'));P(c,[x+110,g,x+110,g-104,x+150,g-96,x+150,g],fd('#5a6b4a'));R(c,x+40,g-108,70,108,fd('#dff4ff',.05));c.fillStyle=fd('#9fd3f0',.1);for(let i=0;i<10;i++)c.fillRect(x+42+i*7,g-106+(i%3)*4,2,100);for(let i=0;i<6;i++)C(c,x+45+i*13,g-4,9,fd('#ffffff',.05));},
bigtree(c,x,g){R(c,x+50,g-60,16,60,fd('#6b4a2a'));for(const [dx,dy,r] of [[58,-80,34],[30,-70,24],[86,-72,26],[58,-104,24]])C(c,x+dx,g+dy,r,fd('#3f7f3a'));},
mountain(c,x,g){mtn(c,x,g,[-20,0,40,90,70,70,110,110,170,0],fd('#5f7a5a'));mtn(c,x,g,[60,0,110,110,125,92,140,0],fd('#4e6649'));},
lighthouse(c,x,g){P(c,[x,g,x+30,g-30,x+80,g-30,x+110,g],fd('#7a6a5a'));P(c,[x+42,g-30,x+66,g-30,x+62,g-110,x+46,g-110],fd('#ffffff',.1));for(let i=0;i<3;i++)R(c,x+45,g-48-i*24,18,8,fd('#d62828'));R(c,x+44,g-124,20,14,fd('#333'));C(c,x+54,g-117,4,'#fff6a0');R(c,x+42,g-127,24,3,fd('#d62828'));},
forest(c,x,g){for(let i=0;i<8;i++){const xx=x+i*20,h=60+hsh(i+9)*50;R(c,xx+8,g-h,4,h,fd('#5a3e2a'));C(c,xx+10,g-h,14+hsh(i)*6,fd(i%2?'#2f6b2f':'#3e8a3a'));}},
basilica(c,x,g){const s=fd('#efe9dc'),d=fd('#9fb7c9');R(c,x,g-36,170,36,s);for(let i=0;i<12;i++)R(c,x+6+i*14,g-36,5,36,fd('#d7cfbd'));dome(c,x+85,g-36,46,d);R(c,x+82,g-88,6,14,s);C(c,x+85,g-92,5,d);R(c,x+84,g-104,2,10,fd('#d4af37'));R(c,x+79,g-100,12,2,fd('#d4af37'));},
skyline(c,x,g){const cols=['#7d8fa3','#9aa9b8','#6c7d92','#8697aa','#5d6e84'];for(let i=0;i<7;i++){const w=16+hsh(i)*12,h=40+hsh(i+5)*80,xx=x+i*22;R(c,xx,g-h,w,h,fd(cols[i%5]));windows(c,xx,g-h+4,w,h-4,fd('#f9e79f',.35),5,7);}},
rockpeaks(c,x,g){for(let i=0;i<7;i++){const xx=x+i*20,h=40+hsh(i+2)*60;P(c,[xx,g,xx+6,g-h,xx+10,g-h-6,xx+15,g-h+4,xx+22,g],fd(i%2?'#a0522d':'#8b4726'));}},
stargate(c,x,g){const s=fd('#f4f1e8');R(c,x,g-70,24,70,s);R(c,x+96,g-70,24,70,s);R(c,x-6,g-92,132,24,s);c.fillStyle='#111';starPath(c,x+60,g-108,16);c.fill();},
monument(c,x,g){const s=fd('#efe8da');R(c,x+20,g-14,80,14,fd('#cfc5ae'));P(c,[x+46,g-14,x+74,g-14,x+66,g-130,x+54,g-130],s);P(c,[x+54,g-130,x+66,g-130,x+60,g-140],s);C(c,x+60,g-80,8,fd('#d4af37'));},
tata(c,x,g){for(let i=0;i<3;i++){const xx=x+i*48;R(c,xx,g-34,40,34,fd('#b07045'));for(const tx of [xx-2,xx+30]){R(c,tx,g-44,12,10,fd('#b07045'));P(c,[tx-4,g-44,tx+16,g-44,tx+6,g-60],fd('#d9b26f'));}R(c,xx+16,g-14,8,14,fd('#5a3220'));}},
palace(c,x,g){const s=fd('#b3653a');R(c,x,g-46,160,46,s);P(c,[x-8,g-46,x+168,g-46,x+150,g-62,x+10,g-62],fd('#7a5a3a'));for(let i=0;i<7;i++){R(c,x+8+i*22,g-36,14,14,fd('#8a4426'));C(c,x+15+i*22,g-29,4,fd(['#e9c46a','#e63946','#2a9d8f','#f4f1e8'][i%4]));}R(c,x+70,g-20,20,20,fd('#5a3220'));},
stilts(c,x,g){R(c,x-10,g-12,180,12,fd('#4c9fc9',.2));for(let i=0;i<4;i++){const xx=x+i*42;for(let k=0;k<4;k++)R(c,xx+2+k*9,g-26,2,16,fd('#5a3e2a'));R(c,xx,g-44,32,18,fd('#a0764a'));P(c,[xx-4,g-44,xx+36,g-44,xx+16,g-60],fd('#d9b26f'));}},
zuma(c,x,g){c.fillStyle=fd('#7a6a5e');c.beginPath();c.moveTo(x,g);c.quadraticCurveTo(x+10,g-120,x+80,g-128);c.quadraticCurveTo(x+150,g-120,x+160,g);c.fill();c.fillStyle=fd('#5f5248');for(let i=0;i<6;i++)c.fillRect(x+40+i*14,g-110+hsh(i)*20,3,40);},
volcano(c,x,g){mtn(c,x,g,[-30,0,60,110,90,110,180,0],fd('#5a4d48'));P(c,[x+60,g-110,x+90,g-110,x+84,g-100,x+66,g-100],fd('#e85d2a'));for(let i=0;i<3;i++)C(c,x+70+i*8,g-122-i*10,8+i*3,'rgba(220,220,220,.5)');},
church(c,x,g){const s=fd('#f3eee2'),d=fd('#c0503a');R(c,x,g-46,90,46,s);P(c,[x-4,g-46,x+94,g-46,x+45,g-70],d);R(c,x+60,g-96,24,96,s);P(c,[x+58,g-96,x+86,g-96,x+72,g-124],d);R(c,x+71,g-134,2,10,fd('#333'));R(c,x+67,g-130,10,2,fd('#333'));R(c,x+36,g-24,18,24,fd('#6b4a2a'));C(c,x+72,g-80,5,fd('#7aa3c6'));},
rockarch(c,x,g){c.fillStyle=fd('#b5562f');c.beginPath();c.moveTo(x,g);c.lineTo(x+10,g-110);c.quadraticCurveTo(x+90,g-140,x+170,g-104);c.lineTo(x+175,g);c.lineTo(x+140,g);c.lineTo(x+136,g-60);c.quadraticCurveTo(x+90,g-96,x+44,g-60);c.lineTo(x+40,g);c.fill();},
lake(c,x,g){E(c,x+90,g-2,110,12,fd('#5ab0d8',.15),Math.PI,0);for(let i=0;i<5;i++)R(c,x+20+i*34,g-6,14,1.2,fd('#ffffff',.2));P(c,[x+60,g-8,x+82,g-8,x+78,g-3,x+64,g-3],fd('#6b4a2a'));R(c,x+70,g-20,1,12,fd('#6b4a2a'));P(c,[x+71,g-20,x+80,g-12,x+71,g-12],fd('#f4f1e8'));},
musgum(c,x,g){for(let i=0;i<4;i++){const xx=x+i*40,h=46+hsh(i)*16;c.fillStyle=fd('#a8653a');c.beginPath();c.moveTo(xx,g);c.quadraticCurveTo(xx+18,g-h*1.5,xx+36,g);c.fill();c.fillStyle=fd('#7f4423');for(let k=0;k<5;k++)for(let j=0;j<4;j++)c.fillRect(xx+8+j*6-k,g-8-k*9,2,4);R(c,xx+14,g-12,8,12,fd('#3e2416'));}},
beachforest(c,x,g){R(c,x-10,g-8,180,8,fd('#e8d5a0',.1));for(let i=0;i<6;i++)C(c,x+i*30,g-34,22,fd('#2f6b2f'));E(c,x+60,g-12,16,9,fd('#6b6b6b'));R(c,x+50,g-8,4,8,fd('#6b6b6b'));R(c,x+66,g-8,4,8,fd('#6b6b6b'));E(c,x+120,g-8,12,6,fd('#7a6a6a'));},
cathedral(c,x,g){const s=fd('#efe4cf'),d=fd('#a35a3a');R(c,x+20,g-60,90,60,s);for(const tx of [x,x+100]){R(c,tx,g-110,30,110,s);P(c,[tx-2,g-110,tx+32,g-110,tx+15,g-140],d);C(c,tx+15,g-80,5,fd('#7aa3c6'));}C(c,x+65,g-40,10,fd('#7aa3c6'));R(c,x+56,g-20,18,20,fd('#6b4a2a'));},
needle(c,x,g){P(c,[x,g,x+60,g-40,x+70,g-40,x+150,g],fd('#3e6b3a'));c.fillStyle=fd('#6a6a62');c.beginPath();c.moveTo(x+46,g-40);c.quadraticCurveTo(x+50,g-150,x+64,g-160);c.quadraticCurveTo(x+80,g-140,x+86,g-40);c.fill();},
river(c,x,g){R(c,x-20,g-16,200,16,fd('#6aa6c8',.2));for(let i=0;i<6;i++)R(c,x+i*30,g-10,16,1.2,fd('#ffffff',.3));P(c,[x+50,g-18,x+110,g-18,x+104,g-12,x+56,g-12],fd('#5a3e2a'));R(c,x+66,g-26,2,8,fd('#333'));},
rocket(c,x,g){const s=fd('#cfc8bb');R(c,x,g-14,120,14,fd('#a39b8c'));P(c,[x+45,g-14,x+75,g-14,x+68,g-120,x+60,g-150,x+52,g-120],s);R(c,x+40,g-30,40,16,s);for(let i=0;i<4;i++)R(c,x+57,g-100+i*20,6,10,fd('#7a7468'));},
cattle(c,x,g){for(let i=0;i<4;i++){const xx=x+i*40;E(c,xx+16,g-14,13,7,fd(['#f4f1e8','#8b5a2b','#e8d8c0','#333'][i]));R(c,xx+6,g-10,2,10,fd('#5a4a3a'));R(c,xx+24,g-10,2,10,fd('#5a4a3a'));C(c,xx+30,g-18,4,fd(['#f4f1e8','#8b5a2b','#e8d8c0','#333'][i]));c.strokeStyle=fd('#e8e0c8');c.lineWidth=1.6;c.beginPath();c.moveTo(xx+28,g-21);c.quadraticCurveTo(xx+22,g-34,xx+26,g-38);c.moveTo(xx+32,g-21);c.quadraticCurveTo(xx+40,g-34,xx+36,g-38);c.stroke();}},
snowpeak(c,x,g){mtn(c,x,g,[-40,0,50,90,80,110,110,104,200,0],fd('#5e6f86'));mtn(c,x,g,[38,80,50,90,80,110,110,104,124,86,100,92,80,88,62,94],fd('#ffffff',.05));},
kicc(c,x,g){const s=fd('#c7a27a');R(c,x+20,g-14,90,14,fd('#a8885f'));R(c,x+56,g-120,20,106,s);for(let i=0;i<14;i++)R(c,x+58,g-114+i*7,16,2,fd('#7a5a3a'));E(c,x+66,g-124,16,5,fd('#a8885f'));c.fillStyle=fd('#c7a27a');c.beginPath();c.moveTo(x+20,g-14);c.quadraticCurveTo(x+30,g-46,x+50,g-46);c.lineTo(x+50,g-14);c.fill();},
dhow(c,x,g){R(c,x-20,g-12,200,12,fd('#3aa0d0',.2));for(let i=0;i<2;i++){const xx=x+i*80;P(c,[xx,g-14,xx+56,g-14,xx+48,g-6,xx+6,g-6],fd('#7a5230'));R(c,xx+26,g-74,2,60,fd('#5a3e2a'));P(c,[xx+28,g-74,xx+60,g-22,xx+10,g-22],fd('#f4ecd8'));}R(c,x+150,g-50,40,38,fd('#e8dcc0'));R(c,x+160,g-36,10,24,fd('#6b4a2a'));},
kasubi(c,x,g){c.fillStyle=fd('#c49a5a');c.beginPath();c.moveTo(x,g);c.quadraticCurveTo(x+10,g-80,x+80,g-86);c.quadraticCurveTo(x+150,g-80,x+160,g);c.fill();c.strokeStyle=fd('#9a7440');c.lineWidth=1;for(let i=1;i<6;i++){c.beginPath();c.moveTo(x+i*4,g-i*12);c.quadraticCurveTo(x+80,g-86-i*2+i*12,x+160-i*4,g-i*12);c.stroke();}R(c,x+66,g-26,28,26,fd('#3e2a18'));},
hills(c,x,g){for(let i=0;i<4;i++){c.fillStyle=fd(['#5d8a3a','#6b9a45','#4e7a32','#7aa850'][i]);c.beginPath();c.moveTo(x+i*44-40,g);c.quadraticCurveTo(x+i*44+20,g-60-hsh(i)*30,x+i*44+90,g);c.fill();}c.fillStyle=fd('#3e6a28');for(let i=0;i<12;i++)c.fillRect(x+i*13,g-20-hsh(i)*14,8,1.4);},
drums(c,x,g){for(let i=0;i<5;i++){const xx=x+i*30,h=34+hsh(i)*8;P(c,[xx,g,xx+24,g,xx+28,g-h,xx-4,g-h],fd('#8b4513'));E(c,xx+12,g-h,16,4,fd('#f2e2c4'));c.strokeStyle=fd('#ce1126');c.lineWidth=1;c.beginPath();for(let k=0;k<5;k++){c.moveTo(xx-2+k*6,g-h+3);c.lineTo(xx+k*6,g-3);}c.stroke();}},
lalibela(c,x,g){R(c,x-10,g-8,170,8,fd('#8a6a4a'));P(c,[x+20,g-8,x+30,g-40,x+120,g-40,x+130,g-8],fd('#5a4030'));R(c,x+45,g-36,60,30,fd('#b06a3e'));R(c,x+66,g-62,18,60,fd('#c47a48'));R(c,x+52,g-48,46,14,fd('#c47a48'));for(let i=0;i<3;i++)R(c,x+50+i*18,g-30,8,12,fd('#5a3020'));},
stele(c,x,g){for(const [dx,h,w] of [[0,90,16],[30,130,20],[66,70,14],[90,104,16]]){R(c,x+dx,g-h,w,h,fd('#8f8578'));C(c,x+dx+w/2,g-h,w/2,fd('#8f8578'));for(let k=0;k<Math.floor(h/18);k++)R(c,x+dx+3,g-h+10+k*18,w-6,8,fd('#6f665a'));}},
tagliero(c,x,g){const s=fd('#f2ece0');R(c,x+50,g-60,30,60,s);R(c,x+60,g-90,10,30,s);P(c,[x+50,g-60,x-10,g-56,x-10,g-52,x+50,g-50],s);P(c,[x+80,g-60,x+140,g-56,x+140,g-52,x+80,g-50],s);R(c,x+54,g-40,22,30,fd('#7aa3c6'));R(c,x+57,g-96,16,6,fd('#d62828'));},
saltlake(c,x,g){E(c,x+90,g-2,110,10,fd('#f6f6f0',.05),Math.PI,0);E(c,x+90,g-2,60,6,fd('#3fc1c9',.1),Math.PI,0);mtn(c,x,g,[-30,0,0,40,30,20,60,0],fd('#5a4a42'));mtn(c,x,g,[130,0,160,36,200,0],fd('#5a4a42'));},
chimneys(c,x,g){for(let i=0;i<6;i++){const xx=x+i*28,h=40+hsh(i)*50;P(c,[xx,g,xx+6,g-h,xx+14,g-h,xx+20,g],fd('#a89070'));if(i%2)for(let k=0;k<3;k++)C(c,xx+10+k*3,g-h-6-k*7,4+k,'rgba(240,240,240,.55)');}},
delta(c,x,g){R(c,x-10,g-10,180,10,fd('#4aa0c0',.2));for(let i=0;i<10;i++){c.strokeStyle=fd('#5a8a3a');c.lineWidth=1.2;c.beginPath();c.moveTo(x+i*16,g-6);c.lineTo(x+i*16+(hsh(i)-.5)*6,g-30);c.stroke();}P(c,[x+60,g-12,x+110,g-12,x+104,g-7,x+66,g-7],fd('#5a3e2a'));R(c,x+84,g-34,1.4,22,fd('#5a3e2a'));C(c,x+84,g-34,3,fd('#7a5a3a'));},
greatzim(c,x,g){const s=fd('#8f8070'),d=fd('#6f6254');c.fillStyle=s;c.beginPath();c.moveTo(x,g);c.lineTo(x,g-40);c.quadraticCurveTo(x+80,g-56,x+170,g-40);c.lineTo(x+170,g);c.fill();for(let k=0;k<6;k++)R(c,x,g-8-k*6,170,1.2,d);P(c,[x+110,g-40,x+134,g-40,x+130,g-100,x+114,g-100],s);for(let k=0;k<8;k++)R(c,x+112,g-46-k*7,20-k,1,d);c.fillStyle=d;for(let i=0;i<8;i++)c.fillRect(x+8+i*10,g-36,5,2);},
balancing(c,x,g){E(c,x+40,g-22,40,22,fd('#8a7a6e'));E(c,x+46,g-56,24,14,fd('#7a6a5e'));E(c,x+40,g-78,14,10,fd('#9a8a7e'));E(c,x+120,g-18,30,18,fd('#7a6a5e'));E(c,x+124,g-44,18,12,fd('#8a7a6e'));},
dunesred(c,x,g){c.fillStyle=fd('#d9572b',.15);c.beginPath();c.moveTo(x-30,g);c.lineTo(x+70,g-110);c.lineTo(x+170,g);c.fill();P(c,[x+70,g-110,x+170,g,x+90,g],fd('#a93a1a',.15));R(c,x+20,g-6,100,6,fd('#efe6d0'));for(const tx of [x+40,x+90]){c.strokeStyle=fd('#2a1a10',.05);c.lineWidth=1.6;c.beginPath();c.moveTo(tx,g-4);c.lineTo(tx,g-24);c.lineTo(tx-6,g-32);c.moveTo(tx,g-18);c.lineTo(tx+7,g-28);c.stroke();}},
table(c,x,g){mtn(c,x,g,[-30,0,10,100,30,108,150,108,170,96,210,0],fd('#5b6a72'));R(c,x+30,g-112,120,4,'rgba(255,255,255,.75)');mtn(c,x,g,[160,0,190,80,205,92,230,0],fd('#4c5a62'));},
moko(c,x,g){mtn(c,x,g,[-20,0,60,70,70,96,80,106,90,96,100,70,180,0],fd('#5f7a52'));C(c,x+80,g-108,4,fd('#5f7a52'));},
rondavel(c,x,g){for(let i=0;i<3;i++){const xx=x+i*52;R(c,xx,g-26,40,26,fd(['#e8d8b8','#d9b48a','#f0e4cc'][i]));P(c,[xx-6,g-26,xx+46,g-26,xx+20,g-50],fd('#b8955a'));R(c,xx+15,g-14,10,14,fd('#5a3e2a'));c.fillStyle=fd('#3e5eb9');c.fillRect(xx,g-8,40,2);}},
beehive(c,x,g){for(let i=0;i<4;i++){const xx=x+i*40;c.fillStyle=fd('#c9a05a');c.beginPath();c.ellipse(xx+18,g,18,30,0,Math.PI,0);c.fill();c.strokeStyle=fd('#a07a3a');c.lineWidth=.8;for(let k=1;k<5;k++){c.beginPath();c.ellipse(xx+18,g,18-k*1.5,30-k*6,0,Math.PI*1.1,Math.PI*1.9);c.stroke();}R(c,xx+14,g-8,8,8,fd('#3e2a18'));}},
bigrock(c,x,g){c.fillStyle=fd('#7c7a72');c.beginPath();c.moveTo(x-10,g);c.quadraticCurveTo(x+20,g-110,x+90,g-112);c.quadraticCurveTo(x+170,g-100,x+190,g);c.fill();c.fillStyle=fd('#96948a');c.beginPath();c.moveTo(x+40,g-80);c.quadraticCurveTo(x+80,g-104,x+120,g-90);c.lineTo(x+90,g-80);c.fill();},
baobabs(c,x,g){for(let i=0;i<5;i++){const xx=x+i*34,h=70+hsh(i)*30;P(c,[xx,g,xx+18,g,xx+15,g-h,xx+3,g-h],fd('#9a7a5a'));c.strokeStyle=fd('#6b5a3a');c.lineWidth=2;for(let k=0;k<4;k++){c.beginPath();c.moveTo(xx+9,g-h);c.lineTo(xx+9+(k-1.5)*7,g-h-8-hsh(i+k)*6);c.stroke();}C(c,xx+9,g-h-12,8,fd('#5a8a3a'));}},
tsingy(c,x,g){for(let i=0;i<18;i++){const xx=x+i*9,h=30+hsh(i+4)*60;P(c,[xx,g,xx+4,g-h,xx+9,g],fd(i%2?'#8a8a86':'#9e9e98'));}},
lemorne(c,x,g){R(c,x-20,g-10,220,10,fd('#2fc4d6',.15));mtn(c,x,g,[0,10,50,100,90,112,130,90,170,10],fd('#3e6b3a'));},
sevencolors(c,x,g){const cols=['#7a3b2e','#b5562f','#d9893b','#8a5a8a','#5a6aa8','#3e7a6a','#c9a05a'];for(let i=0;i<7;i++){c.fillStyle=fd(cols[i],.15);c.beginPath();c.moveTo(x+i*10,g);c.quadraticCurveTo(x+80,g-60+i*7,x+160-i*10,g);c.fill();}},
boulders(c,x,g){R(c,x-20,g-6,220,6,fd('#f4ecd8',.05));for(const [dx,rx,ry] of [[20,26,30],[60,22,44],[110,34,26],[150,18,34]])E(c,x+dx,g-2,rx,ry,fd('#b98a7a'),Math.PI,0);palm(c,x+86,g-4,1.1,fd('#2e7d32'),fd('#7a5a3a'),.3);},
clocktower(c,x,g){const s=fd('#c0c4c8');R(c,x+40,g-70,10,70,s);R(c,x+30,g-80,30,12,s);C(c,x+45,g-90,9,fd('#f4f1e8'));c.strokeStyle='#222';c.lineWidth=1;c.beginPath();c.moveTo(x+45,g-90);c.lineTo(x+45,g-96);c.moveTo(x+45,g-90);c.lineTo(x+49,g-90);c.stroke();R(c,x+42,g-104,6,6,s);R(c,x+20,g-6,50,6,fd('#a0a4a8'));},
station(c,x,g){const s=fd('#e9d36b');R(c,x,g-46,150,46,s);dome(c,x+75,g-46,24,fd('#3e8a5a'));for(let i=0;i<7;i++){R(c,x+8+i*20,g-36,10,24,fd('#7a6a3a'));}R(c,x,g-48,150,3,fd('#ffffff'));},
};

// ---------- végétation ----------
function palm(c,x,g,s,leaf,trunk,lean=0){c.strokeStyle=trunk;c.lineWidth=3*s;c.beginPath();c.moveTo(x,g);c.quadraticCurveTo(x+lean*20*s,g-24*s,x+lean*30*s,g-40*s);c.stroke();const tx=x+lean*30*s,ty=g-40*s;c.fillStyle=leaf;for(let i=0;i<6;i++){const a=-Math.PI+i/5*Math.PI;c.beginPath();c.ellipse(tx+Math.cos(a)*9*s,ty+Math.sin(a)*4*s+3*s,10*s,2.4*s,a,0,7);c.fill();}C(c,tx,ty+2*s,2.4*s,shade(trunk,-.2));}
function acacia(c,x,g,s,leaf,trunk){c.strokeStyle=trunk;c.lineWidth=2.4*s;c.beginPath();c.moveTo(x,g);c.lineTo(x,g-18*s);c.lineTo(x-10*s,g-30*s);c.moveTo(x,g-18*s);c.lineTo(x+12*s,g-31*s);c.stroke();E(c,x,g-33*s,26*s,6*s,leaf);}
function baobab(c,x,g,s,leaf,trunk){P(c,[x-7*s,g,x+7*s,g,x+5*s,g-34*s,x-5*s,g-34*s],trunk);c.strokeStyle=trunk;c.lineWidth=1.6*s;for(let k=0;k<4;k++){c.beginPath();c.moveTo(x,g-33*s);c.lineTo(x+(k-1.5)*7*s,g-42*s);c.stroke();}E(c,x,g-43*s,14*s,4*s,leaf);}
function bush(c,x,g,s,leaf){C(c,x,g-5*s,6*s,leaf);C(c,x+6*s,g-4*s,5*s,shade(leaf,-.1));C(c,x-6*s,g-3*s,4*s,shade(leaf,.1));}
function bigTree(c,x,g,s,leaf,trunk){R(c,x-2.5*s,g-34*s,5*s,34*s,trunk);C(c,x,g-40*s,16*s,leaf);C(c,x-10*s,g-32*s,10*s,shade(leaf,-.1));C(c,x+11*s,g-34*s,11*s,shade(leaf,.08));}
function banana(c,x,g,s,leaf,trunk){R(c,x-1.5*s,g-22*s,3*s,22*s,trunk);c.fillStyle=leaf;for(let i=0;i<5;i++){const a=-2.6+i*.55;c.beginPath();c.ellipse(x+Math.cos(a)*9*s,g-24*s+Math.sin(a)*7*s,9*s,3*s,a,0,7);c.fill();}}
function reeds(c,x,g,s,leaf){c.strokeStyle=leaf;c.lineWidth=1;for(let i=0;i<7;i++){c.beginPath();c.moveTo(x+i*2*s,g);c.lineTo(x+i*2*s+(i-3)*s,g-(16+hsh(i)*10)*s);c.stroke();}C(c,x+6*s,g-26*s,3*s,shade(leaf,-.2));}
function aloe(c,x,g,s,leaf){c.fillStyle=leaf;for(let i=0;i<7;i++){const a=-Math.PI/2+(i-3)*.35;c.beginPath();c.moveTo(x-1.5*s,g);c.lineTo(x+Math.cos(a)*14*s,g+Math.sin(a)*14*s);c.lineTo(x+1.5*s,g);c.fill();}R(c,x-.5*s,g-26*s,1*s,12*s,'#e85d2a');}
function eucalyptus(c,x,g,s,leaf,trunk){R(c,x-1.5*s,g-46*s,3*s,46*s,'#d9cfc0');E(c,x,g-46*s,8*s,14*s,leaf);E(c,x+5*s,g-34*s,6*s,9*s,shade(leaf,.1));}
function flora(c,land,x,g,i,pal){
  const r=hsh(i),s=.8+hsh(i+33)*.6,leaf=pal.leaf,trunk=pal.trunk;
  switch(land){
    case 'desert':if(r<.35)palm(c,x,g,s,leaf,trunk,(r-.2));else if(r<.6)bush(c,x,g,s*.7,shade(leaf,.25));else if(r<.7)E(c,x,g-3,8*s,5*s,shade(pal.gr,-.2));break;
    case 'savanna':if(r<.4)acacia(c,x,g,s,leaf,trunk);else if(r<.55)baobab(c,x,g,s,leaf,trunk);else bush(c,x,g,s*.7,leaf);break;
    case 'forest':if(r<.5)bigTree(c,x,g,s,leaf,trunk);else if(r<.8)banana(c,x,g,s,shade(leaf,.15),trunk);else bush(c,x,g,s,leaf);break;
    case 'highland':if(r<.45)eucalyptus(c,x,g,s,leaf,trunk);else if(r<.7)bigTree(c,x,g,s*.8,leaf,trunk);else bush(c,x,g,s*.8,leaf);break;
    case 'coast':case 'island':if(r<.55)palm(c,x,g,s,leaf,trunk,r<.27?.35:-.3);else if(r<.75)banana(c,x,g,s*.9,leaf,trunk);else bush(c,x,g,s*.7,leaf);break;
    case 'wetland':if(r<.4)reeds(c,x,g,s,leaf);else if(r<.7)palm(c,x,g,s,leaf,trunk,.1);else bush(c,x,g,s,leaf);break;
    case 'city':if(r<.35)palm(c,x,g,s,leaf,trunk,0);else if(r<.65){R(c,x,g-40,2,40,'#4a4a52');R(c,x-4,g-41,10,3,'#4a4a52');R(c,x-3,g-38,8,2,'#f8d878');}break;
    case 'souk':if(r<.3)palm(c,x,g,s,leaf,trunk,.1);else if(r<.6){R(c,x,g-30,2,30,'#3a2a1a');E(c,x+1,g-32,4,5,['#e63946','#f8b800','#2a9d8f'][i%3]);}else if(r<.8){E(c,x,g-6,6,6,'#b5562f');E(c,x+10,g-5,5,5,'#c97040');}break;
    case 'oasis':if(r<.75)palm(c,x,g,s*1.1,leaf,trunk,(r-.37));else bush(c,x,g,s,leaf);break;
    case 'mountain':if(r<.4)aloe(c,x,g,s,leaf);else if(r<.6)bigTree(c,x,g,s*.7,leaf,trunk);else bush(c,x,g,s*.8,leaf);break;
  }
}
function paletteOf(co){
  const leaf={city:'#3a9a3e',souk:'#5a8a3a',oasis:'#3a8a2e',desert:'#6f8a3a',savanna:'#6a8f3a',forest:'#2f7a34',highland:'#4f8a3e',coast:'#3a9a3e',island:'#2f9a46',wetland:'#5a9a3e',mountain:'#5f8a45'}[co.land]||'#4a8a3a';
  return {leaf,trunk:'#6b4a2e',gr:co.gr,far:mix(co.sky[1],co.gr,.35),far2:mix(co.sky[1],co.gr,.55)};
}
// ---------- rendu des couches ----------
function drawSky(c,co,t){
  const g=c.createLinearGradient(0,0,0,GY);g.addColorStop(0,co.sky[0]);g.addColorStop(1,co.sky[1]);c.fillStyle=g;c.fillRect(0,0,W,GY+2);
  if(co.n){drawStars(c,t);return;}
  const sx=380,sy=48;const sg=c.createRadialGradient(sx,sy,4,sx,sy,60);sg.addColorStop(0,'rgba(255,250,220,.95)');sg.addColorStop(.25,'rgba(255,240,180,.5)');sg.addColorStop(1,'rgba(255,240,180,0)');c.fillStyle=sg;c.fillRect(sx-60,sy-60,120,120);C(c,sx,sy,13,'#fff8d8');
  if(co.land!=='desert'&&co.land!=='oasis'){c.fillStyle='rgba(255,255,255,.75)';for(let i=0;i<5;i++){const x=((i*137-t*4*(1+i%3*.3))%620+620)%620-70,y=24+hsh(i)*50;E(c,x,y,22,6,'rgba(255,255,255,.7)');E(c,x+12,y-4,14,6,'rgba(255,255,255,.7)');}}
}
function drawFar(c,co,cam,pal){
  const off=cam*.08;const land=co.land;
  if(land==='coast'||land==='island'){R(c,0,150,W,GY-150,mix(co.sky[1],'#1a7fc0',.55));c.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<14;i++){const x=((i*53-off*2)%520+520)%520-20;c.fillRect(x,160+(i%4)*14,18,1);} }
  c.fillStyle=pal.far;c.beginPath();c.moveTo(0,GY);
  const base=land==='coast'||land==='island'?168:140,amp={desert:18,savanna:14,forest:22,highland:40,coast:10,island:26,wetland:8,mountain:58}[land]||20;
  const sharp=land==='mountain'||land==='highland';
  for(let x=0;x<=W;x+=4){const u=(x+off)/70;let h=Math.sin(u)*.6+Math.sin(u*2.3+1)*.3+Math.sin(u*.37+2)*.8;if(sharp)h=Math.abs(h)*1.4-.3;c.lineTo(x,base-h*amp-amp*.4);}
  c.lineTo(W,GY);c.fill();
  c.fillStyle=pal.far2;c.beginPath();c.moveTo(0,GY);const off2=cam*.16;
  for(let x=0;x<=W;x+=4){const u=(x+off2)/50;const h=Math.sin(u)*.5+Math.sin(u*1.7+3)*.4;c.lineTo(x,base+30-h*amp*.6);}c.lineTo(W,GY);c.fill();
}
function drawMonuments(c,co,cam,t,labels){
  const par=.32,sp=330,off=cam*par;const i0=Math.floor(off/sp)-1;
  for(let i=i0;i<i0+4;i++){const x=i*sp-off+60;if(x<-260||x>W+40)continue;const L=co.mon.length,m=co.mon[((i%L)+L)%L];const f=MON[m[0]];if(f){c.save();f(c,x,GY-4);c.restore();}
    if(labels){const cx=x+80;if(cx>40&&cx<W-40)labels.push([cx,m[1]]);}
  }
  // l'animal emblème traverse le décor
  const ex=((t*28+co.c.charCodeAt(0)*7)%900)-200;
  if(ex>-30&&ex<W+30){c.save();c.globalAlpha=.95;c.translate(W-ex,GY-12+Math.abs(Math.sin(t*6))*-3);emoji(c,co.em[0],0,-2,24);c.restore();}
}
function drawFlora(c,co,cam,pal){const sp=74,off=cam*.6;const i0=Math.floor(off/sp)-1;for(let i=i0;i<i0+9;i++){const x=i*sp-off+hsh(i+7)*30;if(hsh(i+3)<.25)continue;flora(c,co.land,x,GY,i+co.c.charCodeAt(1),pal);}}
function drawBunting(c,co,cam,t){
  const sp=760,off=cam*.85,i0=Math.floor(off/sp)-1;
  for(let i=i0;i<i0+3;i++){const x=i*sp-off+200;if(x<-260||x>W+20)continue;
    R(c,x,82,2,GY-82,'#6b4a2e');R(c,x+220,82,2,GY-82,'#6b4a2e');
    c.strokeStyle='rgba(60,40,20,.8)';c.lineWidth=.8;c.beginPath();c.moveTo(x+1,84);c.quadraticCurveTo(x+111,116,x+221,84);c.stroke();
    for(let k=1;k<10;k++){const u=k/10,fx=x+1+u*220,fy=84+Math.sin(u*Math.PI)*28*.75+Math.sin(t*3+k)*.6;drawFlag(c,co.c,fx-6,fy,12,8);}
  }
}
function drawPole(c,co,x,t){R(c,x,GY-90,2.5,90,'#ddd');C(c,x+1.2,GY-91,2,'#d4af37');const fw=40,fh=26;
  for(let k=0;k<fw;k+=2){const dy=Math.sin(t*5+k*.18)*2.2*(k/fw);c.save();c.beginPath();c.rect(x+2.5+k,GY-88+dy,2.2,fh);c.clip();drawFlag(c,co.c,x+2.5,GY-88+dy,fw,fh);c.restore();}}
const GTILE={city:'pave',souk:'pave',medina:'pave',desert:'sand',beach:'sand',island:'sand',oasis:'sand',mountain:'stone',highland:'grass',river:'grass',wetland:'grass',lake:'grass',savanna:'grass',forest:'grass',falls:'grass',village:'grass'};
function drawGround(c,co,cam,pits){
  const g=co.gr||'#9a7a4a',kind=GTILE[co.t]||'grass',T=16,off=((cam%T)+T)%T,i0=Math.floor(cam/T),hi=shade(g,.22),lo=shade(g,-.2),lo2=shade(g,-.32);
  R(c,0,GY,W,HH-GY,g);
  for(let k=-1;k<=W/T+1;k++){const x=Math.round(k*T-off),n=i0+k;
    if(kind==='grass'){const top=shade(co.t==='savanna'||co.t==='village'?'#b8a040':'#3ca83c',0),topD=shade(top,-.25),topL=shade(top,.25);
      R(c,x,GY,T,5,top);R(c,x,GY,T,1,topL);for(let q=0;q<T;q+=4)R(c,x+q+1,GY+5,2,1,topD);R(c,x,GY+5,T,1,topD);
      for(let r=0;r<3;r++){const y=GY+7+r*13,o=r%2?T/2:0;R(c,x+o,y,1,12,lo);R(c,x+o+1,y,1,12,hi);R(c,x,y+12,T,1,lo);if((n+r)%3===0){R(c,x+5,y+4,3,2,lo2);R(c,x+5,y+4,3,1,hi);}}}
    else if(kind==='sand'){R(c,x,GY,T,2,hi);R(c,x,GY+2,T,1,shade(g,.08));
      for(let r=0;r<4;r++){const y=GY+8+r*10,o=(r%2)*8;for(let q=0;q<T;q+=8){R(c,x+q+o-4,y,4,1,lo);R(c,x+q+o,y-1,4,1,lo);R(c,x+q+o-4,y+1,4,1,hi);}}}
    else if(kind==='pave'){R(c,x,GY,T,4,shade(g,.3));R(c,x,GY+4,T,1,lo2);
      for(let r=0;r<4;r++){const y=GY+5+r*10,o=r%2?T/2:0;R(c,x+o,y,1,10,lo);R(c,x+o+1,y,1,10,hi);R(c,x,y+9,T,1,lo);R(c,x,y,T,1,hi);}}
    else{R(c,x,GY,T,3,hi);for(let r=0;r<3;r++){const y=GY+3+r*14,o=r%2?T/2:0;R(c,x+o,y,T,1,hi);R(c,x+o,y+13,T,1,lo2);R(c,x+o,y,1,14,hi);R(c,x+o+T-1,y,1,14,lo2);R(c,x+o+4,y+5,4,3,lo);}}}
  for(const p of pits){const x=p.x-cam;if(x>W||x+p.w<0)continue;R(c,x,GY,p.w,HH-GY,'#0c0806');R(c,x-2,GY,2,HH-GY,lo2);R(c,x+p.w,GY,2,HH-GY,lo2);}
}
// ---------- obstacles & objets ----------
function drawObstacle(c,o,x,t){
  const y=o.y;
  switch(o.k){
    case 'pot':for(let i=0;i<o.n;i++){const px=x+i*10;E(c,px+5,y-7,6,7,'#b5562f');R(c,px+2,y-15,6,3,'#9a4526');R(c,px+1,y-9,9,1.4,'#e9c46a');}break;
    case 'rock':E(c,x+o.w/2,y,o.w/2+1,o.h,'#7a6e64',Math.PI,0);E(c,x+o.w/2-3,y-o.h*.6,o.w/4,o.h/4,'#9a8e84');break;
    case 'drum':P(c,[x,y,x+o.w,y,x+o.w+2,y-o.h,x-2,y-o.h],'#8b4513');E(c,x+o.w/2,y-o.h,o.w/2+2,3,'#f2e2c4');c.strokeStyle='#e9c46a';c.lineWidth=.8;c.beginPath();for(let k=0;k<4;k++){c.moveTo(x+k*o.w/3,y-o.h+2);c.lineTo(x+k*o.w/3+2,y-2);}c.stroke();break;
    case 'log':R(c,x,y-o.h,o.w,o.h,'#7a4a2a');E(c,x+o.w,y-o.h/2,3,o.h/2,'#c49a6a');R(c,x+4,y-o.h+3,o.w-8,1,'#5a3418');break;
    case 'goat':{const ph=t*14;E(c,x+11,y-11,10,6,'#f4f1e8');C(c,x+2,y-16,4.2,'#f4f1e8');R(c,x-2,y-15,3,2,'#e0d8c8');c.strokeStyle='#8a7a6a';c.lineWidth=1.2;c.beginPath();c.moveTo(x+2,y-20);c.quadraticCurveTo(x+6,y-25,x+9,y-21);c.stroke();C(c,x+1,y-17,.8,'#111');R(c,x+1,y-12,1.6,3,'#e0d8c8');
      for(const [lx,p] of [[x+4,0],[x+8,Math.PI],[x+14,Math.PI/2],[x+18,Math.PI*1.5]]){c.strokeStyle='#d8d0c0';c.lineWidth=1.6;c.beginPath();c.moveTo(lx,y-7);c.lineTo(lx+Math.sin(ph+p)*2,y);c.stroke();}
      if(o.say){c.font='bold 8px Nunito,sans-serif';c.fillStyle='#fff';c.strokeStyle='#000';c.lineWidth=2;c.strokeText('Bêêê !',x-8,y-28);c.fillText('Bêêê !',x-8,y-28);}break;}
    case 'bird':{const f=Math.sin(t*16)*5;E(c,x+6,y,7,3.4,'#3d3d5c');C(c,x,y-1.5,3,'#3d3d5c');P(c,[x-3,y-2,x-7,y-1,x-3,y],'#f4a261');P(c,[x+3,y-1,x+9,y-1-f,x+12,y-1],'#2b2b44');C(c,x-.6,y-2.2,.8,'#fff');break;}
  }
}
function drawCauri(c,x,y,t){const s=1+Math.sin(t*6+x*.1)*.08;c.save();c.translate(x,y);c.scale(s,s);E(c,0,0,4.2,5.6,'#fff7e6');E(c,0,0,4.2,5.6,'rgba(0,0,0,0)');c.fillStyle='#d9b98a';c.beginPath();c.ellipse(.6,0,1.1,4.2,0,0,7);c.fill();c.strokeStyle='#7a5a3a';c.lineWidth=.6;c.beginPath();c.moveTo(.6,-3.8);c.lineTo(.6,3.8);c.stroke();c.fillStyle='rgba(255,255,255,.8)';c.fillRect(-2.6,-3,1,2);c.restore();}
function emoji(c,e,x,y,size){const n=Math.max(8,Math.round(size*.62)),ic=pixIcon(e,n),k=c.getTransform().a||1,s=(n+2)/k;c.drawImage(ic,x-s/2,y-s/2,s,s);}
