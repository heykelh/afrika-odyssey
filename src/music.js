// ===================== MUSIQUE : une vraie chanson par pays, avec ses instruments cultes =====================
// Style 8/16 bits : ondes carrées (pulse 12,5 / 25 / 50 %), triangle, bruit, et un écho façon SNES.
// Chaque pays a un thème original (seed = code du pays), joué par SES instruments, dans une structure de chanson :
// INTRO (4) → A (8) → B (8) → A (8) → C : pont percussions + appel/réponse (8) → B (8) → A final harmonisé (8), puis on reboucle sur A.

// [lead, contre-chant, arpège/ostinato, percussion en plus, noms FR, noms EN]
const SIG={
 dz:['flute','synth','lute','','gasba, mandole, derbouka & synthé raï','gasba flute, mandole, darbuka & raï synth'],
 eg:['oud','ney','qanun','sis','oud, qanun, ney, tabla & riq','oud, qanun, ney, tabla & riq'],
 ly:['bagpipe','oud','qanun','','zukra (cornemuse), oud, qanun & darbouka','zukra bagpipe, oud, qanun & darbuka'],
 ma:['ghaita','voice','lute','','guembri, qraqeb, rhaïta & chants gnaoua','gimbri, qraqeb, rhaita & Gnawa chants'],
 tn:['bagpipe','flute','oud','','mezoued, nay, oud & darbouka','mezwed bagpipe, nay, oud & darbuka'],
 sd:['fiddle','oud','lyre','','violon, oud, tambour (lyre) & daluka','violin, oud, tanbura lyre & daluka'],
 mr:['lute','harp','lute','','tidinit, ardin & tbal','tidinit lute, ardin harp & tbal drum'],
 ml:['ngoni','kora','balafon','','kora, ngoni, balafon & djembé','kora, ngoni, balafon & djembe'],
 ne:['eguitar','fiddle','lute','','guitare touarègue, imzad & tendé','Tuareg guitar, imzad fiddle & tende drum'],
 sn:['xalam','kora','synth','','sabar, tama, xalam & kora','sabar, tama talking drum, xalam & kora'],
 gm:['kora','xalam','kora','','kora, xalam & sabar','kora, xalam & sabar'],
 gw:['palmwine','kora','balafon','sk','guitare, kora & tambours gumbe','guitar, kora & gumbe drums'],
 gn:['balafon','flute','balafon','','balafon, flûte peule & djembé','balafon, Fula flute & djembe'],
 sl:['palmwine','accord','palmwine','sk','guitare palm-wine, accordéon & shekere','palm-wine guitar, accordion & shekere'],
 lr:['palmwine','sebene','synth','sk','guitare, sasa & synthé hipco','guitar, sasa shaker & hipco synth'],
 ci:['synth','balafon','balafon','','balafon, attoungblan & synthé coupé-décalé','balafon, attoungblan drums & coupé-décalé synth'],
 bf:['balafon','flute','ngoni','','balafon, flûte peule, ngoni & djembé','balafon, Fula flute, ngoni & djembe'],
 gh:['palmwine','horn','gyil','tk','guitare highlife, cuivres, gyil & atumpan','highlife guitar, horns, gyil & atumpan'],
 tg:['voice','flute','balafon','sk','chants, gankogui, axatse & tambours','songs, gankogui bell, axatse & drums'],
 bj:['horn','sebene','organ','','cuivres, guitare, orgue & gankogui','horns, guitar, organ & gankogui bell'],
 ng:['palmwine','horn','piano','sk','talking drum, guitare, cuivres & shekere','talking drum, guitar, horns & shekere'],
 cv:['accord','cavaco','cavaco','','gaita (accordéon), ferrinho & cavaquinho','gaita accordion, ferrinho & cavaquinho'],
 td:['fiddle','eguitar','lute','','vièle, guitare saï & tambours','fiddle, saï guitar & drums'],
 cm:['horn','sebene','balafon','','cuivres makossa, guitare & balafon bikutsi','makossa horns, guitar & bikutsi balafon'],
 cf:['voice','harp','bow','','polyphonies aka, harpe ngombi & arc musical','Aka polyphony, ngombi harp & musical bow'],
 ga:['harp','bow','mvet','','harpe ngombi, arc musical & mvet','ngombi harp, musical bow & mvet'],
 gq:['mvet','balafon','mbira','','mvet, balafon & tambours balélé','mvet, balafon & balélé drums'],
 st:['palmwine','flute','cavaco','sk','guitare, flûte & tambours ússua','guitar, flute & ússua drums'],
 cg:['sebene','palmwine','mbira','','guitare rumba, likembé & congas','rumba guitar, likembe & congas'],
 cd:['sebene','palmwine','mbira','','guitare sébène, likembé & tambours ndombolo','sebene guitar, likembe & ndombolo drums'],
 ao:['synth','palmwine','mbira','','synthé kuduro, kissange & guitare semba','kuduro synth, kissange & semba guitar'],
 ss:['lyre','palmwine','fiddle','','thom (lyre), guitare & tambours acholi','thom lyre, guitar & Acholi drums'],
 ke:['sebene','fiddle','lyre','','guitare benga, nyatiti & orutu','benga guitar, nyatiti lyre & orutu fiddle'],
 tz:['qanun','fiddle','oud','','taarab : qanun, violon & oud','taarab: qanun, violin & oud'],
 ug:['harp','fiddle','balafon','','adungu, endingidi, amadinda & tambours','adungu harp, endingidi fiddle, amadinda & drums'],
 rw:['inanga','voice','harp','','inanga, ikembe & tambours intore','inanga zither, ikembe & intore drums'],
 bi:['voice','inanga','mbira','','tambours royaux, inanga & ikembe','royal drums, inanga & ikembe'],
 et:['vibes','fiddle','krar','','krar, masenqo, vibraphone & kebero','krar, masenqo, vibraphone & kebero'],
 er:['krar','fiddle','krar','','krar, wata (vièle) & kebero','krar, wata fiddle & kebero'],
 dj:['oud','flute','lute','','oud, flûte & tambours afar','oud, flute & Afar drums'],
 so:['oud','organ','lute','','oud, orgue & tambours (kaban)','oud, organ & drums (kaban)'],
 mw:['palmwine','whistle','banjo','','guitare, pennywhistle & banjo','guitar, pennywhistle & banjo'],
 mz:['gyil','palmwine','balafon','sk','timbila, guitare marrabenta & shakers','timbila, marrabenta guitar & shakers'],
 zm:['sebene','mbira','palmwine','','guitare, kalimba & basse kalindula','guitar, kalimba & kalindula bass'],
 zw:['mbira','sebene','mbira','sk','mbira, hosho & guitare chimurenga','mbira, hosho & chimurenga guitar'],
 bw:['fiddle','mbira','accord','','segaba, setinkane & chants tswana','segaba fiddle, setinkane & Tswana songs'],
 na:['sebene','accord','palmwine','sk','guitare shambo, accordéon & shakers','shambo guitar, accordion & shakers'],
 za:['piano','sax','whistle','','log drum, piano, saxo & pennywhistle kwela','log drum, piano, sax & kwela pennywhistle'],
 ls:['accord','bow','accord','','accordéon famo & lesiba','famo accordion & lesiba'],
 sz:['voice','bow','harp','','chants, makhweyane & tambours','songs, makhweyane bow & drums'],
 km:['fiddle','qanun','lute','','gabusi, violon, qanun & twarab','gabusi lute, violin, qanun & twarab'],
 mg:['valiha','accord','cavaco','','valiha, kabosy & accordéon salegy','valiha, kabosy & salegy accordion'],
 mu:['palmwine','accord','banjo','rav','ravanne, maravanne, triangle & guitare','ravanne, maravanne, triangle & guitar'],
 sc:['voice','fiddle','palmwine','rav','moutya, ravanne & violon','moutya, ravanne & violin'],
 re:['voice','bow','palmwine','rav','roulèr, kayamb & bobre','roulèr drum, kayamb & bobre bow'],
 kmt:['flute','harp','lyre','sis','harpe, sistre, lyre & flûte','harp, sistrum, lyre & flute'],
 ksh:['voice','lyre','krar','sis','lyre (kissar) & tambours nubiens','kissar lyre & Nubian drums'],
 crt:['ghaita','harp','lyre','sis','aulos, lyre & tambourins','aulos, lyre & tambourines'],
 aks:['voice','begena','krar','sis','chant guèze, begena & sistre','Ge’ez chant, begena & sistrum'],
 wgd:['voice','ngoni','kora','','luth, chant soninké & tambours','lute, Soninke song & drums'],
 mns:['kora','balafon','ngoni','','kora, balafon & ngoni','kora, balafon & ngoni'],
 sgh:['fiddle','ngoni','lute','','vièle njarka, ngoni & calebasse','njarka fiddle, ngoni & calabash'],
 gzb:['mbira','voice','mbira','sk','mbira dzavadzimu & hosho','mbira dzavadzimu & hosho'],
 kgo:['voice','mbira','harp','','ngoma, likembé & chants kongo','ngoma drums, likembe & Kongo songs'],
 dah:['voice','horn','balafon','sk','tambours fon, gankogui & chants','Fon drums, gankogui bell & songs'],
 edo:['horn','flute','balafon','','trompes, cloches & tambours royaux','trumpets, bells & royal drums'],
 sba:['ghaita','oud','qanun','','chant, oud, qanun & tambours','song, oud, qanun & drums'],
 pjn:['organ','voice','harp','','orgue, chœurs & harpe','organ, choir & harp'],
 sol:['synth','mbira','synth','','synthés, mbira & tambours électroniques','synths, mbira & electronic drums'],
 ash:['horn','palmwine','balafon','tk','atumpan, fontomfrom & cors en ivoire','atumpan, fontomfrom & ivory horns'],
 knb:['kakaki','fiddle','lute','','trompes kakaki, vièle & tambours','kakaki trumpets, fiddle & drums'],
 klw:['oud','flute','qanun','','oud, flûte & tambours swahili','oud, flute & Swahili drums'],
 zul:['voice','bow','accord','','isicathamiya, ugubhu (arc) & concertina','isicathamiya, ugubhu bow & concertina'],
 msi:['voice','flute','bow','','chant polyphonique, flûte & arc musical','polyphonic chant, flute & musical bow'],
 shr:['eguitar','fiddle','lute','','guitare touarègue, imzad & tendé','Tuareg guitar, imzad fiddle & tende drum']
};
function sigOf(co){const s=SIG[co.c];if(s)return {ld:s[0],ct:s[1],arp:s[2],pc:s[3]};const m=co.m;return {ld:m.ld?m.ld[0]:'kora',ct:m.os?m.os[0]:'kora',arp:m.os?m.os[0]:'kora',pc:''};}
for(const co of COUNTRIES){const s=SIG[co.c];co.ins=s?(LANG==='en'?s[5]:s[4]):co.gn;}
// volume équilibré d'un pays à l'autre (mesuré par rendu hors ligne)
const NORM={eg:0.78,ly:1.72,ma:1.52,sd:1.8,mr:1.15,ne:1.8,sn:0.45,gm:1.08,gw:1.54,gn:0.76,sl:1.71,ci:0.83,bf:0.9,gh:1.25,bj:0.75,cv:1.13,td:1.18,cm:0.75,ga:1.09,st:1.32,cg:1.18,ao:0.79,ss:1.33,ke:1.1,ug:1.31,rw:0.75,bi:0.75,et:1.16,er:1.46,dj:1.3,so:0.77,mw:1.22,mz:1.08,zm:0.75,zw:0.84,na:0.75,za:0.65,ls:1.16,km:1.12,mg:1.12,mu:1.64,sc:1.1,re:0.87,kmt:1.8,crt:1.47,aks:1.15,wgd:1.56,mns:0.87,kgo:0.75,dah:0.75,edo:0.86,sba:1.19,pjn:0.85,sol:0.77,ash:0.75,klw:1.15,zul:1.28,msi:1.8,shr:1.8};
// registre de chaque instrument (en octaves, par rapport à la mélodie)
const IREG={whistle:1,flute:0,cavaco:1,valiha:0,piano:0,vibes:0,begena:-1,lute:-1,oud:-1,guitar:-1,eguitar:-1,bow:-1,voice:-1,voiceo:-1,voicee:-1,organ:-1,horn:-1,kakaki:-1,sax:-1,fiddle:0,bagpipe:0,ghaita:0,accord:-1,synth:0,palmwine:-1,sebene:0,mbira:0,gyil:0,balafon:0,kora:0,ngoni:0,xalam:-1,harp:0,inanga:0,lyre:-1,krar:0,mvet:0,qanun:0,ney:0,banjo:0,chip:1};
// percussions en plus (motifs 16 ou 12 pas)
const PP={sk:{16:'x.xXx.xXx.xXx.xX',12:'x.xX.xX.xX.x'},sis:{16:'..x...x...x...xx',12:'..x..x..x.xx'},rav:{16:'X..x..x.X..x.xx.',12:'X.xX.xX.xX.x'},tk:{16:'u...d.u...u.d...',12:'u..d.uu..d..'}};

