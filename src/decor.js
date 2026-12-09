// ===================== DÉCORS DÉTAILLÉS : styles de rues + monuments ajoutés =====================
// Un « style » (STYLES) habille un lieu : rangée de façades en arrière-plan (portes cloutées, moucharabiehs,
// coupoles, bougainvilliers, plats en céramique, jarres…) et accessoires au premier plan.
// Pour une nouvelle ville : ajoute un style ici (ou réutilise-en un) et ajoute le lieu dans lieux.js.

const STYLES={
 // Sidi Bou Saïd : village blanc et bleu étagé sur la falaise (effet Santorin)
 sbs:{far:['sea'],tiers:2,walls:['#ffffff','#f6f6f2','#fbfbf7'],door:'#1d5fb4',win:'#1d5fb4',dome:'#1d5fb4',domeP:.28,flowers:.55,studs:1,mash:1,steps:1,h0:34,hv:44,sp:44,props:['planters','cat','bench']},
 // Nabeul : rues de potiers, plats peints accrochés aux murs, jarres empilées
 nabeul:{walls:['#f3e7d2','#ffffff','#ead7b6','#f6ecdc'],door:'#1f8a70',win:'#2a6fb0',plates:1,jars:1,awning:['#c0392b','#f8f0e0'],studs:1,h0:36,hv:34,sp:50,props:['jars','plates','orange']},
 // oued : pas de façades, roseaux et eucalyptus au premier plan
 oued:{far:['hills'],props:['reeds','eucalyptus']},
 // Hammamet : médina blanche aux portes bleues, jasmin, remparts au bord de mer
 hammamet:{far:['sea'],walls:['#ffffff','#f7f1e4'],door:'#1d5fb4',win:'#1d5fb4',flowers:.35,jasmine:1,studs:1,mash:1,h0:28,hv:26,sp:46,rampart:1,props:['planters','jasmine','cat']},
 // Yasmine : marina, façades claires, voiliers, parasols
 yasmine:{far:['sea'],walls:['#ffffff','#f2e3c8','#ead2a8'],door:'#b8442c',win:'#1d5fb4',dome:'#ffffff',domeP:.2,arches:1,h0:30,hv:30,sp:52,props:['parasols','palm']},
 // plage simple (parasols, barques)
 plage:{far:['sea'],props:['parasols','boat']}
};

