// ===================== TISSUS LÉGENDAIRES =====================
// Un tissu par pays (et par empire), dessiné pixel par pixel à partir de son motif : kente, bogolan, indigo, kanga, kuba…
// Il flotte très haut (double saut obligatoire) : le ramasser l'ajoute au passeport avec son histoire.
function fabRng(cc){let h=2166136261;for(const ch of cc)h=Math.imul(h^ch.charCodeAt(0),16777619);return ()=>{h=Math.imul(h^(h>>>15),2246822507);h=Math.imul(h^(h>>>13),3266489909);return ((h^=h>>>16)>>>0)/4294967296;};}
const FABC=new Map();
function fabricCanvas(cc,w=48,h=32){const key=cc+w+'x'+h;if(FABC.has(key))return FABC.get(key);const T=TISSU[cc];
  const cv=document.createElement('canvas');cv.width=w;cv.height=h;const c=cv.getContext('2d');if(!T){FABC.set(key,cv);return cv;}
  const [nm,mot,pal]=T,[A,B,D,E]=pal,r=fabRng(cc),px=(x,y,col)=>{c.fillStyle=col;c.fillRect(x,y,1,1);},rect=(x,y,ww,hh,col)=>{c.fillStyle=col;c.fillRect(x,y,ww,hh);};
  rect(0,0,w,h,A);
  if(mot==='kente'){const sw=8,off=Math.floor(r()*3);for(let x=0,s=off;x<w;x+=sw,s++)for(let y=0,b=0;y<h;y+=8,b++){const k=(s+b)%2;
      if(k){for(let i=0;i<sw;i++)rect(x+i,y,1,8,[B,D,E][(i+s)%3]);rect(x,y+3,sw,2,A);}
      else{for(let j=0;j<8;j+=2)rect(x,y+j,sw,1,j%4?D:B);rect(x+3,y+2,2,4,E);}}
    for(let x=sw;x<w;x+=sw)rect(x-1,0,1,h,'rgba(0,0,0,.25)');}
  else if(mot==='bogolan'){for(let y=0,row=0;y<h;y+=8,row++){rect(0,y,w,1,B);const k=row%4;
      for(let x=0;x<w;x++){if(k===0&&((x+Math.floor(x/4))%4===0))px(x,y+3+(x%4<2?0:1),B);
        if(k===1&&x%4===1){px(x,y+3,B);px(x,y+5,B);}
        if(k===2){const d=Math.abs((x%8)-4);if(d===Math.abs(2-0)||d===0)px(x,y+2+d%4,B);if(x%8===4){rect(x-1,y+4,3,1,B);rect(x,y+3,1,3,B);}}
        if(k===3&&x%6<3)px(x,y+2+(x%6),B);}}
    for(let i=0;i<10;i++)px(Math.floor(r()*w),Math.floor(r()*h),D);}
  else if(mot==='indigo'){for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(r()<.08)px(x,y,B);
    const io=Math.floor(r()*4);for(let y=3,row=0;y<h;y+=8,row++)for(let x=(row%2?4:0)+3+io;x<w;x+=8){rect(x-2,y-1,5,3,E);rect(x-1,y-2,3,5,E);px(x,y,A);px(x-1,y,B);px(x+1,y,B);}
    for(let y=7;y<h;y+=8)for(let x=0;x<w;x+=2)px(x,y,D);}
  else if(mot==='stripes'){const bands=[];for(let i=0;i<6;i++)bands.push([Math.floor(r()*w),1+Math.floor(r()*3),[B,D,E][i%3]]);
    for(const [p0,bw,col] of bands){rect(p0,0,bw,h,col);rect(0,Math.floor(p0*h/w),w,bw,col);}
    for(let y=0;y<h;y+=2)rect(0,y,w,1,'rgba(0,0,0,.12)');}
  else if(mot==='kanga'){rect(0,0,w,4,B);rect(0,h-4,w,4,B);rect(0,0,4,h,B);rect(w-4,0,4,h,B);
    for(let x=1;x<w;x+=3){px(x,1,D);px(x,h-2,D);}for(let y=1;y<h;y+=3){px(1,y,D);px(w-2,y,D);}
    const cx=w/2,cy=h/2-2;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const d=Math.abs(x-cx)/1.3+Math.abs(y-cy);if(d<9&&d>6)px(x,y,B);if(d<4)px(x,y,D);if(d>=4&&d<5)px(x,y,E);}
    for(let x=8;x<w-8;x+=2)if(r()<.75)rect(x,h-8,1,2,D);}
  else if(mot==='kuba'){for(let gy=0;gy<h;gy+=8)for(let gx=0;gx<w;gx+=8){const k=Math.floor(r()*4);
      if(k===0)for(let i=0;i<8;i++){px(gx+i,gy+i,B);px(gx+((i+4)%8),gy+i,B);}
      if(k===1){rect(gx+1,gy+1,6,6,B);rect(gx+2,gy+2,4,4,A);rect(gx+3,gy+3,2,2,D);}
      if(k===2)for(let i=0;i<8;i+=2){rect(gx,gy+i,i+2,1,B);rect(gx+i,gy,1,8-i,B);}
      if(k===3)for(let i=0;i<8;i++)px(gx+(i<4?i:7-i)*2%8,gy+i,B);}
    for(let y=0;y<h;y++)for(let x=0;x<w;x++)if((x+y)%7===0&&r()<.3)px(x,y,D);}
  else if(mot==='shweshwe'){for(let y=1,row=0;y<h;y+=4,row++)for(let x=(row%2?2:0)+1;x<w;x+=4){px(x,y,B);px(x-1,y+1,B);px(x+1,y+1,B);px(x,y+2,B);}
    for(let y=0;y<h;y+=8)for(let x=0;x<w;x++)if(x%2)px(x,y,D);}
  else if(mot==='applique'){rect(0,0,w,h,A);const figs=['sun','lion','bird','fish','tri','star'];for(let gy=2;gy<h;gy+=15)for(let gx=2;gx<w;gx+=16){const f=figs[Math.floor(r()*figs.length)],col=[B,D,E][Math.floor(r()*3)];
      rect(gx,gy,13,13,col===B?D:B);rect(gx+1,gy+1,11,11,A);
      if(f==='sun'){rect(gx+4,gy+4,5,5,col);for(const [dx,dy] of [[6,1],[6,10],[1,6],[10,6]])rect(gx+dx,gy+dy,1,2,col);}
      if(f==='lion'){rect(gx+2,gy+5,8,4,col);rect(gx+8,gy+3,3,4,col);rect(gx+2,gy+9,1,2,col);rect(gx+8,gy+9,1,2,col);rect(gx+1,gy+4,1,2,col);}
      if(f==='bird'){rect(gx+3,gy+5,6,3,col);rect(gx+8,gy+4,2,2,col);rect(gx+4,gy+3,3,2,col);rect(gx+2,gy+6,1,1,col);}
      if(f==='fish'){rect(gx+3,gy+5,6,3,col);rect(gx+2,gy+4,1,5,col);rect(gx+9,gy+6,2,1,col);}
      if(f==='tri')for(let i=0;i<8;i++)rect(gx+6-i/2,gy+2+i,i+1,1,col);
      if(f==='star'){rect(gx+5,gy+2,2,9,col);rect(gx+2,gy+5,8,2,col);}}}
  else if(mot==='tiedye'){const spots=[];for(let i=0;i<4;i++)spots.push([r()*w,r()*h]);
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){let m=99;for(const [sx,sy] of spots)m=Math.min(m,Math.hypot(x-sx,(y-sy)*1.2));const ring=Math.floor(m+r()*1.5)%6;
      if(ring===0)px(x,y,E);else if(ring<3)px(x,y,B);else if(ring===3)px(x,y,D);}}
  else if(mot==='border'){rect(0,0,w,h,A);for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(r()<.05)px(x,y,'rgba(0,0,0,.06)');
    for(const y0 of [h-11,3]){rect(0,y0,w,8,B);for(let x=0;x<w;x+=6){rect(x+2,y0+2,2,4,D);rect(x+1,y0+3,4,2,D);px(x+2,y0+3,E);px(x+3,y0+4,E);}rect(0,y0+8,w,1,D);}}
  else if(mot==='kilim'){for(let y=0,row=0;y<h;y+=11,row++){const col=[B,D,E][row%3];for(let x=-6+(row%2)*6;x<w+6;x+=12)for(let i=0;i<6;i++){rect(x+6-i,y+i,1,1,col);rect(x+6+i,y+i,1,1,col);rect(x+6-i,y+10-i,1,1,col);rect(x+6+i,y+10-i,1,1,col);
        if(i<2){rect(x+5,y+4,3,3,col===B?D:B);}}}
    for(let y=10;y<h;y+=11)rect(0,y,w,1,B);}
  else if(mot==='bark'){for(let y=0;y<h;y++){const s=r();for(let x=0;x<w;x++){const n=r();if(n<.25)px(x,y,B);else if(n>.92)px(x,y,D);}if(s<.15)rect(0,y,w,1,B);}
    for(let i=0;i<5;i++){const y=Math.floor(r()*h);rect(0,y,w,1,'rgba(0,0,0,.18)');}}
  else if(mot==='beads'){const cols=[B,D,E];for(let gy=0;gy<h;gy+=8)for(let gx=0;gx<w;gx+=8){const col=cols[Math.floor(r()*3)],k=Math.floor(r()*3);
      for(let y=0;y<8;y++)for(let x=0;x<8;x++){const on=k===0?x<=y:k===1?(x+y)%8<4:Math.abs(x-3.5)+Math.abs(y-3.5)<4;if(on)px(gx+x,gy+y,col);}}
    for(let y=0;y<h;y+=2)for(let x=0;x<w;x+=2)px(x,y,'rgba(255,255,255,.18)');}
  else if(mot==='wax'){rect(0,0,w,h,E);for(let i=0;i<7;i++){const cx=r()*w,cy=r()*h,rad=3+r()*6;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const d=Math.hypot(x-cx,y-cy);
        if(d<rad&&d>rad-2)px(x,y,B);else if(d<rad-3&&d>rad-4.2)px(x,y,D);else if(d<1.6)px(x,y,D);}}
    for(let y=0;y<h;y+=4)for(let x=(y/4%2)*2;x<w;x+=4)if(r()<.5)px(x,y,A);}
  FABC.set(key,cv);return cv;}
