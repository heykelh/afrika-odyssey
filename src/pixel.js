// ===================== SPRITES PIXEL (personnage, icônes, drapeaux) =====================
// Le personnage est dessiné pixel par pixel dans une grille 20x32, puis contouré en noir et passé en palette NES.
function nesify(cv,outline){
  const w=cv.width,h=cv.height,x=cv.getContext('2d',{willReadFrequently:true}),im=x.getImageData(0,0,w,h),d=im.data;
  for(let i=0;i<d.length;i+=4){if(d[i+3]<110){d[i+3]=0;continue;}d[i+3]=255;const v=LUT[((d[i]>>3)<<10)|((d[i+1]>>3)<<5)|(d[i+2]>>3)];d[i]=v&255;d[i+1]=v>>8&255;d[i+2]=v>>16&255;}
  if(!outline){x.putImageData(im,0,0);return cv;}
  const o=document.createElement('canvas');o.width=w+2;o.height=h+2;const ox=o.getContext('2d'),oi=ox.createImageData(w+2,h+2),od=oi.data;
  const A=(X,Y)=>X>=0&&Y>=0&&X<w&&Y<h&&d[(Y*w+X)*4+3]>0;
  for(let Y=0;Y<h+2;Y++)for(let X=0;X<w+2;X++){const sx=X-1,sy=Y-1,j=(Y*(w+2)+X)*4;if(A(sx,sy)){const i=(sy*w+sx)*4;od[j]=d[i];od[j+1]=d[i+1];od[j+2]=d[i+2];od[j+3]=255;}else if(A(sx-1,sy)||A(sx+1,sy)||A(sx,sy-1)||A(sx,sy+1)){od[j+3]=255;}}
  ox.putImageData(oi,0,0);return o;
}
function patCol(pat,cols,x,y,w,h,y0){const [a,b,c]=cols;const ry=y-y0;
  switch(pat){case 'stripes':return ry%3===1?b:a;case 'kente':return [a,b,c][((x>>1)+(y>>1))%3];case 'check':return (x%3===0||y%3===0)?b:a;
    case 'dots':return (x+ry*2)%4===0?b:a;case 'wax':return (x+ry*2)%4===0?b:((x*3+ry)%7===0?c:a);
    case 'zigzag':{const z=ry%4<2?ry%4:4-ry%4;return ry%6===5?c:((x+z)%4===0?b:a);}
    case 'border':return ry>=h-2?(ry===h-1?c:b):a;default:return a;}}