// ---------- façades ----------
function facade(c,x,w,h,g,S,i,t){i=Math.abs(i);
  const nW=S.walls.length,wall=fd(S.walls[((Math.floor(Math.abs(hsh(i+11))*nW)%nW)+nW)%nW],.08),y=g-h;
  R(c,x,y,w,h,wall);R(c,x,y,w,2,fd(shade(S.walls[0],-.08),.08));R(c,x+w-2,y,2,h,fd(shade(S.walls[0],-.12),.08));
  if(S.rampart){for(let k=0;k<w-2;k+=6)R(c,x+k,y-4,4,4,wall);}
  // porte cloutée en arc
  const dx=x+Math.round(w/2)-6,dc=fd(S.door,.08);R(c,dx,g-20,12,20,dc);C(c,dx+6,g-20,6,dc);
  R(c,dx-1,g-21,1,21,fd('#e8e0d0',.08));R(c,dx+12,g-21,1,21,fd('#e8e0d0',.08));
  if(S.studs){c.fillStyle=fd('#1a1a1a',.1);for(let yy=g-17;yy<g-2;yy+=4)for(let xx=dx+2;xx<dx+11;xx+=3)c.fillRect(xx,yy,1,1);c.fillRect(dx+5,g-22,2,2);}
  R(c,dx+8,g-10,2,1,fd('#f8b800',.1));
  // fenêtres (moucharabieh bleu)
  const nw=w>44?2:1;for(let k=0;k<nw;k++){const wx=x+5+k*(w-17),wy=y+8;if(wy>g-30)break;const wc=fd(S.win,.08);
    R(c,wx,wy,8,10,fd('#24324a',.1));if(S.mash){R(c,wx-1,wy-1,10,12,wc);c.fillStyle=fd('#ffffff',.08);for(let yy=wy+1;yy<wy+11;yy+=2)c.fillRect(wx,yy,8,1);R(c,wx-1,wy-3,10,2,wc);}else{R(c,wx,wy,8,1,wc);R(c,wx+3,wy,1,10,wc);}}
  // coupole
  if(S.dome&&hsh(i+5)<(S.domeP||.25)){dome(c,x+w/2,y,Math.min(10,w/3),fd(S.dome,.08));R(c,x+w/2-.5,y-Math.min(10,w/3)-4,1,4,fd('#f8b800',.1));}
  if(S.arches){for(let k=0;k<Math.floor(w/12);k++){const ax=x+3+k*12;R(c,ax,g-30,9,10,fd('#2a2a2a',.1));C(c,ax+4.5,g-30,4.5,fd('#2a2a2a',.1));}}
  // plats en céramique accrochés
  if(S.plates){const pc=['#1d5fb4','#1f8a70','#f8b800','#c0392b','#ffffff'];for(let k=0;k<Math.floor((w-6)/9);k++){const px=x+6+k*9,py=g-28-((k+i)%2)*8;if(Math.abs(px+3-(dx+6))<9)continue;const col=pc[(k+i)%pc.length];C(c,px,py,4,fd(col,.08));C(c,px,py,2.5,fd('#fbf3e0',.08));C(c,px,py,1,fd(pc[(k+i+2)%pc.length],.08));}}
  // auvent rayé
  if(S.awning){const [a,b]=S.awning;for(let k=0;k<w;k+=4)R(c,x+k,g-36,2,5,fd(k%8?b:a,.08));R(c,x,g-31,w,1,fd(shade(a,-.3),.08));}
  // bougainvillier / jasmin
  if(S.flowers&&hsh(i+21)<S.flowers){const fx=hsh(i+3)<.5?x+2:x+w-12;for(let k=0;k<26;k++){const ux=fx+hsh(i*7+k)*12,uy=y-2+hsh(i*5+k)*(h*.6);c.fillStyle=fd(k%3?'#e8338a':'#2f7a34',.08);c.fillRect(ux|0,uy|0,2,2);}}
  if(S.jasmine&&hsh(i+31)<.4){for(let k=0;k<12;k++){c.fillStyle=fd(k%2?'#ffffff':'#3a8a3a',.08);c.fillRect(x+3+hsh(i+k)*(w-6)|0,y+2+hsh(i+k*3)*10|0,1,1);}}
  // jarres au pied du mur
  if(S.jars){for(let k=0;k<3;k++){const jx=x+3+k*7;if(Math.abs(jx-(dx+3))<10)continue;jar(c,jx,g,5+((i+k)%3),k%2?'#b5651d':'#1d5fb4');}}
  if(S.steps&&hsh(i+41)<.5){for(let k=0;k<4;k++)R(c,x+w-14+k*3,g-4-k*3,14-k*3,3,fd('#ececec',.08));}
}
function jar(c,x,g,s,col){const b=fd(col,.08);E(c,x+s,g-s*1.3,s,s*1.3,b);R(c,x+s*.5,g-s*2.8,s,s*.5,b);R(c,x+s*.3,g-s*3,s*1.4,s*.3,fd(shade(col,-.25),.08));R(c,x+s*.4,g-s*1.6,s*1.2,1,fd(col==='#1d5fb4'?'#ffffff':'#f8d878',.08));}
function drawStyleDecor(c,sc,cam,t){const S=STYLES[sc.sty];if(!S||!S.walls)return;
  const tiers=S.tiers||1;
  for(let tier=tiers-1;tier>=0;tier--){const par=tier?.14:.22,sp=(S.sp||48)+tier*6,off=cam*par+tier*97,g=GY-6-tier*40,i0=Math.floor(off/sp)-1;
    for(let i=i0;i<i0+Math.ceil(W/sp)+3;i++){const x=i*sp-off,w=sp-4-Math.floor(hsh(i+tier*50)*8),h=S.h0+hsh(i+tier*70)*S.hv;facade(c,x,w,h+(tier?10:0),g,S,i+tier*1000,t);}
    if(tier){R(c,0,g,W,40,fd(S.walls[0],.1));for(let k=0;k<W;k+=16)R(c,k,g+4,8,1,fd('#d8d8d0',.1));}}
}