// ---------- ondes « puce » et écho SNES ----------
const PWAVE={};
function pulseWave(duty){if(PWAVE[duty])return PWAVE[duty];const n=32,re=new Float32Array(n),im=new Float32Array(n);for(let k=1;k<n;k++){re[k]=2/(k*Math.PI)*Math.sin(k*Math.PI*duty);}return PWAVE[duty]=AU.ctx.createPeriodicWave(re,im);}
function echoBus(){if(AU.echoIn)return AU.echoIn;const c=AU.ctx;AU.echoIn=c.createGain();AU.echoD=c.createDelay(1.5);AU.echoD.delayTime.value=.33;const fb=c.createGain();fb.gain.value=.34;const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2600;const wet=c.createGain();wet.gain.value=.55;
  AU.echoIn.connect(AU.echoD);AU.echoD.connect(lp);lp.connect(fb);fb.connect(AU.echoD);lp.connect(wet);wet.connect(AU.music);return AU.echoIn;}

// ---------- instruments cultes (timbres 16 bits) ----------
function sigInst(name,t,f,dur,v,m){
  switch(name){
    case 'ngoni':osc(t,f,.42,{type:'p25',g:.12*v,lp:3800,fe:900,fet:.25,sl:.985,ec:.35});osc(t,f*2,.12,{type:'triangle',g:.05*v});nz(t,.02,{f:3500,g:.05*v});return true;
    case 'xalam':osc(t,f,.5,{type:'p25',g:.1*v,lp:2800,fe:700,fet:.3,ec:.3});osc(t,f,.35,{type:'triangle',g:.13*v});nz(t,.02,{f:2500,g:.04*v});return true;
    case 'lute':osc(t,f,.55,{type:'p50',g:.08*v,lp:2600,fe:600,fet:.35,sl:.97,ec:.3});osc(t,f,.4,{type:'triangle',g:.13*v});return true;
    case 'kora':osc(t,f,1,{type:'triangle',g:.21*v,lp:3600,ec:.4});osc(t,f*2,.4,{type:'p12',g:.035*v,lp:5000});nz(t,.015,{f:5000,g:.04*v});return true;
    case 'valiha':osc(t,f,1.2,{type:'p12',g:.06*v,lp:5200,fe:1800,fet:.6,ec:.45});osc(t,f,1,{type:'triangle',g:.15*v});osc(t,f*3,.2,{g:.03*v});return true;
    case 'flute':osc(t,f,dur,{type:'triangle',g:.22*v,a:.04,s:.85,vib:5.5,vd:.008,r:.1,ec:.3});osc(t,f*2,dur,{g:.03*v,a:.06,s:.7,r:.08});nz(t,Math.min(dur,.25),{f:f*2.2,q:3,g:.035*v});return true;
    case 'whistle':osc(t,f,dur,{type:'p50',g:.06*v,a:.02,s:.8,lp:4500,vib:6,vd:.012,sl:.94,r:.06,ec:.3});osc(t,f,dur,{g:.1*v,a:.02,s:.8,r:.06});return true;
    case 'ghaita':osc(t,f,dur,{type:'p12',g:.09*v,a:.015,s:.9,bp:1800,q:1.2,vib:6.5,vd:.01,sl:.96,r:.05,ec:.25});osc(t,f,dur,{type:'sawtooth',g:.045*v,a:.015,s:.9,lp:3000,r:.05});return true;
    case 'fiddle':osc(t,f,dur,{type:'sawtooth',g:.1*v,a:.06,s:.85,bp:1300,q:2.2,vib:5.5,vd:.014,sl:.98,r:.12,ec:.3});osc(t,f,dur,{type:'p25',g:.03*v,a:.06,s:.8,lp:2200,r:.1});return true;
    case 'begena':osc(t,f,.9,{type:'sawtooth',g:.1*v,lp:900,fe:400,ec:.2});nz(t,.5,{f:f*3,q:8,g:.035*v});return true;
    case 'lyre':osc(t,f,.6,{type:'triangle',g:.19*v,ec:.3});osc(t,f,.3,{type:'p25',g:.045*v,lp:2400,fe:800});nz(t,.08,{f:f*4,q:6,g:.04*v});return true;
    case 'inanga':osc(t,f,.8,{type:'triangle',g:.16*v,lp:2000,ec:.35});nz(t,.14,{f:2500,q:1,g:.025*v});return true;
    case 'mvet':osc(t,f,.7,{type:'triangle',g:.19*v,ec:.3});osc(t,f*2,.25,{type:'p12',g:.04*v,lp:3000});nz(t,.03,{f:f*5,q:9,g:.03*v});return true;
    case 'cavaco':osc(t,f,.22,{type:'p25',g:.09*v,lp:5000,fe:1500,fet:.15,ec:.2});osc(t,f*2,.15,{type:'triangle',g:.05*v});return true;
    case 'sebene':osc(t,f,.3,{type:'p25',g:.1*v,lp:4200,fe:1600,fet:.2,ec:.45});osc(t,f*2,.18,{type:'triangle',g:.05*v});return true;
    case 'palmwine':osc(t,f,.42,{type:'triangle',g:.2*v,ec:.25});osc(t,f,.25,{type:'p50',g:.05*v,lp:2500,fe:800});return true;
    case 'kakaki':osc(t,f,dur,{type:'sawtooth',g:.12*v,a:.05,s:.85,bp:1500,q:1.5,sl:.9,r:.1,ec:.3});osc(t,f*2,dur,{type:'p12',g:.03*v,a:.05,s:.8,lp:4000,r:.1});return true;
    case 'bow':osc(t,f*.94,.7,{type:'triangle',f2:f,ft:.06,g:.17*v,ec:.25});osc(t,f*(2+(m%3)),.5,{g:.05*v});nz(t,.03,{f:2000,g:.06*v});return true;
    case 'gyil':osc(t,f,.32,{g:.32*v,ec:.25});osc(t,f*3.9,.07,{g:.08*v});nz(t,.14,{f:f*3,q:10,g:.05*v});return true;
    case 'chip':osc(t,f,.09,{type:'p12',g:.045*v,ec:.2});return true;
  }
  return false;
}