const hilite=h=>{const n=parseInt(h.slice(1),16),l=(n>>16)+(n>>8&255)+(n&255);return l<180?'#5C3418':shade(h,.3);};
const SPR=new Map();
// Héros 22x32 : grosse tête façon plateforme 8-bit, yeux blancs, gros nez, sourire, vêtements ombrés.
function heroSprite(look,o,frame){
  const key=JSON.stringify(look)+'|'+(o.t+o.c.join()+o.hat+(o.hc||'')+o.pat+o.acc)+'|'+frame;
  if(SPR.has(key))return SPR.get(key);
  const cv=document.createElement('canvas');cv.width=22;cv.height=32;const c=cv.getContext('2d',{willReadFrequently:true});
  const p=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h);};
  const skin=SKINS[look.skin]||SKINS[3],sk2=shade(skin,-.28),sk3=shade(skin,.18),hc=HAIRCOL[look.hairCol]||HAIRCOL[0],hair=(HAIRS[look.hair]||HAIRS[0])[0];
  const T=o.t,col=o.c,hcol=o.hc||col[2],tee=TEES[look.tee]||'#ff6b35';
  const ACC=(ACCS[look.acc|0]||ACCS[0])[0],fem=look.sex===1,topK=(TOPS[look.top|0]||TOPS[0])[0],headAcc=o.hat==='none'||!o.hat;
  const covers=(headAcc&&ACC==='foulard')||['fez','chechia','turban','tag','moko','gele','straw','bowler','crown','kofia','fila','kufi','horn','mane','visor'].includes(o.hat);
  const pants=T==='hero'?col[0]:T==='base'?(topK==='robe'?skin:PANTS[look.pants|0]||'#2058c0'):T==='suit'?col[1]:(T==='tunic'||T==='cape')?shade(col[1]==='#ffffff'?'#c8c8c8':col[1],-.3):skin;
  const shoe=T==='hero'?col[1]:T==='suit'?'#7a1f1f':T==='base'?(SHOES[look.shoes|0]||'#e40058'):'#6b3d22';
  const longG=T==='robe'||T==='dress';
  const F={stand:[[8,8,0],[12,12,0]],r0:[[9,6,0],[12,15,0]],r1:[[9,9,2],[11,11,0]],r2:[[10,13,0],[11,8,0]],r3:[[11,11,0],[9,9,2]],jump:[[8,6,1],[12,15,3]]}[frame]||[[8,8,0],[12,12,0]];
  const leg=(l,cc,sh)=>{const [xt,xb,lift]=l;if(!longG){p(xt,25,3,2,cc);p(xb,27-lift,3,3,cc);p(xb,27-lift,1,3,shade(cc,-.2));}p(xb,30-lift,4,2,sh);p(xb+3,31-lift,1,1,sh);p(xb+1,30-lift,2,1,shade(sh,.35));};
  const ARM={stand:0,r0:2,r1:0,r2:-2,r3:0,jump:0}[frame]||0;
  const sleeve=T==='base'?(topK==='debardeur'||topK==='crop'&&false?skin:tee):(T==='wrap'||T==='dress')?skin:col[0];
  // --- cheveux arrière
  if(!covers){
    if(hair==='afro'){p(4,2,13,9,hc);p(5,1,11,1,hc);p(3,4,1,6,hc);p(17,4,1,5,hc);p(6,1,3,1,hilite(hc));}
    if(hair==='tresses')for(let i=0;i<3;i++)p(5+i,9,1,12-i*2,i%2?shade(hc,.25):hc);
    if(hair==='locks'){p(4,9,4,13,hc);for(let y=10;y<22;y+=3)p(4,y,4,1,shade(hc,.2));}
    if(hair==='chignon'){p(6,1,5,4,hc);p(7,1,2,1,hilite(hc));}
    if(hair==='long'){p(5,6,3,15,hc);p(4,8,1,12,hc);p(5,20,3,1,shade(hc,-.25));p(6,8,1,10,hilite(hc));}
    if(hair==='queue'){p(2,8,3,3,hc);p(2,11,2,7,hc);p(3,18,1,2,hc);p(3,9,1,6,hilite(hc));}
    if(hair==='boxbraids')for(let k=0;k<4;k++){const L=15-(k%2)*2;p(4+k,8,1,L,k%2?shade(hc,.25):hc);p(4+k,8+L,1,1,'#f8b800');}
    if(hair==='carre'){p(5,6,3,10,hc);p(6,15,2,1,shade(hc,-.2));}
    if(hair==='nattes')p(5,8,2,5,hc);
    if(hair==='vanilles'){p(5,6,2,6,hc);for(let y=7;y<12;y+=2)p(5,y,1,1,hilite(hc));}
  }else{if(hair==='tresses'||hair==='locks'){p(4,11,3,10,hc);}if(hair==='afro'){p(4,8,3,6,hc);}}
  // --- cape de héros (derrière le corps, elle flotte selon la course)
  if(o.acc==='cape'){const fl={stand:0,r0:1,r1:2,r2:1,r3:2,jump:3}[frame]||0,cc=col[2];p(5,16,4,2,cc);p(3-fl,18,5,4,cc);p(2-fl,22,5,4,cc);p(1-fl,26,4,3,cc);p(1-fl,28,3,1,shade(cc,-.35));p(4,18,1,9,shade(cc,-.3));p(3-fl,19,1,6,shade(cc,.25));}
  // --- bras arrière
  if(T!=='cape'){const ax=5-(ARM>>1);p(ax,18,2,5,shade(sleeve,-.3));p(ax,23,2,2,sk2);}
  leg(F[0],shade(pants,-.2),shade(shoe,-.15));leg(F[1],pants,shoe);
  // --- vêtement
  const gpx=new Set();
  const G1=(x,y,cc)=>{p(x,y,1,1,cc);gpx.add(x+','+y);};
  const area=(rows)=>{for(const [y,x0,x1,cols,pat,y0,hh] of rows)for(let x=x0;x<=x1;x++)G1(x,y,patCol(pat||o.pat,cols||col,x,y,x1-x0+1,hh,y0));};
  const trap=(y0,n,k0,step,cols,pat)=>{const r=[];for(let i=0;i<n;i++){const k=k0+Math.floor(i/step);r.push([y0+i,7-k,15+k,cols,pat,y0,n]);}area(r);};
  if(T==='base'){
    const yEnd=topK==='crop'?21:24;for(let y=17;y<=yEnd;y++)for(let x=7;x<=15;x++)G1(x,y,tee);
    if(topK==='crop')for(let y=22;y<=24;y++)p(7,y,9,1,skin);
    if(topK==='tee'){const gd='#F8B800';[[10,17],[11,17],[12,17],[11,18],[10,18],[12,18],[11,19]].forEach(([x,y])=>p(x,y,1,1,gd));for(let x=7;x<=15;x+=2)p(x,24,1,1,gd);}
    else if(topK==='maillot'){const w='#fcfcfc';p(9,17,5,1,w);p(7,18,1,6,w);p(15,18,1,6,w);p(10,19,1,4,w);p(12,19,3,1,w);p(12,22,3,1,w);p(12,19,1,4,w);p(14,19,1,4,w);}
    else if(topK==='debardeur'){p(7,17,2,2,skin);p(14,17,2,2,skin);p(9,17,5,1,skin);}
    else if(topK==='sweat'){p(5,15,3,3,shade(tee,-.25));p(9,21,6,3,shade(tee,-.22));p(10,18,1,3,'#fcfcfc');p(12,18,1,3,'#fcfcfc');}
    else if(topK==='robe'){p(9,17,5,1,skin);for(let y=22;y<=28;y++){const k=Math.floor((y-22)/2);for(let x=7-k;x<=15+k;x++)G1(x,y,tee);}p(6,27,11,1,'#fcfcfc');p(5,28,13,1,shade(tee,-.25));}
    else if(topK==='crop'){p(9,17,5,1,'#fcfcfc');}
  }
  else if(T==='robe')trap(17,13,0,4);
  else if(T==='tunic')trap(17,10,0,6);
  else if(T==='wrap'){trap(17,5,0,9);trap(22,5,1,9);for(let k=0;k<8;k++)p(8+k,17+k,2,1,col[1]);p(14,17,2,2,skin);}
  else if(T==='dress'){trap(17,4,0,9);p(7,21,9,1,col[1]);trap(22,9,1,3);p(6,17,2,2,col[0]);p(15,17,2,2,col[0]);}
  else if(T==='cape'){p(8,24,6,2,pants);trap(17,10,2,5);p(5,26,13,1,shade(col[0],.3));}
  else if(T==='hero'){for(let y=17;y<=25;y++)for(let x=7;x<=15;x++)G1(x,y,col[0]);const gd=col[1];p(10,18,3,3,gd);p(11,19,1,1,'#fc5a30');p(9,19,1,1,gd);p(13,19,1,1,gd);p(11,17,1,1,gd);p(11,21,1,1,gd);p(7,24,9,1,gd);p(11,24,1,1,'#3cbcfc');p(7,17,2,1,'#e40058');p(14,17,2,1,'#00a800');p(8,21,1,3,'#3cbcfc');p(14,21,1,2,'#3cbcfc');}
  else if(T==='suit'){for(let y=17;y<=25;y++)for(let x=7;x<=15;x++)G1(x,y,col[0]);p(10,17,3,1,'#fcfcfc');p(11,18,1,2,'#fcfcfc');p(11,19,1,5,col[2]);p(9,18,1,3,shade(col[0],-.3));p(13,18,1,3,shade(col[0],-.3));p(14,20,1,1,'#fcfcfc');}
  // ombrage : côté dos plus sombre, côté face éclairé
  const rows={};for(const s of gpx){const [x,y]=s.split(',').map(Number);(rows[y]=rows[y]||[]).push(x);}
  for(const y in rows){const xs=rows[y],mn=Math.min(...xs),mx=Math.max(...xs);const d=c.getImageData(mn,+y,1,1).data;p(mn,+y,1,1,shade('#'+[d[0],d[1],d[2]].map(v=>v.toString(16).padStart(2,'0')).join(''),-.3));const e=c.getImageData(mx,+y,1,1).data;p(mx,+y,1,1,shade('#'+[e[0],e[1],e[2]].map(v=>v.toString(16).padStart(2,'0')).join(''),.2));}
  // accessoires corps
  if(o.acc==='beads'){const bc=['#e40058','#fcfcfc','#f8b800','#0078f8'];for(let i=0;i<9;i++)p(7+i,17,1,1,bc[i%4]);for(let i=0;i<7;i++)p(8+i,18,1,1,bc[(i+2)%4]);}
  if(o.acc==='netela'){p(6,17,11,3,'#fcfcfc');p(6,20,11,1,col[1]);p(6,17,1,4,'#d8d8d8');}
  if(o.acc==='sash')p(7,23,9,1,col[1]);
  if(o.acc==='drum'){p(1,19,5,7,'#8c5028');p(1,19,5,1,'#f0d0b0');p(1,22,5,1,'#e40058');p(1,25,5,1,'#3c2010');}
  // --- tête (10x10 arrondie) + nez qui dépasse
  p(10,16,3,1,sk2);
  p(8,6,6,1,skin);p(7,7,8,1,skin);p(6,8,10,6,skin);p(7,14,8,1,skin);p(8,15,6,1,skin);
  p(6,9,1,4,sk2);p(7,14,1,1,sk2);p(13,7,2,1,sk3);p(14,8,1,2,sk3);
  p(16,11,1,2,skin);p(16,13,1,1,sk2);p(15,12,1,1,sk3);
  p(8,10,1,3,sk2);p(9,11,1,1,sk2);
  // --- cheveux avant
  if(!covers){
    if(['court','tresses','locks','chignon','afro','long','queue','boxbraids','carre'].includes(hair)){p(7,5,8,2,hc);p(6,6,2,3,hc);p(6,7,1,4,hc);p(9,5,3,1,hilite(hc));}
    if(hair==='long'||hair==='carre'){p(12,5,4,2,hc);p(15,6,1,2,hc);}
    if(hair==='queue')p(4,7,2,2,'#e40058');
    if(hair==='degrade'){p(8,5,7,2,hc);p(6,6,2,1,hc);p(6,7,2,3,mix(hc,skin,.5));p(10,5,3,1,hilite(hc));}
    if(hair==='waves'){p(7,5,8,2,hc);p(6,6,2,3,hc);for(let x=7;x<15;x+=2){p(x,5,1,1,hilite(hc));p(x+1,6,1,1,hilite(hc));}}
    if(hair==='vanilles'){p(7,4,8,3,hc);p(6,5,2,3,hc);for(let x=7;x<15;x+=2)p(x,3,1,1,hc);p(8,4,1,1,hilite(hc));p(12,4,1,1,hilite(hc));}
    if(hair==='nattes'){p(7,4,8,3,hc);p(6,5,2,3,hc);for(let x=8;x<15;x+=2)p(x,4,1,3,shade(hc,.4));}
    if(hair==='bantu'){p(7,5,8,2,hc);p(6,6,2,3,hc);p(7,2,3,3,hc);p(11,1,3,3,hc);p(14,3,2,2,hc);p(7,2,1,1,hilite(hc));p(11,1,1,1,hilite(hc));}
    if(hair==='puffs'){p(7,5,8,2,hc);p(6,6,2,3,hc);p(3,0,6,6,hc);p(13,0,5,5,hc);p(4,0,2,1,hilite(hc));p(14,0,2,1,hilite(hc));p(7,4,2,1,'#e40058');}
    if(hair==='crete'){p(9,0,4,6,hc);p(10,0,2,1,hilite(hc));p(7,6,8,1,hc);}
    if(hair==='chauve'){p(9,7,2,1,'#fcfcfc');}
  }
  // --- visage
  const e=(EYES[look.eyes]||EYES[0])[0],brow=hair==='chauve'?'#3c2010':hc;
  if(o.hat!=='tag'){
    p(11,8,2,1,brow);p(14,8,2,1,brow);
    if(e==='joie'){p(11,10,2,1,'#000');p(14,10,2,1,'#000');p(11,9,1,1,'#000');p(14,9,1,1,'#000');}
    else if(e==='soleil'){p(10,9,7,2,'#000');p(8,9,2,1,'#000');p(11,9,1,1,'#3cbcfc');p(15,9,1,1,'#3cbcfc');}
    else{p(11,9,2,3,'#fcfcfc');p(14,9,2,3,'#fcfcfc');p(12,10,1,2,'#000');p(15,10,1,2,'#000');if(e==='lunettes'){p(10,8,7,1,'#000');p(10,9,1,3,'#000');p(13,9,1,3,'#000');p(8,9,2,1,'#000');}}
    const bd=fem?0:(look.beard|0);
    if(bd===1){p(8,13,3,3,hc);p(11,15,5,1,hc);p(15,13,1,2,hc);}
    else if(bd===4){const st=mix(hc,skin,.45);p(8,12,2,4,st);p(10,15,6,1,st);p(15,13,1,2,st);}
    else if(bd===3){p(12,15,3,2,hc);}
    const lip=fem?'#d0306a':'#a80020';p(12,14,3,1,lip);p(11,13,1,1,lip);p(15,13,1,1,lip);p(13,14,1,1,fem?'#f8a4c0':'#fcfcfc');
    if(bd===2)p(11,12,5,1,hc);
    if(fem&&e!=='soleil'){p(16,9,1,1,'#000');p(16,8,1,1,'#000');}
    p(10,12,1,1,'#f8a4c0');
  }
  // --- accessoires choisis
  if(ACC==='boucles')p(8,13,1,1,'#f8b800');
  if(ACC==='creoles'){p(7,13,1,2,'#f8b800');p(8,15,1,1,'#f8b800');p(9,14,1,1,'#f8b800');}
  if(ACC==='collier'){const bc=['#fcfcfc','#e40058','#f8b800','#0078f8'];for(let i=0;i<7;i++)p(8+i,17+(i>1&&i<5?1:0),1,1,bc[i%4]);}
  if(headAcc){
    if(ACC==='casquette'){p(7,3,9,4,tee);p(15,6,5,1,shade(tee,-.3));p(9,3,3,1,hilite(tee));p(11,2,1,1,shade(tee,-.3));}
    if(ACC==='bandeau'){p(6,6,10,1,'#e40058');p(4,7,2,1,'#e40058');p(4,8,1,2,'#e40058');}
    if(ACC==='foulard'){p(9,0,8,1,tee);p(7,1,11,1,tee);p(6,2,12,6,tee);p(7,3,10,1,shade(tee,-.35));p(8,5,8,1,'#f8b800');p(4,3,3,3,tee);p(7,2,2,1,hilite(tee));}
  }
  // --- chapeaux
  const H=o.hat;
  if(H==='fez'){p(8,1,6,6,'#c81830');p(9,0,4,1,'#c81830');p(9,1,1,5,'#e83850');p(8,1,1,1,'#000');p(7,2,1,4,'#000');}
  else if(H==='chechia'){p(9,3,4,1,'#c81830');p(8,4,6,1,'#c81830');p(7,5,8,3,'#c81830');p(8,5,2,1,'#e83850');}
  else if(H==='kufi'||H==='kofia'){const kc=H==='kofia'?'#fcfcfc':hcol;p(7,3,8,5,kc);p(8,2,6,1,kc);for(let i=0;i<4;i++)p(7+i*2,5,1,1,H==='kofia'?'#f8b800':shade(kc,-.4));p(7,7,8,1,shade(kc,-.25));}
  else if(H==='fila'){p(7,4,8,4,hcol);p(5,3,7,1,hcol);p(5,2,4,1,hcol);p(7,7,8,1,shade(hcol,-.3));}
  else if(H==='turban'){p(6,3,10,5,hcol);p(8,2,6,1,hcol);p(6,5,10,1,shade(hcol,-.2));p(7,3,1,1,shade(hcol,.3));}
  else if(H==='tag'){p(5,3,12,14,hcol);p(7,2,8,1,hcol);p(10,9,6,3,skin);p(11,9,2,3,'#fcfcfc');p(14,9,2,3,'#fcfcfc');p(12,10,1,2,'#000');p(15,10,1,2,'#000');p(5,13,12,1,shade(hcol,.25));p(16,12,1,2,hcol);}
  else if(H==='moko'){for(let k=0;k<7;k++)p(10-k,1+k,2+k*2,1,k%2?'#c89040':'#e0b060');p(10,0,2,1,'#a07030');p(2,8,18,1,'#a07030');p(3,7,1,1,'#a07030');p(18,7,1,1,'#a07030');}
  else if(H==='gele'){p(9,0,8,1,hcol);p(7,1,11,1,hcol);p(6,2,12,6,hcol);p(7,3,10,1,shade(hcol,-.35));p(8,5,8,1,shade(hcol,-.35));p(7,2,2,1,shade(hcol,.3));}
  else if(H==='straw'){p(3,7,16,1,'#e0b060');p(7,3,8,4,'#e0b060');p(7,6,8,1,col[1]);p(8,3,2,1,'#f8d878');}
  else if(H==='bowler'){p(4,7,14,1,'#181818');p(7,3,8,4,'#181818');p(7,6,8,1,col[2]);p(8,3,2,1,'#585858');}
  else if(H==='crown'){p(7,4,8,4,'#f8b800');p(7,2,1,2,'#f8b800');p(10,2,2,2,'#f8b800');p(14,2,1,2,'#f8b800');p(10,5,2,1,'#e40058');p(8,5,1,1,'#3cbcfc');p(13,5,1,1,'#3cbcfc');}
  else if(H==='feather'){p(7,7,8,1,hcol);p(8,1,1,6,'#e40058');p(10,0,2,7,'#fca044');p(13,1,1,6,'#00a8a8');}
  else if(H==='beads'){const bc=['#e40058','#fcfcfc','#f8b800','#0078f8'];for(let i=0;i<9;i++)p(7+i,7,1,1,bc[i%4]);p(8,13,1,1,'#f8b800');}
  else if(H==='horn'){p(6,3,10,5,hcol);p(2,1,5,2,hcol);p(15,1,5,2,hcol);p(1,0,2,1,hcol);p(19,0,2,1,hcol);p(6,6,10,1,shade(hcol,.3));}
  else if(H==='visor'){const gd=col[1];p(6,3,10,4,gd);p(7,2,8,1,gd);p(8,0,1,2,gd);p(11,0,1,2,gd);p(14,0,1,2,gd);p(10,1,3,1,'#fc5a30');p(6,7,2,5,gd);p(9,9,8,2,'#3cbcfc');p(10,9,2,1,'#fcfcfc');p(6,4,10,1,shade(gd,.35));p(7,6,9,1,shade(gd,-.3));}
  else if(H==='mane'){const m='#f0e0a8';p(4,2,14,4,m);p(3,6,4,16,m);p(4,22,2,2,m);p(16,6,2,6,m);p(5,6,11,1,'#c81830');for(let y=8;y<22;y+=3)p(3,y,1,1,'#d8c890');}
  // --- bras avant + main
  let hx=15,hy=23;
  if(T==='cape'){p(16,22,2,2,skin);hx=16;hy=22;}
  else if(frame==='jump'){p(15,12,2,5,sleeve);p(15,10,2,2,skin);p(16,10,1,1,sk3);hx=15;hy=10;}
  else{const ax=15+(ARM>>1);p(ax,18,2,5,sleeve);p(ax,18,1,5,shade(sleeve,-.15));p(ax,23,2,2,skin);p(ax+1,23,1,1,sk3);hx=ax;hy=23;}
  if(o.acc==='staff')p(Math.min(20,hx+2),Math.max(2,hy-14),1,24,'#8c5028');
  if(o.acc==='cane'){p(hx+1,hy+1,1,7,'#181818');p(hx,hy+1,2,1,'#f8b800');}
  if(o.acc==='shield'){p(16,14,4,11,'#fcfcfc');p(16,14,2,11,'#181818');p(17,13,2,13,'#fcfcfc');p(17,13,1,13,'#181818');p(18,12,1,15,'#8c5028');}
  const out=nesify(cv,true);if(SPR.size>360){for(const v of SPR.values())if(v!==out){v.width=0;v.height=0;}SPR.clear();}SPR.set(key,out);cv.width=0;cv.height=0;return out;
}
// icônes : un émoji réduit à quelques pixels, palette NES, contour noir
const ICO=new Map();
function pixIcon(e,n){const key=e+n;if(ICO.has(key))return ICO.get(key);
  if(e==='AFK'){const a=afrikaCanvas(),s=document.createElement('canvas');s.width=s.height=n+2;const x=s.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(a,0,0,n+2,n+2);ICO.set(key,s);return s;}
  const big=document.createElement('canvas');big.width=big.height=n*4;const b=big.getContext('2d');b.font=(n*3.5)+'px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';b.textAlign='center';b.textBaseline='middle';b.fillText(e,n*2,n*2.15);
  const s=document.createElement('canvas');s.width=s.height=n;const x=s.getContext('2d');x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(big,0,0,n,n);
  const out=nesify(s,true);ICO.set(key,out);return out;}
const ICOURL=new Map();
function iconHTML(e,n=12,css=26){const k=e+n;if(!ICOURL.has(k))ICOURL.set(k,pixIcon(e,n).toDataURL());return `<img class="pxi" src="${ICOURL.get(k)}" width="${css}" height="${css}" alt="">`;}
// drapeaux des menus en basse résolution
function flagCanvas(code,w=60,h=40){const lw=Math.max(12,Math.round(w/3)),lh=Math.round(lw*2/3);const cv=document.createElement('canvas');cv.width=lw;cv.height=lh;const c=cv.getContext('2d');drawFlag(c,code,0,0,lw,lh);nesify(cv,false);cv.style.width=w+'px';cv.style.height=Math.round(w*2/3)+'px';cv.style.imageRendering='pixelated';cv.style.outline='2px solid #000';return cv;}