// ---------- accessoires de premier plan ----------
function drawStyleProps(c,sc,cam,t){const S=STYLES[sc.sty];if(!S||!S.props)return;
  const sp=96,off=cam*.62,i0=Math.floor(off/sp)-1;
  for(let i=i0;i<i0+8;i++){const x=i*sp-off+hsh(i+77)*30,k=S.props[((i%S.props.length)+S.props.length)%S.props.length],g=GY;
    if(hsh(i+88)<.3)continue;
    if(k==='planters'){R(c,x,g-9,10,9,'#1d5fb4');R(c,x-1,g-10,12,2,'#2a74d0');for(let q=0;q<8;q++)R(c,x+1+hsh(i+q)*8|0,g-16+hsh(i+q*2)*6|0,2,2,q%3?'#2f8a34':'#e8338a');}
    else if(k==='cat'){R(c,x,g-5,8,4,'#f0a040');R(c,x+6,g-8,4,4,'#f0a040');R(c,x+6,g-9,1,1,'#f0a040');R(c,x+9,g-9,1,1,'#f0a040');R(c,x-2,g-7+Math.round(Math.sin(t*3)),2,1,'#f0a040');R(c,x+8,g-7,1,1,'#000');}
    else if(k==='bench'){R(c,x,g-8,22,2,'#1d5fb4');R(c,x+1,g-6,2,6,'#1d5fb4');R(c,x+19,g-6,2,6,'#1d5fb4');R(c,x,g-12,22,1,'#1d5fb4');}
    else if(k==='jars'){jar(c,x,g,7,'#b5651d');jar(c,x+15,g,5,'#1d5fb4');jar(c,x+26,g,6,'#1f8a70');}
    else if(k==='plates'){R(c,x,g-26,30,26,'#8c5028');R(c,x,g-26,30,2,'#5c3418');const pc=['#1d5fb4','#f8b800','#1f8a70','#c0392b'];for(let q=0;q<6;q++){const px=x+6+(q%3)*9,py=g-19+Math.floor(q/3)*9;C(c,px,py,4,pc[q%4]);C(c,px,py,2,'#fbf3e0');}}
    else if(k==='orange'){R(c,x+5,g-14,3,14,'#6b4a2e');C(c,x+6,g-20,9,'#2f7a34');for(let q=0;q<5;q++)C(c,x+hsh(i+q)*12,g-24+hsh(i+q*3)*9,1.5,'#f89820');}
    else if(k==='reeds'){for(let q=0;q<9;q++){const rx=x+q*3,rh=14+hsh(i+q)*12;R(c,rx,g-rh,1,rh,'#5a7a2a');R(c,rx-1,g-rh,2,3,'#8a5a2b');}}
    else if(k==='eucalyptus'){R(c,x+6,g-46,4,46,'#d8d0c0');R(c,x+7,g-46,1,46,'#b0a898');E(c,x+8,g-52,16,12,'#5a8a6a');E(c,x,g-44,9,7,'#6a9a7a');E(c,x+17,g-42,9,6,'#4a7a5a');}
    else if(k==='jasmine'){for(let q=0;q<14;q++)R(c,x+hsh(i+q)*14|0,g-10+hsh(i+q*5)*9|0,2,2,q%2?'#ffffff':'#3a8a3a');}
    else if(k==='parasols'){R(c,x+9,g-22,1,22,'#ffffff');P(c,[x-2,g-22,x+10,g-30,x+22,g-22],q2(i)?'#e40058':'#1d5fb4');R(c,x+2,g-22,16,1,'#ffffff');R(c,x+14,g-3,10,3,'#f8f0e0');}
    else if(k==='boat'){P(c,[x,g-8,x+30,g-8,x+26,g-1,x+4,g-1],'#1d5fb4');R(c,x+2,g-9,26,2,'#ffffff');R(c,x+5,g-6,20,1,'#f8b800');R(c,x+14,g-24,1,16,'#6b4a2e');}
    else if(k==='palm'){R(c,x+6,g-40,3,40,'#8a5a2b');for(let q=0;q<5;q++){const a=-2.6+q*.55;P(c,[x+7,g-41,x+7+Math.cos(a)*16,g-41+Math.sin(a)*8-2,x+7+Math.cos(a)*16,g-41+Math.sin(a)*8+2],'#2f8a34');}}
  }
}
function q2(i){return hsh(i+5)<.5;}