// ---------- le compositeur ----------
const RH={16:['x.x.x..xx.x.x...','x..x..x.x.x.x...','x...x.x.x..x.x..','xx.x.x..x..x.x..','x.xx..x.x.xx....','x..x..x...x.xx..','x.x...xxx.x.x...'],
          12:['x.xx.xx.x...','x..x.xx..x..','x.x.xxx.x...','xx.x..x.xx..','x..xx.x..x..','x.x.x.xxx...']};
const CAD={16:['x.x.x...x.......','x...x.x.x.......','x.x.x.x.x.......'],12:['x.x.x.x.....','x..x.xx.....','xx.x..x.....']};
function onsets(r){const o=[];for(let i=0;i<r.length;i++)if(r[i]==='x')o.push(i);return o;}
function mkTheme(rng,st,n,chs,lift){
  const R=a=>a[Math.floor(rng()*a.length)],CT=n<=5?[0,2,3]:[0,2,4],lo=1,hi=n+(n<=5?5:6);
  const r1=R(RH[st]),r2=R(RH[st]),rc=R(CAD[st]);
  const cont=()=>{const c=[0];let dir=rng()<.5?1:-1;for(let k=1;k<8;k++){let st2=[1,1,2,1,2,3,0,1][Math.floor(rng()*8)]*dir;if(rng()<.3)dir=-dir;const v=c[k-1]+st2;if(v>3)dir=-1;if(v<-3)dir=1;c.push(Math.max(-4,Math.min(4,v)));}return c;};
  const c1=cont(),c2=cont();
  const snap=(d,ch)=>{let best=d,bd=99;for(const o of [-n,0,n])for(const c of CT){const tt=ch+c+o;if(Math.abs(tt-d)<bd){bd=Math.abs(tt-d);best=tt;}}return best;};
  const bar=(rh,cn,start,ch,end)=>{const os=onsets(rh),row=new Array(st).fill(null);os.forEach((i,k)=>{let d=start+cn[k%cn.length];if(i%(st/4)===0||k===0)d=snap(d,ch);if(end!=null&&k===os.length-1)d=end;if(d<lo)d=lo+(lo-d);if(d>hi)d=hi-(d-hi);d=Math.max(lo,Math.min(hi,d));if(!(end!=null&&k===os.length-1)&&k>1&&row[os[k-1]]&&row[os[k-2]]&&row[os[k-1]].d===d&&row[os[k-2]].d===d)d+=d<hi?1:-1;const nx=k+1<os.length?os[k+1]:st;row[i]={d,len:Math.min(nx-i,st/2)};});return row;};
  const s=(n<=5?3:4)+(lift?2:0);
  return [bar(r1,c1,s,chs[0]),bar(r1,c1.map(x=>-x),s,chs[1]),bar(r2,c2,s+2,chs[2]),bar(rc,c2,s+1,chs[3],chs[3]+CT[2]),
          bar(r1,c1,s,chs[4]),bar(r1,c1.map(x=>-x),s,chs[5]),bar(r2,c1,s+CT[2],chs[6]),bar(rc,c2.map(x=>-x),s,chs[7],n+(lift?0:0))];
}
function buildStyle(country,place=0,scn=null){
  const m=country.m,st=m.st||16,sc=SCALES[m.sc]||SCALES.maj,n=sc.length,rng=rngOf(hashStr(country.c+'song'));
  const pr=m.pr||[0,3,4,0];
  const deg=(d)=>{const o=Math.floor(d/n),i=((d%n)+n)%n;return sc[i]+12*o;};
  const PB=n<=5?[[2,3,0,0],[4,2,3,3],[2,0,3,3],[0,4,2,3]]:[[3,4,0,0],[5,3,4,4],[3,0,4,4],[5,4,3,4],[0,5,3,4]];
  const prB=PB[Math.floor(rng()*PB.length)],CT=n<=5?[0,2,3]:[0,2,4];
  const chA=[0,1,2,3,0,1,2,3].map(i=>pr[i]),chB=[0,1,2,3,0,1,2,3].map(i=>prB[i]),chC=[pr[0],pr[0],pr[2],pr[2],pr[0],pr[0],pr[3],pr[3]];
  const thA=mkTheme(rng,st,n,chA,false),thB=mkTheme(rng,st,n,chB,true);
  // arrangement
  const SEC=[['I',4,chA],['A',8,chA],['B',8,chB],['A',8,chA],['C',8,chC],['B',8,chB],['F',8,chA]],bars=[];
  for(const [sec,len,chs] of SEC)for(let b=0;b<len;b++)bars.push({sec,bi:b,ch:chs[b%8],last:b===len-1});
  // arpège « puce » et ostinato
  const arp=st===16?[0,1,2,3,2,1,0,1,2,3,2,1,0,1,2,3]:[0,1,2,3,2,1,0,1,2,3,2,1];
  const tr=[0,2,-2,3,0,-3,2,5][place%8];
  return {c:country.c,st,sc,n,deg,pr,m,CT,thA,thB,bars,intro:4,arp,sig:sigOf(country),k:(m.k||52)+tr,night:!!(scn&&scn.n),fest:!!(scn&&scn.f),typ:scn?scn.t:'',pl:place};
}
function barOf(s,bar){return bar<s.intro?s.bars[bar]:s.bars[s.intro+(bar-s.intro)%(s.bars.length-s.intro)];}
function lead(name,t,midi,len,v){inst(name,t,midi+12*(IREG[name]||0),len,v);}
function playStep(s,i,bar,t){
  const m=s.m,root=s.k,D=barOf(s,bar),chordDeg=D.ch,sec=D.sec,bi=D.bi,q=s.st/4,sd=stepDur(),G2=s.sig;
  let L=AU.layers;if(i%q===0)AU.beat++;
  if(i===0&&AU.norm!==(NORM[s.c]||1)){AU.norm=NORM[s.c]||1;AU.music.gain.setTargetAtTime(AU.musicVol*.55*AU.norm,t,.4);}
  const quiet=sec==='I'&&bi<2,brk=sec==='C',fill=D.last&&i>=s.st*3/4;
  // couleurs du lieu
  if(!quiet){if(s.fest&&L>=1){if(i%q===(q/2|0))drum('c','x',t);if(i%2===0)drum('cg',i%4?'s':'o',t);}
    if((s.typ==='beach'||s.typ==='island')&&!s.night&&L>=1)drum('sh',i%2?'x':'X',t);
    if(s.typ==='city'&&L>=1&&i%2===0&&!brk)drum('h','x',t);}
  if(bi===0&&i===0&&bar>0&&sec!=='C'&&!s.night)drum('o','x',t);
  if(fill&&!quiet){drum(i%2?'tk':'dj',i%2?'u':'t',t);if(i===s.st-1)drum('o','x',t);}
  // percussions du style
  if(m.dr)for(const k in m.dr){
    const kick=k==='k'||k==='bg'||k==='st'||k==='lg';
    if(quiet&&kick)continue;if(brk&&(k==='h'||k==='o'||k==='c'||k==='s')&&bi<4)continue;
    if(k==='lg'){const ch=patAt(m.dr.lg,s,bar,i);if(ch!=='.'&&L>=1)inst('log',t,root-12+s.deg(chordDeg+ +ch),.4);continue;}
    if(L<1&&!kick&&k!=='dj'&&k!=='tb'&&k!=='db'&&k!=='qr')continue;
    if(s.night&&(k==='h'||k==='o'||k==='sh'||k==='cb'))continue;
    const ch=patAt(m.dr[k],s,bar,i);if(ch!=='.'){drum(k,ch,t);if(k==='k'||k==='bg'||k==='st'||(k==='dj'&&ch==='b')||(k==='db'&&ch==='D')||(k==='tb'&&ch==='D'))AU.lastKick=t;}
  }
  // percussion culte en plus (shekere, sistre, ravanne, tama…)
  if(G2.pc&&L>=2&&(sec==='B'||sec==='C'||sec==='F')&&!(m.dr&&m.dr[G2.pc])){const p=PP[G2.pc][s.st],ch=p[i%p.length];if(ch!=='.')drum(G2.pc,ch,t);}
  // bourdon
  if(m.dn&&i===0&&L>=1)osc(t,mf(root-12+AU.pitch),sd*s.st,{type:'sawtooth',g:.035,a:.1,s:.9,lp:700,r:.1});
  // basse
  if(m.bs&&L>=1&&!quiet){const p=m.bs[1],ch=patAt(p,s,bar,i);if(ch!=='.'&&ch!=='-'){let len=1;while(len<8&&patAt(p,s,bar,i+len)==='-')len++;inst(m.bs[0],t,root-12+12*(m.bs[2]||0)+s.deg(chordDeg+ +ch),sd*len*1.6);}}
  // ostinato / arpège sur l'instrument culte
  if(L>=2||quiet){
    if(m.os){const ch=patAt(m.os[1],s,bar,i);if(ch!=='.')lead(G2.arp,t,root+12*(m.os[2]||0)+s.deg(chordDeg+ +ch),sd*2,quiet?.75:.8);}
    else if(sec!=='A'||!m.ch){const a=s.arp[i%s.arp.length],on=s.st===16?i%2===0:true;if(on&&(sec==='I'||sec==='B'||sec==='C'||sec==='F'))lead(G2.arp,t,root+12+s.deg(chordDeg+(a<3?s.CT[a]:s.n)),sd*2,.55);}
    // arpège rapide façon NES dans les ponts
    if((sec==='B'||sec==='F')&&!s.night&&L>=2){const a=s.arp[i%s.arp.length];inst('chip',t,root+24+s.deg(chordDeg+(a<3?s.CT[a]:s.n)),sd,.8);}
  }
  // accords
  if(m.ch&&L>=2&&!quiet&&sec!=='C'){const [nm,mode,pos]=m.ch,ch=pos[i%pos.length];if(ch==='x'){const d=mode==='pad'?sd*s.st*.95:sd*1.5,v=mode==='pad'?.5:.55;for(const o of [0,2,4,m.sc==='dor'||m.sc==='mix'?6:7])inst(nm,t,root+s.deg(chordDeg+o),d,v);}}
  if(L<3)return;
  // mélodie : thème A (lead), thème B (contre-chant), final harmonisé, pont en appel / réponse
  const note=(th,b)=>th[b%8][i];
  if(sec==='A'||sec==='F'){const nt=note(s.thA,bi);if(nt){lead(G2.ld,t,root+12+s.deg(nt.d),sd*nt.len*.95,.9);if(sec==='F')lead(G2.ct,t,root+12+s.deg(nt.d-2),sd*nt.len*.95,.5);}}
  else if(sec==='B'){const nt=note(s.thB,bi);if(nt)lead(G2.ct,t,root+12+s.deg(nt.d),sd*nt.len*.95,.9);if(i===0&&bi%2===0)lead(G2.ld,t,root+12+s.deg(chordDeg+s.CT[2]),sd*s.st*1.8,.35);}
  else if(sec==='C'&&bi>=2){const call=bi%2===0,nt=note(s.thA,call?0:1);if(nt){if(call)lead(G2.ld,t,root+12+s.deg(nt.d),sd*nt.len*.95,.85);else inst(G2.ct==='voice'?'voiceo':G2.ct,t,root+12+12*(IREG[G2.ct]||0)+s.deg(nt.d+(bi>5?2:0)),sd*nt.len*.95,.8);}}
  else if(sec==='I'&&bi===3&&i>=s.st/2){const nt=note(s.thA,0);if(nt&&i>=s.st*3/4)lead(G2.ld,t,root+12+s.deg(nt.d),sd*nt.len*.9,.6);}
  // chœur qui répond, dans le final
  if(sec==='F'&&bi%4===3&&(i===0||i===q||i===q*2)){const vw=['voice','voiceo','voicee'][(bi>>2)%3];inst(vw,t,root+12+s.deg(chordDeg+[s.CT[2],s.CT[1],0][i/q|0]),sd*q*.9,.45);}
}