// petit pagne plié qui flotte dans le ciel
function fabricIcon(cc){const key=cc+'#ico';if(FABC.has(key))return FABC.get(key);const f=fabricCanvas(cc),cv=document.createElement('canvas');cv.width=18;cv.height=14;const c=cv.getContext('2d');
  c.drawImage(f,0,0,16,10,1,1,16,10);c.drawImage(f,0,12,16,3,1,10,16,3);c.fillStyle='rgba(0,0,0,.35)';c.fillRect(1,10,16,1);c.fillStyle='rgba(255,255,255,.35)';c.fillRect(1,1,16,1);
  c.fillStyle='#fce0a8';c.fillRect(0,0,18,1);c.fillRect(0,13,18,1);c.fillRect(0,0,1,14);c.fillRect(17,0,1,14);FABC.set(key,cv);return cv;}
function fabricOf(cc){const T=TISSU[cc];return T?{n:T[0],mot:T[1],d:LANG==='en'?T[4]:T[3]}:null;}
function fabGot(cc){return !!(SAVE.fab&&SAVE.fab[cc]);}
function fabCount(){return SAVE.fab?Object.keys(SAVE.fab).length:0;}
function getFabric(e,x){SAVE.fab=SAVE.fab||{};const isNew=!SAVE.fab[e.cc];SAVE.fab[e.cc]=1;persist();const f=fabricOf(e.cc);
  G.score+=(isNew?1500:400)*(G.pw.x2>0?2:1);sfx('item');sfx('powup');burst(x,e.y,'#fce0a8',30);burst(x,e.y,'#f8b800',20);G.shake=.2;
  floatText(x,e.y-16,(isNew?'TISSU LÉGENDAIRE !':'TISSU : +400'),'#f8b800');
  if(isNew){G.card={t0:G.t,n:f.n,d:f.d,img:fabricCanvas(e.cc)};G.cheerT=1.6;}}
// la séance de pose : quand un tissu est neuf, le héros le fait flotter comme une cape pendant 6 s
function drawFabCape(){const p=G.p;if(!G.card||!G.card.img||G.t-G.card.t0>6)return;const x=Math.round(PX*RS)-15,y=Math.round(p.y*RS)-34,wv=Math.sin(G.t*14);
  for(let i=0;i<12;i++){ctx.drawImage(G.card.img,i*2,0,2,20,x-i*1.2,y+i*.6+Math.sin(G.t*14+i*.6)*1.4*i/12,2,14+i*.25);}}
