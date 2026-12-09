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
// le héros est dessiné dans heropx.js (style SNES)
// icônes : un émoji réduit à quelques pixels, palette NES, contour noir
const ICO=new Map();
// icônes pixel des objets : cauri argenté, cauri doré, bloc « ? », calebasse
const PXOBJ={CAG:{p:{o:'#5a6a7a',w:'#e8f0f8',l:'#ffffff',d:'#9aaaba',k:'#3a4a5a'},r:["............","....oooo....","...owwlwo...","..owlwwwwo..","..owwdkdwo..","..owwkdkwo..","..owwdkdwo..","..owwkdkwo..","..owwdkdwo..","...owwwwo...","....oooo....","............"]},
 COR:{p:{o:'#8a5a10',w:'#f8c838',l:'#fff4b0',d:'#d89820',k:'#6a4008'},r:["............","....oooo....","...owwlwo...","..owlwwwwo..","..owwdkdwo..","..owwkdkwo..","..owwdkdwo..","..owwkdkwo..","..owwdkdwo..","...owwwwo...","....oooo....","............"]},
 '?':{p:{b:'#3a2410',y:'#f8d878',g:'#208838',r:'#c81818'},r:["yyggrryyggrr","y..........r","g..yyyyy...g","r..y...yy..r","y......yy..y","g.....yy...g","r....yy....r","y....yy....y","g..........g","r....yy....r","y..........y","rryyggrryygg"]},
 CAL:{p:{b:'#8c5a20',B:'#c88838',l:'#f0c878',d:'#5c3410',k:'#3a2410'},r:[".....kk.....","....dBBd....","....dBBd....","...dBBBBd...","..dBlBBdBd..",".dBlBBBdBBd.",".dBBBBBdBBd.",".dBBBBBdBBd.",".dBBBBBdBBd.","..dBBBBdBd..","...dddddd...","............"]}};
function pixIcon(e,n){const key=e+n;if(ICO.has(key))return ICO.get(key);
  if(PXOBJ[e]){const o=PXOBJ[e],s=document.createElement('canvas');s.width=s.height=n;const x=s.getContext('2d'),k=n/12;o.r.forEach((row,j)=>{for(let i=0;i<12;i++){const ch=row[i];if(ch!=='.'){x.fillStyle=o.p[ch];x.fillRect(Math.floor(i*k),Math.floor(j*k),Math.ceil(k),Math.ceil(k));}}});ICO.set(key,s);return s;}
  if(e==='AFK'){const a=afrikaCanvas(),s=document.createElement('canvas');s.width=s.height=n+2;const x=s.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(a,0,0,n+2,n+2);ICO.set(key,s);return s;}
  const big=document.createElement('canvas');big.width=big.height=n*4;const b=big.getContext('2d');b.font=(n*3.5)+'px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';b.textAlign='center';b.textBaseline='middle';b.fillText(e,n*2,n*2.15);
  const s=document.createElement('canvas');s.width=s.height=n;const x=s.getContext('2d');x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(big,0,0,n,n);
  const out=nesify(s,true);ICO.set(key,out);return out;}
const ICOURL=new Map();
function iconHTML(e,n=12,css=26){const k=e+n;if(!ICOURL.has(k))ICOURL.set(k,pixIcon(e,n).toDataURL());return `<img class="pxi" src="${ICOURL.get(k)}" width="${css}" height="${css}" alt="">`;}
// drapeaux des menus en basse résolution
function flagCanvas(code,w=60,h=40){const lw=Math.max(12,Math.round(w/3)),lh=Math.round(lw*2/3);const cv=document.createElement('canvas');cv.width=lw;cv.height=lh;const c=cv.getContext('2d');drawFlag(c,code,0,0,lw,lh);nesify(cv,false);cv.style.width=w+'px';cv.style.height=Math.round(w*2/3)+'px';cv.style.imageRendering='pixelated';cv.style.outline='2px solid #000';return cv;}