// ---------- musique de l'amulette MAMA AFRIKA : thème rapide, joyeux, façon « étoile » ----------
function starStyle(){const base=buildStyle(G&&G.co||COUNTRIES[0],0,null),st=16;
  const row=seq=>{const r=new Array(st).fill(null);for(const [i,d,len] of seq)r[i]={d,len};return r;};
  const A1=row([[0,7,2],[2,7,2],[4,9,2],[6,7,1],[7,9,1],[8,11,3],[12,9,2],[14,7,2]]),A2=row([[0,8,2],[2,8,2],[4,10,2],[6,8,1],[7,10,1],[8,12,3],[12,10,2],[14,11,2]]);
  const B1=row([[0,11,1],[1,11,1],[2,12,2],[4,11,1],[5,9,1],[6,7,2],[8,9,1],[9,9,1],[10,11,2],[12,14,4]]),B2=row([[0,12,1],[1,12,1],[2,11,2],[4,9,1],[5,8,1],[6,7,2],[8,4,2],[10,5,2],[12,7,4]]);
  const m={b:176,st,sc:'maj',k:52,pr:[0,3,4,3],dr:{k:'x...x...x...x...',s:'....x.......x..x',h:'xxxxxxxxxxxxxxxx',cg:'..s.o...s.o.s.o.',sh:'x.x.x.x.x.x.x.x.'},bs:['synthb','0.0.4.07..0.4.75',0]};
  const sc=SCALES.maj,n=sc.length,deg=d=>{const o=Math.floor(d/n),i=((d%n)+n)%n;return sc[i]+12*o;};
  const ch=[0,3,4,3,0,3,4,4],bars=[];
  for(let b=0;b<4;b++)bars.push({sec:'F',bi:b,ch:ch[b],last:b===3});for(let b=0;b<4;b++)bars.push({sec:'B',bi:b,ch:ch[b+4],last:b===3});
  return {...base,c:'star',m,st,sc,n,deg,CT:[0,2,4],thA:[A1,A2,A1,A2,A1,A2,A1,A2],thB:[B1,B2,B1,B2,B1,B2,B1,B2],bars,intro:0,sig:{ld:'chip',ct:'whistle',arp:'sebene',pc:'sk'},k:52,night:false,fest:true,typ:'city'};}
