// ===================== BOSS EN HAUTE DÉFINITION (style Super Nintendo) =====================
// Chaque animal est « peint » en formes simples (ellipses, polygones, traits), puis ombré automatiquement :
// lumière en haut à gauche, ombre en bas à droite, contour sombre. Deux images par animal pour la marche.
// Tous regardent vers la GAUCHE (comme les anciens sprites). BPHD = 2 : deux fois plus de pixels que les anciens.
const BPHD=2;
function bpRgb(h){h=h.replace('#','');return [parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)];}
function bpHex(r,g,b){return '#'+[r,g,b].map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');}
function bpTone(h,k){const [r,g,b]=bpRgb(h);return k>0?bpHex(r+(255-r)*k,g+(255-g)*k*.9,b+(255-b)*k*.75):bpHex(r*(1+k),g*(1+k)*.98,b*(1+k*.85));}
// peintre : parts = liste de formes, dessinées dans l'ordre (la dernière devant)
function paintSprite(w,h,draw){const parts=[];const api={
  E:(cx,cy,rx,ry,c,o)=>parts.push({k:'e',cx,cy,rx,ry,c,o:o||{}}),
  R:(x,y,ww,hh,c,o)=>parts.push({k:'r',x,y,ww,hh,c,o:o||{}}),
  P:(pts,c,o)=>parts.push({k:'p',pts,c,o:o||{}}),
  L:(x1,y1,x2,y2,th,c,o)=>parts.push({k:'l',x1,y1,x2,y2,th,c,o:o||{}}),
  D:(x,y,c,ww,hh)=>parts.push({k:'d',x,y,ww:ww||1,hh:hh||1,c})};
  draw(api);
  const own=new Int16Array(w*h).fill(-1),cols=[];const tmp=document.createElement('canvas');tmp.width=w;tmp.height=h;const t=tmp.getContext('2d');
  parts.forEach((p,i)=>{t.clearRect(0,0,w,h);t.fillStyle='#fff';t.strokeStyle='#fff';t.beginPath();
    if(p.k==='e'){t.ellipse(p.cx,p.cy,Math.max(.5,p.rx),Math.max(.5,p.ry),p.o.rot||0,0,Math.PI*2);t.fill();}
    else if(p.k==='r'||p.k==='d'){t.fillRect(Math.round(p.x),Math.round(p.y),p.ww,p.hh);}
    else if(p.k==='p'){p.pts.forEach(([x,y],j)=>j?t.lineTo(x,y):t.moveTo(x,y));t.closePath();t.fill();}
    else if(p.k==='l'){t.lineWidth=p.th;t.lineCap='round';t.moveTo(p.x1,p.y1);t.lineTo(p.x2,p.y2);t.stroke();}
    const d=t.getImageData(0,0,w,h).data;for(let q=0;q<w*h;q++)if(d[q*4+3]>110)own[q]=i;cols.push(p);});
  const out=document.createElement('canvas');out.width=w;out.height=h;const c=out.getContext('2d'),img=c.createImageData(w,h),o=img.data;
  const bb=parts.map(()=>({y0:1e9,y1:-1}));for(let q=0;q<w*h;q++)if(own[q]>=0){const y=(q/w)|0,b=bb[own[q]];b.y0=Math.min(b.y0,y);b.y1=Math.max(b.y1,y);}
  const at=(x,y)=>x<0||y<0||x>=w||y>=h?-1:own[y*w+x];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=own[y*w+x];if(i<0)continue;const p=parts[i];let col=p.c;
    if(p.k!=='d'&&!p.o.flat){const up=at(x,y-1)!==i,lf=at(x-1,y)!==i,dn=at(x,y+1)!==i,rt=at(x+1,y)!==i,b=bb[i],rel=(y-b.y0)/Math.max(1,b.y1-b.y0);
      if(up&&at(x,y-1)<0||lf&&at(x-1,y)<0&&rel<.6)col=bpTone(p.c,.28);
      else if(dn&&at(x,y+1)<0||rt&&at(x+1,y)<0)col=bpTone(p.c,-.32);
      else if(up&&at(x,y-1)>i)col=bpTone(p.c,-.18);
      else if(rel>.72)col=bpTone(p.c,-.18);else if(rel<.22)col=bpTone(p.c,.12);
      if(p.o.fur&&((x*7+y*3)%9===0)&&rel>.15)col=bpTone(col,-.14);}
    const [r,g,bl]=bpRgb(col),k=(y*w+x)*4;o[k]=r;o[k+1]=g;o[k+2]=bl;o[k+3]=255;}
  // contour sombre autour de la silhouette
  const ol=new Uint8Array(w*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(own[y*w+x]>=0)continue;if(at(x-1,y)>=0||at(x+1,y)>=0||at(x,y-1)>=0||at(x,y+1)>=0)ol[y*w+x]=1;}
  const OC=[22,14,18];for(let q=0;q<w*h;q++)if(ol[q]){const k=q*4;o[k]=OC[0];o[k+1]=OC[1];o[k+2]=OC[2];o[k+3]=255;}
  c.putImageData(img,0,0);out.hd=BPHD;return out;}