// ---------- nouveaux monuments ----------
Object.assign(MON,{
 // atelier de potier : étal, étagères de jarres et de plats, le tour du potier
 poterie(c,x,g){R(c,x,g-62,150,62,fd('#ead7b6'));R(c,x,g-62,150,3,fd('#c8b090'));for(let k=0;k<150;k+=8)R(c,x+k,g-70,4,8,fd(k%16?'#f8f0e0':'#1d5fb4'));
   for(let r=0;r<3;r++){R(c,x+6,g-58+r*16,90,2,fd('#8c5028'));for(let k=0;k<9;k++){const col=['#1d5fb4','#1f8a70','#f8b800','#c0392b','#b5651d'][(k+r)%5];if((k+r)%2)C(c,x+11+k*10,g-62+r*16,4,fd(col));else jar(c,x+7+k*10,g-58+r*16,3,col);}}
   R(c,x+104,g-40,40,40,fd('#2a2a2a'));C(c,x+124,g-40,20,fd('#2a2a2a'));R(c,x+116,g-16,16,4,fd('#8c5028'));E(c,x+124,g-20,7,4,fd('#b5651d'));R(c,x+121,g-30,6,10,fd('#b5651d'));
   for(let k=0;k<4;k++)jar(c,x+4+k*16,g,8+(k%2)*2,k%2?'#1d5fb4':'#b5651d');},
 // la grande jarre de Nabeul, un arbre qui en sort
 jarre(c,x,g){R(c,x+40,g-10,80,10,fd('#d8d0c0'));R(c,x+36,g-12,88,3,fd('#bfb5a0'));E(c,x+80,g-52,34,40,fd('#c87838'));R(c,x+62,g-96,36,10,fd('#c87838'));R(c,x+58,g-100,44,5,fd('#a85a28'));
   for(let k=0;k<5;k++)R(c,x+50+k*12,g-60,8,8,fd(k%2?'#1d5fb4':'#f8f0e0'));R(c,x+48,g-46,64,2,fd('#1d5fb4'));R(c,x+50,g-70,60,2,fd('#1d5fb4'));
   R(c,x+78,g-128,4,30,fd('#6b4a2e'));C(c,x+80,g-136,18,fd('#2f7a34'));C(c,x+68,g-128,10,fd('#3a8a3a'));C(c,x+93,g-128,10,fd('#2f7a34'));for(let k=0;k<6;k++)C(c,x+66+hsh(k)*28,g-142+hsh(k+9)*18,2,fd('#f89820'));
   E(c,x+44,g-74,6,10,fd('#c87838'));E(c,x+116,g-74,6,10,fd('#c87838'));},
 // mosquée de Sidi Achour : murs blancs, portes vertes, minaret carré à toit de tuiles vertes
 sidiachour(c,x,g){const wh=fd('#fbfbf6'),gr=fd('#1f8a50');R(c,x,g-40,130,40,wh);R(c,x,g-42,130,3,fd('#e0dccc'));for(let k=0;k<5;k++){R(c,x+10+k*23,g-24,12,24,gr);C(c,x+16+k*23,g-24,6,gr);}
   dome(c,x+38,g-40,14,wh);dome(c,x+38,g-40,11,fd('#f0efe8'));R(c,x+37,g-60,2,6,fd('#d4af37'));
   R(c,x+90,g-120,28,80,wh);R(c,x+90,g-120,28,3,fd('#d8d4c4'));P(c,[x+88,g-120,x+104,g-140,x+120,g-120],gr);R(c,x+103,g-148,2,9,fd('#d4af37'));C(c,x+104,g-149,2,fd('#d4af37'));
   for(let k=0;k<3;k++){R(c,x+96,g-110+k*22,6,10,fd('#2a2a2a'));C(c,x+99,g-110+k*22,3,fd('#2a2a2a'));R(c,x+107,g-110+k*22,6,10,fd('#2a2a2a'));C(c,x+110,g-110+k*22,3,fd('#2a2a2a'));}
   for(let k=0;k<28;k+=4)R(c,x+90+k,g-86,2,3,gr);},
 // l'oued Souhil et son vieux pont de pierre : un lit À SEC, sable et galets (l'eau ne passe qu'après les grosses pluies)
 oued(c,x,g){R(c,x-20,g-14,200,14,fd('#d8c090'));R(c,x-20,g-14,200,2,fd('#c0a070'));for(let k=0;k<24;k++){const gx=x-16+((k*37)%196),gy=g-11+((k*13)%9);R(c,gx,gy,3,2,fd(k%3?'#a89878':'#bcb0a0'));R(c,gx,gy,3,1,fd('#d8d0c0'));}for(let k=0;k<8;k++)R(c,x-10+k*24,g-6+(k%2)*2,12,1,fd('#c8ac78'));
   R(c,x,g-46,160,12,fd('#c8b090'));for(let k=0;k<4;k++){R(c,x+4+k*40,g-34,10,34,fd('#b09878'));c.fillStyle=fd('#2a5a70');c.beginPath();c.arc(x+34+k*40,g-14,16,Math.PI,0);c.fill();}
   R(c,x,g-50,160,4,fd('#a08868'));for(let k=0;k<160;k+=10)R(c,x+k,g-54,2,4,fd('#a08868'));
   for(let k=0;k<3;k++){const ex=x+20+k*60;R(c,ex,g-90,3,40,fd('#d8d0c0'));E(c,ex+1,g-96,12,9,fd('#2f8a44'));E(c,ex-6,g-90,7,5,fd('#3a9a4a'));}},
 // kasbah / remparts au bord de mer (Hammamet)
 kasbahsea(c,x,g){const st=fd('#d8b880'),dk=fd('#b8985e');R(c,x-20,g-10,200,10,fd('#2f8fd0'));R(c,x,g-62,150,52,st);for(let k=0;k<150;k+=10)R(c,x+k,g-70,6,8,st);
   R(c,x+100,g-96,36,86,st);for(let k=0;k<36;k+=9)R(c,x+100+k,g-104,5,8,st);R(c,x+110,g-80,6,10,fd('#2a2a2a'));R(c,x+120,g-80,6,10,fd('#2a2a2a'));
   R(c,x+30,g-40,20,30,fd('#2a2a2a'));C(c,x+40,g-40,10,fd('#2a2a2a'));R(c,x+28,g-52,24,3,dk);for(let k=0;k<6;k++)R(c,x+4+k*24,g-30,2,10,dk);
   R(c,x+117,g-118,2,14,fd('#6b4a2e'));P(c,[x+119,g-118,x+134,g-114,x+119,g-110],fd('#e70013'));C(c,x+126,g-114,1.6,fd('#ffffff'));},
 // marina : quai, voiliers, phare
 marina(c,x,g){R(c,x-20,g-12,210,12,fd('#2f8fd0'));R(c,x,g-16,150,4,fd('#c8c0b0'));
   for(let k=0;k<4;k++){const bx=x+8+k*34;P(c,[bx,g-14,bx+26,g-14,bx+22,g-8,bx+4,g-8],fd(k%2?'#ffffff':'#1d5fb4'));R(c,bx+12,g-58+k%2*8,1,44,fd('#6b4a2e'));P(c,[bx+13,g-56+k%2*8,bx+13,g-20,bx+28,g-20],fd('#fbfbf6'));}
   R(c,x+150,g-70,12,58,fd('#ffffff'));for(let k=0;k<3;k++)R(c,x+150,g-64+k*18,12,6,fd('#e40058'));R(c,x+148,g-76,16,6,fd('#2a2a2a'));C(c,x+156,g-78,4,fd('#f8d878'));},
 // villa Dar Sébastien et son théâtre de plein air
 darseb(c,x,g){const wh=fd('#fbfbf6');R(c,x,g-46,110,46,wh);for(let k=0;k<5;k++){R(c,x+8+k*20,g-36,10,22,fd('#3a6a8a'));C(c,x+13+k*20,g-36,5,fd('#3a6a8a'));}R(c,x,g-48,110,3,fd('#e8e0cc'));
   dome(c,x+55,g-48,12,wh);for(let k=0;k<3;k++){R(c,x+124+k*14,g-60,4,60,fd('#2f5a34'));E(c,x+126+k*14,g-62,5,16,fd('#2f6a34'));}
   for(let r=0;r<4;r++)R(c,x-30+r*6,g-8-r*6,40-r*12,6,fd('#e8dcc0'));},
 // le café des Délices sur les marches, face à la mer
 sbscafe(c,x,g){const wh=fd('#ffffff'),bl=fd('#1d5fb4');for(let r=0;r<5;r++)R(c,x+r*14,g-8-r*10,150-r*28,10,wh);for(let r=0;r<5;r++)for(let k=0;k<3;k++){const tx=x+10+r*14+k*30;if(tx>x+140-r*14)continue;R(c,tx,g-16-r*10,10,2,bl);R(c,tx+4,g-14-r*10,2,6,bl);}
   R(c,x+60,g-90,50,40,wh);R(c,x+70,g-80,10,14,bl);R(c,x+90,g-80,10,14,bl);dome(c,x+85,g-90,10,bl);for(let k=0;k<12;k++)R(c,x+60+hsh(k)*50|0,g-92+hsh(k+5)*14|0,2,2,fd('#e8338a'));}
});