function auStar(on){if(!AU.ctx)return;try{if(on){if(AU.star)return;AU.star=1;if(AU.fileGain)try{AU.fileGain.gain.setTargetAtTime(.15,AU.ctx.currentTime,.2);}catch(e){}AU.preStar=AU.next||AU.style;AU.next=null;AU.style=starStyle();AU.step=0;AU.bar=0;}
  else{if(!AU.star)return;AU.star=0;const s=AU.preStar;AU.preStar=null;if(AU.fileSrc){AU.style=null;AU.next=null;try{AU.fileGain.gain.setTargetAtTime(1,AU.ctx.currentTime,.2);}catch(e){}}else if(s){AU.style=s;AU.step=0;AU.bar=0;}}}catch(e){if(typeof telErr==='function')telErr(e,'auStar');}}

// ===================== MUSIQUE PAR LIEU =====================
// 1) Dans un même pays, certains lieux ont une autre musique : le Sahara algérien sonne touareg, la côte kényane sonne taarab…
//    (on emprunte le style d'un autre pays : code pays → style à utiliser)
const MUSIC_PLACE={
 dz:{'Tassili n’Ajjer':'shr','Taghit':'shr'},ly:{'Ghadamès':'shr','Akakus':'shr','Lacs d’Ubari':'shr'},ma:{'Merzouga':'shr'},
 eg:{'Abou Simbel':'sd'},td:{'Tibesti':'shr','Ennedi':'shr','Djourab':'shr'},ml:{'Tombouctou':'ne','Gao':'ne'},
 sn:{'Cap Skirring':'gm','Sine-Saloum':'gm'},ke:{'Lamu':'tz','Mombasa':'tz','Diani':'tz','Masai Mara':'msi','Amboseli':'msi'},
 tz:{'Serengeti':'msi','Ngorongoro':'msi'},mr:{},
};
function placeStyleCo(co,place){const m=MUSIC_PLACE[co.c],z=co.ch&&co.ch[place],k=m&&z&&m[z.p0||z.p];return k?BY[k]||null:null;}

