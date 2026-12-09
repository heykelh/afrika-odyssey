// ===================== MONTURES ANIMALES (remplacent le taxi-brousse) & BOSS QUI NARGUENT =====================
// Chaque pays prête l'animal qu'on y croise vraiment : girafe au Niger, poney au Lesotho, tortue géante aux Seychelles…
// Une monture dure ~7 s : elle écrase les obstacles, a son pouvoir à elle, puis te dépose avec un gag (salto garanti).

// s : échelle, sp : vitesse, seat : colonne (0..1, image tournée vers la droite) où s'assoit le héros
// act : pouvoir répété (toutes les ~1,8 s), cry : cri, end : gag final, snd : bruitage
const RIDE={
 giraffe:{n:'GIRAFE',s:2.3,sp:1.15,seat:.28,act:'lick',cry:'SLURP !',end:'ATCHOUM !',gag:'sneeze',snd:'squeak'},
 elephant:{n:'ÉLÉPHANT',s:2.2,sp:1.1,seat:.42,act:'stomp',cry:'POUÊÊÊT !',end:'PSCHHHT !',gag:'spray',snd:'trumpet'},
 lion:{n:'LION',s:2.1,sp:1.5,seat:.45,act:'roar',cry:'ROAAAR !',end:'IL A FAIM… COURS !',gag:'chase',snd:'roar'},
 zebra:{n:'ZÈBRE',s:2.5,sp:1.35,seat:.5,act:'buck',cry:'HIIII !',end:'RODÉO !',gag:'buck',snd:'neigh'},
 camel:{n:'DROMADAIRE',s:2.2,sp:1.2,seat:.55,act:'spit',cry:'PTOU !',end:'IL BOUDE…',gag:'sit',snd:'grunt'},
 ostrich:{n:'AUTRUCHE',s:2.2,sp:1.6,seat:.6,act:'sprint',cry:'BIP !',end:'TÊTE DANS LE SABLE !',gag:'hide',snd:'squawk'},
 horse:{n:'PONEY',s:2.1,sp:1.3,seat:.5,act:'buck',cry:'HIIII !',end:'RODÉO !',gag:'buck',snd:'neigh'},
 hippo:{n:'HIPPO',s:2.1,sp:1,seat:.5,act:'stomp',cry:'HAAAA !',end:'SIESTE…',gag:'sit',snd:'grunt'},
 croc:{n:'CROCO',s:2.3,sp:1.25,seat:.5,act:'snap',cry:'CLAC !',end:'IL A FAIM… COURS !',gag:'chase',snd:'snap'},
 turtle:{n:'TORTUE GÉANTE',s:2.6,sp:.72,seat:.5,act:'chill',cry:'TRANQUILLE…',end:'PAUSE SIESTE',gag:'sit',snd:'blip'},
 cow:{n:'ZÉBU',s:2.1,sp:1.2,seat:.5,act:'buck',cry:'MEUUUH !',end:'RODÉO !',gag:'buck',snd:'grunt'},
 rhino:{n:'RHINO',s:2.1,sp:1.3,seat:.5,act:'stomp',cry:'BOUM !',end:'IL A FAIM… COURS !',gag:'chase',snd:'grunt'},
};
// l'animal emblématique du pays (s'il colle au décor)
const RIDE_CO={ne:'giraffe',ke:'giraffe',tz:'giraffe',na:'giraffe',cm:'giraffe',msi:'giraffe',ls:'horse',ng:'horse',sgh:'horse',mns:'horse',knb:'horse',wgd:'horse',
  td:'camel',mr:'camel',shr:'camel',sba:'camel',sc:'turtle',mu:'turtle',bf:'croc',mg:'cow',ss:'cow',za:'ostrich',sz:'zebra',rw:'zebra',
  bw:'elephant',zw:'elephant',zm:'elephant',ci:'elephant',gh:'elephant',mw:'elephant',mz:'elephant',crt:'elephant',ksh:'elephant',ug:'lion',sn:'lion',bj:'lion'};
