// ===================== BOSS EN HAUTE DÉFINITION (style Super Nintendo) =====================
// Chaque boss est peint en formes simples (ellipses, polygones, traits épais), puis :
//  • ombrage en volume : chaque forme est plus claire au centre et en haut à gauche, plus sombre sur ses bords en bas à droite
//    (4 tons par matière, sans tramage) ;
//  • fine ligne sombre là où une forme passe devant une autre ;
//  • contour sélectif : chaque bord prend une version très foncée de sa propre couleur (comme sur Super Nintendo).
// Tous regardent vers la GAUCHE. BPHD = 3 : trois fois plus de pixels que les anciens sprites.
const BPHD=3;
function bpRgb(h){h=h.replace('#','');return [parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)];}
function bpHex(r,g,b){return '#'+[r,g,b].map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');}
function bpTone(h,k){const [r,g,b]=bpRgb(h);return k>0?bpHex(r+(255-r)*k,g+(255-g)*k*.95,b+(255-b)*k*.85):bpHex(r*(1+k),g*(1+k)*.97,b*(1+k*.8)+(-k)*14);}
function paintSprite(w,h,draw){const parts=[];const api={
  E:(cx,cy,rx,ry,c,o)=>parts.push({k:'e',cx,cy,rx,ry,c,o:o||{}}),
  R:(x,y,ww,hh,c,o)=>parts.push({k:'r',x,y,ww,hh,c,o:o||{}}),
  P:(pts,c,o)=>parts.push({k:'p',pts,c,o:o||{}}),
  L:(x1,y1,x2,y2,th,c,o)=>parts.push({k:'l',x1,y1,x2,y2,th,c,o:o||{}}),
  D:(x,y,c,ww,hh)=>parts.push({k:'d',x,y,ww:ww||1,hh:hh||1,c,o:{flat:1}})};
  draw(api);
  const N=w*h,own=new Int16Array(N).fill(-1);const tmp=document.createElement('canvas');tmp.width=w;tmp.height=h;const t=tmp.getContext('2d');
  const masks=[];
  parts.forEach((p,i)=>{t.clearRect(0,0,w,h);t.fillStyle='#fff';t.strokeStyle='#fff';t.beginPath();
    if(p.k==='e'){t.ellipse(p.cx,p.cy,Math.max(.5,p.rx),Math.max(.5,p.ry),p.o.rot||0,0,Math.PI*2);t.fill();}
    else if(p.k==='r'||p.k==='d'){t.fillRect(Math.round(p.x),Math.round(p.y),p.ww,p.hh);}
    else if(p.k==='p'){p.pts.forEach(([x,y],j)=>j?t.lineTo(x,y):t.moveTo(x,y));t.closePath();t.fill();}
    else if(p.k==='l'){t.lineWidth=p.th;t.lineCap='round';t.lineJoin='round';t.moveTo(p.x1,p.y1);if(p.o.via)t.quadraticCurveTo(p.o.via[0],p.o.via[1],p.x2,p.y2);else t.lineTo(p.x2,p.y2);t.stroke();}
    const d=t.getImageData(0,0,w,h).data,m=new Uint8Array(N);for(let q=0;q<N;q++)if(d[q*4+3]>120){m[q]=1;own[q]=i;}masks.push(m);});
  for(let q=0;q<N;q++){if(own[q]<0)continue;const x=q%w,y=(q/w)|0;let n=0;if(x>0&&own[q-1]>=0)n++;if(x<w-1&&own[q+1]>=0)n++;if(y>0&&own[q-w]>=0)n++;if(y<h-1&&own[q+w]>=0)n++;if(!n&&parts[own[q]].k!=='d')own[q]=-1;}
  // distance au bord de chaque forme (chanfrein 2 passes) → volume
  const dist=parts.map((p,i)=>{if(p.o.flat)return null;const m=masks[i],D=new Float32Array(N);for(let q=0;q<N;q++)D[q]=m[q]?1e4:0;
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){const q=y*w+x;if(!D[q])continue;let v=D[q];if(x>0)v=Math.min(v,D[q-1]+1);if(y>0)v=Math.min(v,D[q-w]+1);if(x>0&&y>0)v=Math.min(v,D[q-w-1]+1.4);if(x<w-1&&y>0)v=Math.min(v,D[q-w+1]+1.4);if(x===0||y===0)v=Math.min(v,1);D[q]=v;}
    for(let y=h-1;y>=0;y--)for(let x=w-1;x>=0;x--){const q=y*w+x;if(!D[q])continue;let v=D[q];if(x<w-1)v=Math.min(v,D[q+1]+1);if(y<h-1)v=Math.min(v,D[q+w]+1);if(x<w-1&&y<h-1)v=Math.min(v,D[q+w+1]+1.4);if(x>0&&y<h-1)v=Math.min(v,D[q+w-1]+1.4);if(x===w-1||y===h-1)v=Math.min(v,1);D[q]=v;}
    let mx=1,x0=w,x1=0,y0=h,y1=0;for(let q=0;q<N;q++)if(m[q]){mx=Math.max(mx,D[q]);const x=q%w,y=(q/w)|0;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);}
    return {D,mx,cx:(x0+x1)/2,cy:(y0+y1)/2,hw:Math.max(1,(x1-x0)/2),hh:Math.max(1,(y1-y0)/2)};});
  const out=document.createElement('canvas');out.width=w;out.height=h;const c=out.getContext('2d'),img=c.createImageData(w,h),o=img.data,colAt=new Array(N);
  const at=(x,y)=>x<0||y<0||x>=w||y>=h?-1:own[y*w+x];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const q=y*w+x,i=own[q];if(i<0)continue;const p=parts[i];let col=p.c;
    const S=dist[i];if(S){const dn=Math.min(1,S.D[q]/Math.min(S.mx,6)),dir=-(.75*(y-S.cy)/S.hh+.45*(x-S.cx)/S.hw)*.5+.5,v=.55*dn+.45*dir;
      col=v>.8?bpTone(p.c,.3):v>.52?p.c:v>.3?bpTone(p.c,-.2):bpTone(p.c,-.38);
      if(p.o.fur&&((x*5+y*7)%11===0)&&v<.8)col=bpTone(col,-.12);
      // ligne sombre quand une forme passe devant (indice plus grand = devant)
      for(const [nx,ny] of [[x+1,y],[x,y+1],[x-1,y],[x,y-1]]){const j=at(nx,ny);if(j>i&&!parts[j].o.flat&&!p.o.noline){col=bpTone(p.c,-.45);break;}}}
    colAt[q]=col;const [r,g,b]=bpRgb(col),k=q*4;o[k]=r;o[k+1]=g;o[k+2]=b;o[k+3]=255;}
  // contour sélectif : la couleur voisine, très assombrie
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const q=y*w+x;if(own[q]>=0)continue;let src=null;
    for(const [nx,ny] of [[x+1,y],[x-1,y],[x,y+1],[x,y-1]]){if(at(nx,ny)>=0){src=colAt[ny*w+nx];break;}}
    if(src){const [r,g,b]=bpRgb(bpTone(src,-.72)),k=q*4;o[k]=r;o[k+1]=g;o[k+2]=b;o[k+3]=255;}}
  c.putImageData(img,0,0);out.hd=BPHD;return out;}