// 2) Vraies musiques (fichiers) : déposer un .m4a / .mp3 dans public/music/ et le déclarer dans public/music/manifest.json
//    clés : "sn/Dakar" (un lieu, nom français) > "sn" (tout le pays) > "region/O" (toute une région). Sinon : musique 8-bit du jeu.
let MUSIC_FILES={};
try{fetch('music/manifest.json',{cache:'no-cache'}).then(r=>r.ok?r.json():{}).then(j=>{MUSIC_FILES=(j&&j.pistes)||{};}).catch(()=>{});}catch(e){}
function musicFileFor(co,place){if(!co)return null;const z=co.ch&&co.ch[place],nm=z&&(z.p0||z.p);
  return MUSIC_FILES[co.c+'/'+nm]||MUSIC_FILES[co.c]||MUSIC_FILES['region/'+co.r]||null;}
const FILEBUF=new Map();
function auFileStop(){const c=AU.ctx;if(!c||!AU.fileSrc)return;const g=AU.fileGain,s=AU.fileSrc,t=c.currentTime;
  try{g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(g.gain.value,t);g.gain.linearRampToValueAtTime(0,t+.6);s.stop(t+.7);}catch(e){}AU.fileSrc=null;AU.fileGain=null;}
function auFile(url,fallback){const c=AU.ctx;if(!c)return;if(AU.fileUrl===url&&AU.fileSrc)return;AU.fileUrl=url;
  const go=buf=>{if(AU.fileUrl!==url)return;auFileStop();AU.style=null;AU.next=null;const g=c.createGain(),src=c.createBufferSource(),t=c.currentTime;
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(AU.star?.15:1,t+.8);src.buffer=buf;src.loop=true;src.connect(g);g.connect(AU.music);src.start();AU.fileSrc=src;AU.fileGain=g;};
  if(FILEBUF.has(url))return go(FILEBUF.get(url));
  fetch('music/'+url).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer();}).then(a=>c.decodeAudioData(a)).then(b=>{FILEBUF.set(url,b);go(b);})
    .catch(()=>{if(AU.fileUrl===url){AU.fileUrl=null;MUSIC_FILES=Object.fromEntries(Object.entries(MUSIC_FILES).filter(([k,v])=>v!==url));if(fallback)fallback();}});}
function musicFiles(o){if(o)MUSIC_FILES=o;return MUSIC_FILES;}