const RIDE_T={desert:['camel'],oasis:['camel'],savanna:['zebra','giraffe','elephant','lion','rhino'],mountain:['horse'],highland:['horse','cow'],
  river:['hippo','croc'],lake:['hippo','croc'],wetland:['hippo','croc'],beach:['turtle'],island:['turtle'],forest:['elephant'],falls:['elephant'],village:['cow','horse']};
function rideFor(sc,co){if(!sc||!co||co.c==='sol')return null;
  const t=sc.t,okT=RIDE_T[t]||[],own=RIDE_CO[co.c];
  const seen=(sc.a||[]).filter(a=>RIDE[a]&&(okT.includes(a)||a==='giraffe'||a==='elephant'));
  if(own&&(okT.includes(own)||seen.includes(own)))return own;
  if(seen.length)return pick(seen);
  return okT.length?pick(okT):null;}
function rideImg(k,fr){return MOB[k]?mobCanvas(k,fr):bossImg({src:k},fr);}
// hauteur du dos (px natifs, à l'échelle) à la colonne où s'assoit le héros
const SEATC=new Map();
function rideSeat(k){if(SEATC.has(k))return SEATC.get(k);const r0=RIDE[k],im=rideImg(k,0),r={...r0,s:r0.s/(im.hd||1)},w=im.width,h=im.height;let top=Math.round(h*.35);
  try{const d=im.getContext('2d').getImageData(0,0,w,h).data,col=Math.round((1-r.seat)*(w-1));for(let y=0;y<h;y++){let hit=0;for(let dx=-1;dx<=1;dx++){const x=clamp(col+dx,0,w-1);if(d[(y*w+x)*4+3])hit=1;}if(hit){top=y;break;}}}catch(e){}
  const v={x:r.seat*w*r.s,y:(h-top)*r.s};SEATC.set(k,v);return v;}

function rideStart(k){const r=RIDE[k];G.ride={k,t:0,act:1.2,bob:0};G.rides++;const st=rideSeat(k);
  G.p.vy=-300;G.p.ground=false;G.p.jumps=1;sfx(r.snd);sfx('powup');
  G.evBan={t:0,txt:'EN SELLE : '+r.n+' !'};floatText(PX+30,GY-st.y/RS-30,r.cry,'#f8d878');return 'EN SELLE : '+r.n+' !';}
function rideFloor(){if(!G.ride)return GY;return GY-rideSeat(G.ride.k).y/RS+2;}
function rideSpeed(){return G.ride?RIDE[G.ride.k].sp:1;}
function rideUpdate(dt){const R0=G.ride;if(!R0)return;const r=RIDE[R0.k],p=G.p;R0.t+=dt;R0.act-=dt;
  if(r.act==='chill'){G.pw.x2=Math.max(G.pw.x2,.3);}
  if(r.act==='lick'){G.pw.magnet=Math.max(G.pw.magnet,.3);}
  if(R0.act<=0){R0.act=1.8;floatText(PX+34,p.y-50,r.cry,'#f8d878');sfx(r.snd);
    if(r.act==='roar'||r.act==='stomp'||r.act==='snap'||r.act==='spit'){G.shake=r.act==='stomp'?.35:.2;
      // fait fuir (ou écrase) ce qui arrive devant
      for(const e of G.ents){if(e.dead||(e.type!=='obst'&&e.type!=='bird'))continue;const dx=e.x-G.dist-PX;if(dx>0&&dx<(r.act==='roar'?260:180)){e.dead=true;burst(e.x-G.dist,GY-12,'#fce0a8',8);G.score+=50;}}}
    if(r.act==='buck'&&p.ground){p.vy=-330;p.ground=false;p.jumps=1;}
    if(r.act==='sprint')G.shake=.1;}
  if(p.ground&&Math.floor(R0.t*8)!==Math.floor((R0.t-dt)*8))puff(PX-14,GY,2);
}
// fin de la balade : gag + salto
function rideEnd(){const R0=G.ride;if(!R0)return;const r=RIDE[R0.k],p=G.p;G.ride=null;
  p.vy=-560;p.ground=false;p.jumps=2;p.djT=G.t;p.inv=Math.max(p.inv,.6);sfx(r.snd);sfx('jump2');
  floatText(PX,p.y-46,r.end,'#f8b800');
  G.rideOut={k:R0.k,x:PX,t:0,gag:r.gag};
  if(r.gag==='sneeze'){G.shake=.4;for(let i=0;i<20;i++)G.parts.push({x:PX+20,y:p.y-60,vx:rnd(40,220),vy:rnd(-120,40),life:.7,col:'#e8f8fc',s:2,g:1});}
  if(r.gag==='spray'){for(let i=0;i<34;i++)G.parts.push({x:PX+26,y:p.y-30,vx:rnd(-60,60),vy:rnd(-360,-180),life:1,col:pick(['#3cbcfc','#a4e4fc','#fcfcfc']),s:2,g:1});}
}
function rideOutUpdate(dt){const o=G.rideOut;if(!o)return;o.t+=dt;
  if(o.gag==='chase'){o.x+=(o.t<1.4?30:-260)*dt;}else if(o.gag==='sit'||o.gag==='hide'){o.x-=G.v*dt;}else o.x-=G.v*.6*dt;
  if(o.t>3||o.x<-80)G.rideOut=null;}