// ---------- les animaux (2 images : f = 0 ou 1 pour la marche) ----------
const BOSSPX={
 // GORILLE : dos argenté, crête sur le crâne, bras énormes, marche sur les phalanges
 gorilla:(f)=>paintSprite(46,42,({E,R,P,L,D})=>{const F='#24242a',A='#34343c',S='#54443f',a=f?2:-2;
   E(33-a,35,6,6,F,{fur:1});E(34-a,40,6,2,'#141012');                                                // jambe arrière
   L(21,22,19+a,36,7,'#1c1c22');E(19+a,39,4,2,'#141012');                                           // bras arrière
   E(28,22,15,12,F,{fur:1});E(33,18,8,5,'#8c8c96',{fur:1});                                         // corps + dos argenté (selle)
   E(19,24,5,6,'#3e3432');                                                                           // poitrine
   E(13,14,9,9,F,{fur:1});E(15,6,5,4,F,{fur:1});                                                    // tête + crête sagittale
   E(10,16,6,6,S);R(4,11,12,2,'#0c0808',{flat:1});                                                   // visage + arcade sourcilière
   D(6,13,'#f4e8dc',3,1);D(11,13,'#f4e8dc',3,1);D(7,13,'#3a1a08');D(12,13,'#3a1a08');                // yeux
   E(8,19,5,3,'#6a5650');D(5,18,'#140c0c',2,1);D(9,18,'#140c0c',2,1);R(5,21,7,1,'#1c1010',{flat:1});// museau, narines, bouche
   L(17,17,12-a,35,8,A,{fur:1});E(12-a,39,5,2,'#141012');D(9-a,39,'#5a4844',4,1);                    // bras avant
 }),
 // LION : grande crinière, queue à houppe
 lion:(f)=>paintSprite(50,34,({E,R,P,L,D})=>{const B='#d8a040',M='#8a4818',a=f?2:-2;
   L(44,18,49,10,2,B);E(48,9,2,3,M);                                                               // queue
   L(36,24,38-a,32,5,'#b88830');L(16,24,14+a,32,5,'#b88830');                                      // pattes arrière-plan
   E(29,19,17,8,B);E(30,24,13,3,'#f0d898',{flat:1});                                               // corps + ventre
   L(40,24,42+a,32,5,B);L(20,24,18-a,32,5,B);E(42+a,33,3,1,'#6a4018');E(18-a,33,3,1,'#6a4018');    // pattes
   E(13,14,11,12,M,{fur:1});E(14,13,9,10,'#a85820',{fur:1});                                        // crinière
   E(10,15,6,7,B);E(7,19,4,3,'#f0d898');D(5,17,'#2a1208',3,2);D(6,13,'#f8f0d0',2,1);D(7,13,'#1a1008');// visage, truffe, œil
   R(6,21,5,1,'#5a2a10',{flat:1});E(13,9,2,2,'#c87830');                                            // bouche, oreille
 }),
 // HIPPOPOTAME : tonneau gris violacé, joues roses, petites oreilles
 hippo:(f)=>paintSprite(54,32,({E,R,P,L,D})=>{const B='#7a6a84',a=f?2:-2;
   R(34+a,22,6,9,'#665870');R(14-a,22,6,9,'#665870');                                               // pattes arrière-plan
   E(31,16,21,11,B);E(32,23,16,4,'#b08ea0');                                                        // corps + ventre
   R(40-a,22,7,9,B);R(18+a,22,7,9,B);E(43-a,31,4,1,'#3a2c40');E(21+a,31,4,1,'#3a2c40');             // pattes
   E(11,15,11,9,B);E(6,19,8,6,'#9a84a0');E(4,21,4,3,'#e8a0b0');                                     // tête, museau, rose
   D(3,16,'#2a1a2a',2,1);D(7,16,'#2a1a2a',2,1);D(11,10,'#f8f0f0',2,1);D(12,10,'#140c14');             // narines, œil
   E(15,6,2,2,B);R(2,24,8,1,'#3a1a2a',{flat:1});D(3,25,'#f8f8f0');D(8,25,'#f8f8f0');                 // oreille, bouche, dents
   L(52,14,54,18,2,B);
 }),
 // CROCODILE : long, écailles, dents
 croc:(f)=>paintSprite(58,20,({E,R,P,L,D})=>{const B='#3c7a34',a=f?1:-1;
   P([[30,8],[57,11],[57,13],[30,16]],B);                                                          // queue
   E(26,11,14,5,B);for(let x=16;x<48;x+=4)R(x,5+(x>34?2:0),2,2,'#2a5a24');                           // corps + écailles
   L(32,14,34+a*2,19,3,'#2e6228');L(18,14,16-a*2,19,3,'#2e6228');
   P([[1,9],[14,7],[14,15],[1,13]],B);R(2,13,12,2,'#e8e0a8',{flat:1});                               // mâchoire + ventre clair
   for(let x=2;x<13;x+=3)D(x,12,'#f8f8f0',1,2);D(10,7,'#f8e848',2,2);D(11,7,'#1a1008');                // dents, œil
 }),
 // BUFFLE : corps noir, cornes en casque
 buffalo:(f)=>paintSprite(52,32,({E,R,P,L,D})=>{const B='#2c2a2e',a=f?2:-2;
   R(36+a,20,5,11,'#201e22');R(16-a,20,5,11,'#201e22');
   E(30,15,19,10,B,{fur:1});R(40-a,20,6,11,B);R(20+a,20,6,11,B);
   E(11,15,8,8,B,{fur:1});E(7,19,4,4,'#4a4448');D(5,18,'#101010',2,1);D(9,13,'#f0e8e0',2,1);D(10,13,'#200');
   L(4,8,20,8,4,'#8a8270');L(4,8,1,15,3,'#a89c88');L(20,8,24,15,3,'#a89c88');                          // cornes en casque
 }),
 // ÉLÉPHANT de guerre (Hannibal) : grande oreille, défenses, tapis rouge
 elephant:(f)=>paintSprite(58,38,({E,R,P,L,D})=>{const B='#8a8c94',a=f?2:-2;
   R(40+a,24,7,13,'#73757e');R(18-a,24,7,13,'#73757e');
   E(34,17,20,13,B);P([[24,6],[46,6],[48,18],[22,18]],'#b82828');R(24,16,24,2,'#f8c838',{flat:1});    // corps + tapis
   R(44-a,24,8,13,B);R(22+a,24,8,13,B);
   E(13,15,10,10,B);E(19,15,7,9,'#7c7e88');L(6,18,3,34,5,B);E(3,35,2,2,'#6a6c74');                  // tête, oreille, trompe
   L(8,23,2,28,2,'#f8f4e0');D(10,12,'#f8f0f0',2,1);D(11,12,'#1a1418');
 }),
 // DROMADAIRE : bosse, long cou, selle colorée
 camel:(f)=>paintSprite(50,38,({E,R,P,L,D})=>{const B='#c8955a',a=f?2:-2;
   L(36,22,38-a,37,3,'#a87a48');L(22,22,20+a,37,3,'#a87a48');
   E(30,17,14,8,B);E(31,9,7,6,B);P([[22,12],[38,12],[36,18],[24,18]],'#b82838');R(23,14,14,2,'#f8c838',{flat:1});
   L(40,22,42+a,37,3,B);L(26,22,24-a,37,3,B);
   L(17,15,9,5,5,B);E(6,5,5,3,B);D(4,4,'#1a1008');D(1,6,'#5a3010',2,1);L(48,15,49,22,1,B);
 }),
 // AUTRUCHE : plumes noires et blanches, long cou rose
 ostrich:(f)=>paintSprite(38,42,({E,R,P,L,D})=>{const a=f?3:-3;
   L(20,26,17+a,41,2,'#e8a0a8');L(24,26,27-a,41,2,'#e8a0a8');
   E(22,20,12,8,'#2a2228',{fur:1});E(31,18,5,5,'#f8f8f0');E(28,23,4,3,'#f0ecec');
   L(13,18,9,4,3,'#e8b0b8');E(8,4,4,3,'#e8b0b8');D(6,3,'#1a1008');P([[2,4],[5,3],[5,6]],'#d89040');
 }),
 // SPHINX : corps de lion couché, némès rayé bleu et or
 sphinx:(f)=>paintSprite(58,34,({E,R,P,L,D})=>{const B='#d8b070';
   E(34,24,20,8,B);R(14,27,40,6,'#c8a060');R(4,28,16,5,B);                                          // corps couché + pattes avant
   R(8,6,14,18,B);P([[4,10],[8,6],[22,6],[26,10],[26,24],[22,24],[22,12],[8,12],[8,24],[4,24]],'#2c58b8');
   for(let y=8;y<24;y+=3){R(4,y,4,1,'#f8c838',{flat:1});R(22,y,4,1,'#f8c838',{flat:1});}R(8,6,14,2,'#f8c838',{flat:1});
   D(11,14,'#1a1008',2,1);D(17,14,'#1a1008',2,1);R(13,20,4,1,'#8a5a30',{flat:1});R(13,24,4,4,'#2c58b8');   // visage, barbe
 }),
 // VAUTOUR : grandes ailes, cou pelé
 vulture:(f)=>paintSprite(40,22,({E,R,P,L,D})=>{const w=f?-6:0;
   P([[18,10],[2,4+w],[0,8+w],[16,14]],'#4a3424');P([[22,10],[38,4+w],[40,8+w],[24,14]],'#4a3424');
   E(20,12,8,5,'#3a2a1c',{fur:1});E(20,15,6,2,'#d8c8b0');L(13,10,8,8,2,'#d88888');E(6,8,3,2,'#d88888');D(5,7,'#100808');P([[2,8],[4,7],[4,10]],'#d8c878');
 }),
 // SCORPION
 scorpion:(f)=>paintSprite(34,22,({E,R,P,L,D})=>{const B='#b07830',a=f?1:-1;
   E(18,15,9,4,B);for(let i=0;i<4;i++){L(12+i*4,17,10+i*4+a,21,1,'#8a5a20');}
   L(26,14,30,8,3,B);L(30,8,28,3,3,B);L(28,3,24,4,2,'#6a2818');E(5,13,4,3,B);L(9,14,4,13,2,B);E(6,17,4,2,B);D(10,13,'#1a0a08');
 }),
 // CRABE
 crab:(f)=>paintSprite(34,22,({E,R,P,L,D})=>{const B='#e04828',a=f?1:-1;
   for(let i=0;i<3;i++){L(10+i*4,15,6+i*3,21+a,2,'#b83418');L(24-i*4,15,28-i*3,21-a,2,'#b83418');}
   E(17,13,11,6,B);E(5,6,4,4,B);E(29,6,4,4,B);L(9,10,5,7,2,B);L(25,10,29,7,2,B);
   L(13,8,13,4,1,'#b83418');L(21,8,21,4,1,'#b83418');D(12,3,'#f8f8f0',2,2);D(20,3,'#f8f8f0',2,2);D(13,4,'#100');D(21,4,'#100');
 }),
};
const BPXC=new Map();
function bossPx(key,fr){const k=key+fr;if(BPXC.has(k))return BPXC.get(k);const fn=BOSSPX[key];if(!fn)return null;const c=fn(fr);BPXC.set(k,c);return c;}