// yeux de personnage de jeu : blanc, iris, reflet, sourcil froncé
function bpEye(D,L,x,y,iris,brow){D(x,y,'#f8f4ec',4,3);D(x+1,y,iris||'#2a1408',2,3);D(x+1,y,'#ffffff');if(brow!==false)L(x-1,y-2,x+5,y-1,2,brow||'#181010',{noline:1});}

// ---------- les animaux (f = 0 ou 1 : deux images pour la marche) ----------
const BOSSPX={
 gorilla:(f)=>paintSprite(69,63,({E,R,P,L,D})=>{const F='#2c2c34',A='#3a3a44',S='#5e4c48',a=f?3:-3;
   E(49,51,9,10,F,{fur:1});E(51,60,10,3,'#201818');                                 // jambe arrière
   L(31,32,28+a,57,11,'#24242c');E(28+a,60,7,3,'#201818');                          // bras arrière
   E(42,33,23,18,F,{fur:1});E(50,25,12,7,'#a4a4b0');E(55,30,7,5,'#8a8a96');         // corps + dos argenté
   E(29,40,9,10,'#4a3a38');                                                          // poitrine
   E(20,22,14,14,F,{fur:1});E(23,9,8,6,F,{fur:1});                                   // tête + crête sagittale
   E(16,26,10,10,S);E(16,19,12,3,'#1c1416');                                         // visage, arcade
   D(9,21,'#120a08',4,2);D(17,21,'#120a08',4,2);D(10,21,'#6a3010',2,2);D(18,21,'#6a3010',2,2);D(10,21,'#e8d8c8');D(18,21,'#e8d8c8');
   E(13,30,7,4,'#6e5a54');D(9,29,'#140c0c',3,2);D(15,29,'#140c0c',3,2);               // museau, narines
   R(7,35,12,3,'#2a1010');D(9,35,'#f4ece0',2,2);D(15,35,'#f4ece0',2,2);              // bouche et crocs
   L(27,25,18-a,55,13,A,{fur:1});E(18-a,59,8,3,'#201818');D(13-a,59,'#6e5a54',8,1); // bras avant, phalanges
 }),
 lion:(f)=>paintSprite(75,51,({E,R,P,L,D})=>{const B='#e0a848',M='#9a4c18',a=f?3:-3;
   L(64,26,73,12,3,B,{via:[73,26]});E(72,10,3,4,M);                                  // queue + houppe
   L(55,36,58-a,49,7,'#c08a38');L(26,36,23+a,49,7,'#c08a38');                       // pattes arrière-plan
   E(44,27,25,12,B);E(45,34,18,4,'#f4dca8');                                          // corps, ventre
   L(60,36,62+a,49,7,B);L(32,36,29-a,49,7,B);E(63+a,50,5,2,'#7a4a20');E(28-a,50,5,2,'#7a4a20');
   E(19,23,17,18,M,{fur:1});E(21,22,14,15,'#b8601c',{fur:1});                        // crinière
   E(15,25,10,11,B);E(10,31,7,6,'#f4e0b0');                                          // visage, museau
   P([[3,26],[8,25],[7,29]],'#3a1a10');bpEye(D,L,10,19,'#7a4008','#5a2a10');
   R(4,35,9,2,'#5a1a10');D(5,35,'#fcfcf0');D(10,35,'#fcfcf0');E(24,10,4,4,B);        // gueule, crocs, oreille
 }),
 hippo:(f)=>paintSprite(81,48,({E,R,P,L,D})=>{const B='#86769a',a=f?3:-3;
   R(52+a,32,9,14,'#6e6082');R(22-a,32,9,14,'#6e6082');
   E(47,24,31,17,B);E(48,34,22,6,'#b898b4');                                          // corps, ventre
   R(60-a,32,10,14,B);R(28+a,32,10,14,B);E(65-a,46,6,2,'#3a2c44');E(33+a,46,6,2,'#3a2c44');
   E(18,24,17,15,B);E(11,31,12,10,'#a08eaa');E(7,33,5,4,'#eaa4b8');                  // tête, museau, joue rose
   E(5,25,2,2,'#2a1a2c');E(11,24,2,2,'#2a1a2c');E(21,11,5,5,B);bpEye(D,L,18,10,'#2a1408','#3a2c44');E(28,8,3,3,B);  // narines, œil haut, oreille
   R(2,38,16,3,'#5a2034');D(4,37,'#fcfcf0',2,4);D(13,37,'#fcfcf0',2,4);               // gueule et défenses
   L(77,20,80,27,3,B);
 }),
 croc:(f)=>paintSprite(87,30,({E,R,P,L,D})=>{const B='#4c8c3c',a=f?2:-2;
   P([[46,12],[86,17],[86,20],[46,24]],B);                                           // queue
   L(52,21,55+a*2,29,5,'#3a7230');L(28,21,25-a*2,29,5,'#3a7230');
   E(38,17,22,8,B);for(let x=22;x<74;x+=5)P([[x,9+(x>52?3:0)],[x+2,6+(x>52?3:0)],[x+4,9+(x>52?3:0)]],'#2c5c24');   // corps + crête d'écailles
   E(38,22,18,3,'#d8d098');L(58,21,61+a*2,29,5,B);L(34,21,31-a*2,29,5,B);
   P([[1,14],[22,10],[22,22],[1,20]],B);R(2,19,19,3,'#e0d8a0');                       // mâchoire, gorge claire
   for(let x=3;x<20;x+=4){D(x,17,'#fcfcf0',2,2);D(x+2,20,'#fcfcf0',1,2);}             // dents
   E(17,9,5,4,B);D(15,8,'#f8e040',4,3);D(17,8,'#100c04',1,3);L(13,6,20,7,2,'#1c3018',{noline:1});
 }),
 buffalo:(f)=>paintSprite(78,48,({E,R,P,L,D})=>{const B='#34303a',a=f?3:-3;
   R(54+a,30,8,16,'#28252e');R(24-a,30,8,16,'#28252e');
   E(46,25,27,15,B,{fur:1});E(38,16,14,9,B,{fur:1});                                  // corps, bosse
   R(60-a,30,9,16,B);R(30+a,30,9,16,B);E(64-a,46,5,2,'#141014');E(34+a,46,5,2,'#141014');
   E(17,26,12,13,B,{fur:1});E(11,33,8,7,'#4e4650');E(6,32,2,2,'#101010');E(12,33,2,2,'#101010');
   bpEye(D,L,12,22,'#a01818','#141014');
   L(5,15,32,15,7,'#b0a68e',{via:[18,8]});L(5,15,1,27,5,'#c8bca4');L(32,15,36,27,5,'#c8bca4');   // cornes en casque
 }),
 elephant:(f)=>paintSprite(87,57,({E,R,P,L,D})=>{const B='#9496a0',a=f?3:-3;
   R(62+a,36,11,19,'#7c7e88');R(30-a,36,11,19,'#7c7e88');
   E(52,26,29,20,B);P([[37,8],[68,8],[72,27],[34,27]],'#c02828');R(35,24,36,3,'#f8c838');R(37,8,31,2,'#f8c838');  // corps, tapis d'Hannibal
   R(66-a,36,12,19,B);R(34+a,36,12,19,B);E(72-a,55,7,2,'#5a5c64');E(40+a,55,7,2,'#5a5c64');
   E(21,24,14,15,B);E(31,25,11,16,'#868893');                                        // tête, oreille
   L(10,30,6,51,9,B,{via:[4,40]});E(8,53,5,3,B);L(14,36,3,45,4,'#f8f4e0',{via:[6,44]});   // trompe, défense
   bpEye(D,L,14,18,'#2a1408','#3a3c44');
 }),
 camel:(f)=>paintSprite(75,57,({E,R,P,L,D})=>{const B='#d0a060',a=f?3:-3;
   L(55,34,58-a,55,5,'#b08448');L(33,34,30+a,55,5,'#b08448');
   E(45,27,21,11,B);E(47,15,11,10,B);P([[33,18],[58,18],[56,28],[35,28]],'#c02838');R(34,22,22,3,'#f8c838');   // corps, bosse, selle
   L(60,34,63+a,55,5,B);L(38,34,35-a,55,5,B);E(63+a,56,4,2,'#6a4a28');E(35-a,56,4,2,'#6a4a28');
   L(27,26,14,12,10,B,{via:[16,26]});E(10,9,9,6,B);E(4,11,4,4,'#e0b878');            // cou, tête, museau
   bpEye(D,L,8,5,'#2a1408','#6a4a28');D(2,13,'#4a2a10',4,1);L(72,22,74,31,2,B);E(13,3,2,3,B);
 }),
 ostrich:(f)=>paintSprite(57,63,({E,R,P,L,D})=>{const a=f?4:-4;
   L(30,40,25+a,61,3,'#e0a0a8');L(36,40,41-a,61,3,'#e0a0a8');E(25+a,62,4,1,'#b07080');E(41-a,62,4,1,'#b07080');
   E(29,40,6,5,'#eab0b8');E(37,40,6,5,'#eab0b8');                                     // cuisses
   E(33,30,18,12,'#2c2430',{fur:1});E(49,27,8,9,'#f8f8f0');E(41,33,9,5,'#f0ecec');      // corps, plumes blanches
   L(20,28,13,8,5,'#ecb4bc',{via:[13,22]});E(12,6,7,5,'#ecb4bc');P([[1,7],[7,5],[7,10]],'#e0a040');   // cou, tête, bec
   bpEye(D,L,9,3,'#2a1408','#6a3a40');
 }),
 sphinx:(f)=>paintSprite(87,51,({E,R,P,L,D})=>{const B='#dcb878';
   P([[30,26],[66,24],[80,34],[82,49],[30,49]],B);E(70,40,11,9,B);L(80,46,86,36,2,B);R(4,41,40,8,B);R(4,47,40,3,'#c09a58');D(4,46,'#9a7a48',1,4);D(9,46,'#9a7a48',1,4);   // corps couché, cuisse, queue, pattes
   R(14,12,22,26,B);P([[8,16],[14,10],[36,10],[42,16],[42,38],[36,38],[36,20],[14,20],[14,38],[8,38]],'#2c58b8');
   for(let y=13;y<38;y+=4){R(8,y,6,2,'#f8c838');R(36,y,6,2,'#f8c838');}R(14,10,22,3,'#f8c838');D(23,6,'#f8c838',4,4);   // némès rayé, uræus
   bpEye(D,L,17,22,'#1a1408','#2a1a10');bpEye(D,L,27,22,'#1a1408','#2a1a10');R(23,26,4,4,'#b08848');R(20,32,10,2,'#8a5a30');R(22,38,6,7,'#2c58b8');   // nez, bouche, barbe
 }),
 vulture:(f)=>paintSprite(60,36,({E,R,P,L,D})=>{const w=f?-9:0;
   P([[27,17],[3,7+w],[0,12+w],[6,14+w],[3,18+w],[10,19+w],[24,23]],'#4c3626');P([[33,17],[57,7+w],[60,12+w],[54,14+w],[57,18+w],[50,19+w],[36,23]],'#4c3626');
   E(30,20,11,7,'#3c2a1c',{fur:1});E(30,24,8,3,'#e0d0b8');                              // corps, collerette
   L(21,17,13,13,4,'#e09090');E(10,12,5,4,'#e09090');P([[2,12],[6,10],[7,15],[4,16]],'#d8c070');bpEye(D,L,9,9,'#2a1408','#5a2a2a');
 }),
 scorpion:(f)=>paintSprite(51,33,({E,R,P,L,D})=>{const B='#c08838',a=f?2:-2;
   for(let i=0;i<4;i++)L(18+i*6,25,15+i*6+a,32,2,'#8a5a20');
   E(27,23,13,6,B);L(39,21,45,10,5,B,{via:[46,19]});L(45,10,41,3,4,B);P([[41,3],[34,5],[38,8]],'#7a2818');   // corps, queue, dard
   E(7,19,6,4,B);L(14,21,6,19,3,B);E(8,26,6,3,B);L(14,23,8,26,3,B);bpEye(D,L,13,18,'#1a0a08',false);
 }),
 crab:(f)=>paintSprite(51,33,({E,R,P,L,D})=>{const B='#e8502c',a=f?2:-2;
   for(let i=0;i<3;i++){L(15+i*6,23,9+i*4,31+a,3,'#b83418');L(36-i*6,23,42-i*4,31-a,3,'#b83418');}
   E(25,19,16,9,B);E(7,9,6,6,B);E(44,9,6,6,B);P([[2,6],[7,9],[2,11]],'#e8502c');P([[49,6],[44,9],[49,11]],'#e8502c');
   L(12,15,7,11,3,B);L(38,15,43,11,3,B);L(19,12,19,5,2,'#b83418');L(31,12,31,5,2,'#b83418');
   bpEye(D,L,17,2,'#1a0a08',false);bpEye(D,L,29,2,'#1a0a08',false);R(21,22,8,2,'#8a1a10');
 }),
 // KANKOURANG : couvert de la tête aux pieds de lanières d'écorce rouge (faara), deux machettes levées
 kank:(f)=>paintSprite(54,78,({E,R,P,L,D})=>{const s=f?1:-1,C=['#c8501a','#e06c28','#a43c16','#d85c20','#b84818'];
   P([[2,3],[8,1],[12,15],[9,17]],'#9aa0aa');P([[52,3],[46,1],[42,15],[45,17]],'#9aa0aa');L(11,16,15,30,3,'#5a3a1a');L(43,16,39,30,3,'#5a3a1a');   // machettes levées
   L(27,1,27,10,4,'#7a3010');                                                          // pointe de la coiffe
   for(let k=0;k<26;k++){const x0=27+(k-12.5)*1.2,x1=27+(k-12.5)*(3.2+(k%3)*.25)+s*(k%2?1:-1),len=60+((k*7)%9);L(x0,10,x1,len+8,3,C[k%5],{noline:1,via:[x0+(x1-x0)*.3,30]});}   // lanières
   for(let k=0;k<14;k++){const x0=27+(k-6.5)*1.4;L(x0,8,27+(k-6.5)*2.6,28+(k%3)*2,3,C[(k+2)%5],{noline:1});}   // capuche
   D(23,18,'#100804',3,2);D(29,18,'#100804',3,2);                                      // fentes pour les yeux
 }),
};
// ---------- BIDA, le serpent à 7 têtes du Wagadou, qui sort de son puits ----------
function bidaPx(hp,fr){const k='bida'+hp+'_'+fr;if(BPXC.has(k))return BPXC.get(k);
  const c=paintSprite(90,78,({E,R,P,L,D})=>{const G0='#18161e',G1='#2e2c38',S='#5a5664',w=fr?2:-2;
    E(45,72,28,6,'#7a7468');R(17,63,56,9,'#8a8478');for(let x=19;x<71;x+=8)R(x,64+(x%16?0:4),7,3,'#a49e90');          // margelle du puits
    E(45,63,18,6,'#0c0808',{flat:1});
    E(45,52,13,13,G0);L(45,63,45,42,6,S,{noline:1});                                       // corps et ventre clair
    for(let i=0;i<7;i++){const a=-Math.PI/2+(i-3)*.5,R0=i===3?29:36,hx=45+Math.cos(a)*R0+w*(i%2?1:-1),hy=46+Math.sin(a)*R0;
      if(i<hp){L(45,48,hx,hy+2,8,G0,{via:[45+Math.cos(a)*14,34+Math.sin(a)*10]});
        E(hx,hy,8,6,G1);E(hx-5,hy+2,5,3,G1);E(hx-5,hy+4,4,2,'#5a5664');                    // tête, museau, mâchoire
        D(Math.round(hx-3),Math.round(hy-3),'#f8e040',3,2);D(Math.round(hx-2),Math.round(hy-3),'#100804',1,2);
        L(hx-9,hy+3,hx-13,hy+5,1,'#e8285c',{noline:1});L(hx-13,hy+5,hx-15,hy+4,1,'#e8285c',{noline:1});
        P([[hx-1,hy-6],[hx+2,hy-10],[hx+4,hy-6]],'#f8c838');}                              // crête d'or
      else{L(45,48,45+Math.cos(a)*13,42+Math.sin(a)*13,7,G0,{via:[45,38]});E(45+Math.cos(a)*13,42+Math.sin(a)*13,3,3,'#a02818',{flat:1});}}   // cou tranché
  });BPXC.set(k,c);return c;}
const BPXC=new Map();
function bossPx(key,fr){const k=key+fr;if(BPXC.has(k))return BPXC.get(k);const fn=BOSSPX[key];if(!fn)return null;const c=fn(fr);BPXC.set(k,c);return c;}