function rideDraw(t){
  const draw=(k,x,lift,sit,flipY)=>{const fr=sit?0:Math.floor(t*10)%2,im=rideImg(k,fr),r={...RIDE[k],s:RIDE[k].s/(im.hd||1)},w=Math.round(im.width*r.s),h=Math.round(im.height*r.s*(sit?.85:1)),st=rideSeat(k);
    ctx.save();ctx.translate(Math.round(x*RS-st.x+w),Math.round(GY*RS)+1-lift);ctx.scale(-1,1);
    ctx.fillStyle='rgba(0,0,0,.45)';ctx.fillRect(4,0,w-8,2);ctx.drawImage(im,0,-h,w,h);ctx.restore();};
  if(G.rideOut){const o=G.rideOut;if(o.gag==='hide'){draw(o.k,o.x,-6,1);}else draw(o.k,o.x,0,o.gag==='sit');}
  if(G.ride){const R0=G.ride,bob=G.p.ground?(Math.floor(t*12)%2):0;draw(R0.k,PX,bob,0);
    if(R0.t<1.6&&Math.floor(t*4)%2)txt(RIDE[R0.k].n,Math.round(PX*RS),Math.round(GY*RS)+3,'#f8b800','center');}
}

// ---------- boss : ils arrivent avec fracas, ils narguent, ils reviennent ----------
const TAUNT=['T\'ES TROP LENT !','RENTRE CHEZ TOI !','C\'EST TOUT ?','VIENS, SI T\'OSES !','HAHA, TOURISTE !','MA GRAND-MÈRE SAUTE MIEUX !','NIVEAU DÉBUTANT…','TU VAS PLEURER !'];
const LAUGH=['HAHAHA !','TROP FACILE !','RATÉ !','ENCORE UN !','OUPS… POUR TOI !'];
const OUCH=['HÉ ! ÇA FAIT MAL !','PAS LA TÊTE !','TRICHEUR !','J\'AI GLISSÉ !','GRRR !'];
const BYE=['JE REVIENDRAI !','REVANCHE BIENTÔT !','C\'ÉTAIT L\'ÉCHAUFFEMENT !','MAMAAAN !'];
const RETURN=['TU M\'AS MANQUÉ ?','ROUND 2 !','CETTE FOIS, C\'EST LA BONNE !','J\'AI RÉVISÉ !'];
const TAUNT_BY={lion:'ICI, LE ROI C\'EST MOI !',sphinx:'DEVINE QUI VA PERDRE ?',gorilla:'TU VEUX UNE NOIX ?',hippo:'DÉGAGE DE MA RIVIÈRE !',croc:'TU SENS BON…',camel:'PTOU ! DANS TA FACE !',ostrich:'ATTRAPE-MOI SI TU PEUX !',
  vulture:'JE T\'ATTENDS LÀ-HAUT !',crab:'CLAC-CLAC, PETIT !',taxi:'POUSSE-TOI, PIÉTON !',robot:'ERREUR : TU ES TROP LENT',mask:'BOUH !',kank:'MONTRE-MOI TON COURAGE !',bida:'SEPT TÊTES, ZÉRO PITIÉ !',
  buffalo:'JE CHARGE, TU FUIS !',warel:'À GENOUX DEVANT HANNIBAL !',scorpion:'UNE PIQÛRE ? GRATUIT !'};
// les boss qui ne narguent pas (épreuves sacrées) : phrases de défi respectueuses
const SACRED=new Set(['kank']);
function bossSay(b,arr,force){if(!b)return;if(!force&&b.sayT>0)return;b.say=pick(arr);b.sayT=1.7;}
function drawBossSay(){const b=G.rb;if(!b||!(b.sayT>0)||!b.say)return;const s=asc(tr(b.say)),w=s.length*6+8,cx=Math.round((b.sx+b.w/2)*RS),top=Math.round((b.y-b.h)*RS)-22;
  const bx=clamp(cx-w/2,2,NW-w-2),by=Math.max(54,top);R(TC,bx,by,w,11,'#fcfcfc');R(TC,clamp(cx-2,bx+3,bx+w-6),by+11,4,3,'#fcfcfc');txt(s,bx+4,by+3,'#000','left',6,false);}

// ---------- le voyage : on passe surtout chez les voisins (vraie route), les îles par bateau ----------
const NEIGH={dz:'ma tn ly ne ml mr',eg:'ly sd',ly:'eg tn dz ne td sd',ma:'dz mr',tn:'dz ly',sd:'eg ly td cf ss et er',mr:'ma dz ml sn cv',ml:'dz ne bf ci gn sn mr',
 ne:'dz ly td ng bj bf ml',sn:'mr ml gn gw gm cv',gm:'sn cv',gw:'sn gn',gn:'gw sn ml ci lr sl',sl:'gn lr',lr:'sl gn ci',ci:'lr gn ml bf gh',bf:'ml ne bj tg gh ci',
 gh:'ci bf tg',tg:'gh bf bj',bj:'tg bf ne ng',ng:'bj ne td cm',cv:'sn mr gm',td:'ly sd cf cm ng ne',cm:'ng td cf cg ga gq',cf:'td sd ss cd cg cm',ga:'gq cm cg st',
 gq:'cm ga st',st:'ga gq',cg:'ga cm cf cd ao',cd:'cg cf ss ug rw bi tz zm ao',ao:'cg cd zm na',ss:'sd et ke ug cd cf',ke:'et so ss ug tz sc',tz:'ke ug rw bi cd zm mw mz km sc',
 ug:'ss ke tz rw cd',rw:'ug tz bi cd',bi:'rw tz cd',et:'er dj so ke ss sd',er:'sd et dj',dj:'er et so',so:'dj et ke',mw:'tz mz zm',mz:'tz mw zm zw za sz mg km',
 zm:'cd tz mw mz zw bw na ao',zw:'zm mz za bw',bw:'na zm zw za',na:'ao zm bw za',za:'na bw zw mz sz ls',ls:'za',sz:'za mz',km:'mg tz mz',mg:'mz km mu re sc',
 mu:'mg re',sc:'ke tz mg',re:'mu mg'};
function neighbours(c){return (NEIGH[c]||'').split(' ').filter(Boolean);}
// pays d'autrefois → pays d'aujourd'hui (pour sortir d'un royaume vers ses voisins réels)
const BONUS_HOME={kmt:'eg',ksh:'sd',crt:'tn',aks:'et',wgd:'mr',mns:'ml',sgh:'ml',gzb:'zw',kgo:'ao',dah:'bj',edo:'ng',sba:'et',pjn:'et',ash:'gh',knb:'td',klw:'tz',zul:'za',msi:'ke',shr:'dz'};
