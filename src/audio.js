// ===================== AUDIO (Web Audio, tout synthétisé) =====================
const SCALES={min:[0,2,3,5,7,8,10],maj:[0,2,4,5,7,9,11],pmin:[0,3,5,7,10],pmaj:[0,2,4,7,9],hij:[0,1,4,5,7,8,10],phr:[0,1,3,5,7,8,10],dor:[0,2,3,5,7,9,10],mix:[0,2,4,5,7,9,10],tizm:[0,2,3,7,8]};
function rngOf(seed){let s=seed>>>0;return()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};}
function hashStr(s){let h=2166136261;for(const ch of s){h^=ch.charCodeAt(0);h=Math.imul(h,16777619);}return h>>>0;}

const AU={ctx:null,on:false,musicVol:.7,sfxVol:.8,style:null,next:null,step:0,bar:0,nt:0,timer:null,tempoMul:1,pitch:0,layers:4,muted:false,beat:0,lastKick:0};
function auInit(){
  if(AU.ctx)return;
  const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
  const ctx=new C();AU.ctx=ctx;
  AU.comp=ctx.createDynamicsCompressor();AU.comp.threshold.value=-14;AU.comp.ratio.value=4;AU.comp.connect(ctx.destination);
  AU.master=ctx.createGain();AU.master.gain.value=AU.muted?0:1;AU.master.connect(AU.comp);
  AU.lp=ctx.createBiquadFilter();AU.lp.type='lowpass';AU.lp.frequency.value=18000;AU.lp.connect(AU.master);
  AU.music=ctx.createGain();AU.music.gain.value=AU.musicVol*.55;AU.music.connect(AU.lp);
  AU.sfx=ctx.createGain();AU.sfx.gain.value=AU.sfxVol*.5;AU.sfx.connect(AU.master);
  // réverb
  const len=ctx.sampleRate*1.6,ir=ctx.createBuffer(2,len,ctx.sampleRate);
  for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.6);}
  AU.rev=ctx.createConvolver();AU.rev.buffer=ir;AU.revG=ctx.createGain();AU.revG.gain.value=.22;AU.rev.connect(AU.revG);AU.revG.connect(AU.lp);
  const nb=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;AU.noise=nb;
  AU.amb=ctx.createBufferSource();AU.amb.buffer=nb;AU.amb.loop=true;AU.ambF=ctx.createBiquadFilter();AU.ambG=ctx.createGain();AU.ambG.gain.value=0;AU.amb.connect(AU.ambF);AU.ambF.connect(AU.ambG);AU.ambG.connect(AU.master);AU.amb.start();
  const ws=ctx.createWaveShaper(),cur=new Float32Array(256);for(let i=0;i<256;i++){const x=i/128-1;cur[i]=Math.tanh(x*3);}ws.curve=cur;AU.sat=ws;ws.connect(AU.music);
}
function auResume(){auInit();if(AU.ctx&&AU.ctx.state!=='running')AU.ctx.resume().catch(()=>{});}
function auSetVol(){if(!AU.ctx)return;AU.music.gain.value=AU.musicVol*.55*(AU.norm||1);AU.sfx.gain.value=AU.sfxVol*.5;AU.master.gain.value=AU.muted?0:1;}
const mf=m=>440*Math.pow(2,(m-69)/12);

// ---------- briques de synthèse ----------
function osc(t,f,dur,o={}){if(!AU.ctx||AU.ctx.state!=='running'||(AU.voices||0)>MAXV*2)return; // contexte en pause (iPhone avant le 1er toucher, appli en arrière-plan) : on ne crée rien
  const c=AU.ctx,g=c.createGain(),os=c.createOscillator(),ty=o.type||'sine';if(ty[0]==='p')os.setPeriodicWave(pulseWave(ty==='p12'?.125:ty==='p25'?.25:.5));else os.type=ty;
  if(o.sl){os.frequency.setValueAtTime(f*o.sl,t);os.frequency.exponentialRampToValueAtTime(f,t+.045);}else os.frequency.setValueAtTime(f,t);
  if(o.f2)os.frequency.exponentialRampToValueAtTime(Math.max(20,o.f2),t+(o.ft||dur));
  if(o.det)os.detune.value=o.det;
  let node=os;const all=[os,g];AU.voices=(AU.voices||0)+1;
  if(o.vib){const l=c.createOscillator(),lg=c.createGain();l.frequency.value=o.vib;lg.gain.value=f*(o.vd||.012);l.connect(lg);lg.connect(os.frequency);l.start(t);l.stop(t+dur+.3);all.push(l,lg);}
  if(o.lp||o.bp||o.hp){const fl=c.createBiquadFilter();fl.type=o.lp?'lowpass':o.bp?'bandpass':'highpass';const fv=o.lp||o.bp||o.hp;fl.frequency.setValueAtTime(fv,t);if(o.fe)fl.frequency.exponentialRampToValueAtTime(Math.max(60,o.fe),t+(o.fet||dur));fl.Q.value=o.q||1;node.connect(fl);node=fl;all.push(fl);}
  const a=o.a||.004,gv=o.g||.2,sus=o.s||0;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(gv,t+a);
  if(sus>0){g.gain.setValueAtTime(gv*sus,t+Math.max(a,dur-.02));}
  g.gain.exponentialRampToValueAtTime(.0008,t+dur+(o.r||.04));
  node.connect(g);g.connect(o.dest||AU.music);if(o.rv)g.connect(AU.rev);if(o.ec){const eg=c.createGain();eg.gain.value=o.ec;g.connect(eg);eg.connect(echoBus());all.push(eg);}
  // libère tous les nœuds à la fin de la note (évite la saturation audio sur iPhone / Safari)
  os.onended=()=>{AU.voices--;for(const n of all)try{n.disconnect();}catch(e){}};
  os.start(t);os.stop(t+dur+(o.r||.04)+.05);
}
function nz(t,dur,o={}){if(!AU.ctx||AU.ctx.state!=='running'||(AU.voices||0)>MAXV*2)return;
  const c=AU.ctx,s=c.createBufferSource();s.buffer=AU.noise;s.playbackRate.value=o.rate||1;
  const fl=c.createBiquadFilter();fl.type=o.type||'bandpass';fl.frequency.value=o.f||3000;fl.Q.value=o.q||1;
  const g=c.createGain();g.gain.setValueAtTime(o.g||.2,t);g.gain.exponentialRampToValueAtTime(.0008,t+dur);
  s.connect(fl);fl.connect(g);g.connect(o.dest||AU.music);if(o.rv)g.connect(AU.rev);
  AU.voices=(AU.voices||0)+1;s.onended=()=>{AU.voices--;try{s.disconnect();fl.disconnect();g.disconnect();}catch(e){}};
  s.start(t,Math.random()*.5);s.stop(t+dur+.02);
}
// ---------- instruments mélodiques ----------
const MAXV=/iPhone|iPad|iPod|Macintosh.*Mobile/.test(navigator.userAgent)||(navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform))?70:140;
function inst(name,t,m,dur,v=1){if((AU.voices||0)>MAXV){AU.dropped=(AU.dropped||0)+1;return;}
  const f=mf(m+AU.pitch);dur=Math.max(.05,dur);
  if(sigInst(name,t,f,dur,v,m))return;
  switch(name){
    case 'kora':osc(t,f,.9,{type:'triangle',g:.22*v,lp:3200,rv:1});osc(t,f*2,.35,{g:.06*v});break;
    case 'harp':osc(t,f,1.1,{type:'triangle',g:.22*v,lp:2400,rv:1});osc(t,f*2.01,.25,{g:.04*v});break;
    case 'balafon':osc(t,f,.32,{g:.32*v,rv:1});osc(t,f*3.9,.07,{g:.08*v});osc(t,f*1.004,.12,{type:'square',g:.025*v,lp:1500});break;
    case 'mbira':osc(t,f,1.1,{g:.24*v,rv:1});osc(t,f*5.1,.18,{g:.05*v});osc(t,f*1.01,.2,{type:'square',g:.012*v,lp:2500});break;
    case 'oud':osc(t,f*.97,.55,{type:'sawtooth',f2:f,ft:.04,g:.15*v,lp:2200,fe:700,fet:.4,rv:1});break;
    case 'qanun':osc(t,f,.5,{type:'sawtooth',g:.09*v,lp:4200,fe:1200,fet:.3,rv:1});osc(t,f,.4,{type:'triangle',g:.1*v});break;
    case 'krar':osc(t,f,.7,{type:'triangle',g:.18*v,rv:1});osc(t,f,.35,{type:'sawtooth',g:.05*v,lp:3000,fe:900});break;
    case 'banjo':osc(t,f,.28,{type:'square',g:.11*v,lp:2600,fe:900,fet:.2,rv:1});break;
    case 'guitar':osc(t,f,.45,{type:'sawtooth',g:.12*v,lp:2400,fe:700,fet:.35,rv:1});osc(t,f,.3,{type:'triangle',g:.08*v});break;
    case 'eguitar':osc(t,f,.32,{type:'square',g:.08*v,lp:3600,fe:1400,fet:.25,rv:1});osc(t,f*2,.2,{type:'sawtooth',g:.04*v,lp:4000});break;
    case 'ney':osc(t,f,dur,{g:.16*v,a:.05,s:.8,vib:5,vd:.01,rv:1,r:.12});nz(t,dur*.6,{f:f*2,q:6,g:.02*v});break;
    case 'accord':osc(t,f,dur,{type:'sawtooth',det:-7,g:.07*v,a:.02,s:.85,bp:1400,q:.7,r:.06});osc(t,f,dur,{type:'sawtooth',det:7,g:.07*v,a:.02,s:.85,bp:1400,q:.7,r:.06});osc(t,f*2,dur,{type:'square',g:.025*v,a:.02,s:.8,lp:2000,r:.06});break;
    case 'bagpipe':osc(t,f,dur,{type:'sawtooth',g:.1*v,a:.015,s:.9,bp:1600,q:1.6,vib:6,vd:.006,r:.05});osc(t,f,dur,{type:'square',g:.04*v,a:.015,s:.9,lp:2500,r:.05});break;
    case 'horn':osc(t,f,dur,{type:'sawtooth',g:.12*v,a:.03,s:.7,lp:800,fe:2600,fet:.08,r:.08,rv:1});osc(t,f*1.003,dur,{type:'sawtooth',g:.07*v,a:.03,s:.7,lp:1800,r:.08});break;
    case 'sax':osc(t,f,dur,{type:'square',g:.1*v,a:.03,s:.8,lp:1700,vib:5,vd:.01,r:.08,rv:1});break;
    case 'synth':osc(t,f,dur,{type:'square',det:-8,g:.07*v,s:.7,lp:3200,r:.05,rv:1});osc(t,f,dur,{type:'sawtooth',det:8,g:.05*v,s:.7,lp:2800,r:.05});break;
    case 'piano':osc(t,f,.9,{type:'triangle',g:.18*v,rv:1});osc(t,f*2,.4,{g:.06*v});break;
    case 'organ':for(const [h,gg] of [[1,.08],[2,.05],[3,.03]])osc(t,f*h,dur,{g:gg*v,a:.01,s:.9,r:.05,rv:h===1});break;
    case 'bowed':osc(t,f,dur,{type:'sawtooth',g:.1*v,a:.09,s:.85,lp:2300,vib:5.5,vd:.012,r:.15,rv:1});break;
    case 'voice':case 'voiceo':case 'voicee':for(const fr of (name==='voiceo'?[450,800]:name==='voicee'?[380,2100]:[700,1150]))osc(t,f,dur,{type:'sawtooth',g:.22*v,a:.06,s:.8,bp:fr,q:5,vib:5,vd:.012,r:.15,rv:1});osc(t,f,dur,{g:.05*v,a:.06,s:.8,r:.15});break;
    case 'vibes':osc(t,f,1.2,{g:.18*v,vib:6,vd:.004,rv:1});osc(t,f*4,.25,{g:.04*v});break;
    // basses
    case 'sub':osc(t,f,Math.min(dur,.9),{g:.42*v,s:.6,r:.08});osc(t,f*2,Math.min(dur,.3),{type:'triangle',g:.06*v});break;
    case 'pluck':osc(t,f,.38,{type:'triangle',g:.38*v});osc(t,f,.25,{type:'sawtooth',g:.1*v,lp:900,fe:250});break;
    case 'fat':osc(t,f,Math.min(dur,.45),{type:'sawtooth',g:.24*v,lp:1100,fe:300,fet:.2,q:4,s:.4});osc(t,f,Math.min(dur,.45),{g:.25*v,s:.5});break;
    case 'guembri':osc(t,f,.45,{type:'triangle',g:.42*v});osc(t,f,.3,{type:'square',g:.08*v,lp:700,fe:200});nz(t,.03,{f:1200,g:.06*v});break;
    case 'upright':osc(t,f,.5,{g:.38*v});osc(t,f,.35,{type:'triangle',g:.14*v,lp:900});break;
    case 'synthb':osc(t,f,Math.min(dur,.5),{type:'square',g:.18*v,lp:600,fe:250,s:.5});osc(t,f/2,Math.min(dur,.5),{g:.2*v,s:.5});break;
    case 'log':{const c=AU.ctx,o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.setValueAtTime(f*1.6,t);o.frequency.exponentialRampToValueAtTime(f,t+.03);g.gain.setValueAtTime(.55*v,t);g.gain.exponentialRampToValueAtTime(.001,t+.4);o.connect(g);g.connect(AU.sat);o.start(t);o.stop(t+.45);}break;
  }
}
// ---------- percussions ----------
function drum(k,ch,t){if((AU.voices||0)>MAXV+20){AU.dropped=(AU.dropped||0)+1;return;}
  const A=ch===ch.toUpperCase()&&ch!=='.'&&/[A-Z]/.test(ch)?1.3:1;
  switch(k){
    case 'k':osc(t,150,.22,{f2:45,ft:.12,g:.85*A});break;
    case 's':nz(t,.14,{type:'highpass',f:1500,g:.28*A});osc(t,190,.07,{type:'triangle',g:.12});break;
    case 'h':nz(t,.035,{type:'highpass',f:7500,g:.12*A});break;
    case 'o':nz(t,.2,{type:'highpass',f:7000,g:.1});break;
    case 'sh':nz(t,.05,{f:6500,q:1.2,g:.1*A});break;
    case 'c':for(let i=0;i<3;i++)nz(t+i*.009,.05+i*.03,{f:1500,q:1.4,g:.22*A,rv:i==2});break;
    case 'r':osc(t,1700,.025,{type:'square',g:.06*A,bp:1700});nz(t,.02,{f:4000,g:.1});break;
    case 'cl':osc(t,2500,.035,{g:.18*A});break;
    case 'cb':osc(t,560,.2,{type:'square',g:.05,bp:800,q:3});osc(t,845,.2,{type:'square',g:.04,bp:800,q:3});break;
    case 'bl':osc(t,ch==='X'?1350:1100,.18,{type:'square',g:.05*A,bp:1300,q:4});osc(t,ch==='X'?2050:1650,.1,{g:.04});break;
    case 'dj':if(ch==='b')osc(t,85,.25,{f2:60,ft:.15,g:.55});else if(ch==='t'){osc(t,230,.12,{f2:200,g:.25});nz(t,.04,{f:1500,g:.06});}else{nz(t,.07,{f:2600,q:1.5,g:.32});osc(t,420,.04,{g:.1});}break;
    case 'tk':if(ch==='u')osc(t,170,.2,{f2:330,ft:.12,g:.32});else if(ch==='d')osc(t,330,.2,{f2:150,ft:.15,g:.32});else osc(t,220,.15,{g:.3});break;
    case 'db':if(ch==='D')osc(t,105,.25,{f2:80,g:.45});else if(ch==='T'){nz(t,.05,{type:'highpass',f:3000,g:.2});osc(t,900,.04,{g:.08});}else nz(t,.03,{type:'highpass',f:3500,g:.1});break;
    case 'qr':nz(t,.05,{f:4800,q:3,g:.22*A});nz(t+.018,.05,{f:5200,q:3,g:.16});break;
    case 'tb':if(ch==='D'){osc(t,90,.3,{f2:70,g:.4});nz(t,.15,{f:1000,q:.8,g:.08});}else nz(t,.06,{f:2200,q:1.2,g:.15});break;
    case 'bg':osc(t,72,.5,{f2:48,ft:.3,g:.75*A});nz(t,.12,{type:'lowpass',f:500,g:.18*A});break;
    case 'fr':nz(t,.06,{f:5200,q:2.2,g:.1*A});break;
    case 'st':osc(t,60,.22,{f2:40,g:.6*A});nz(t,.1,{type:'lowpass',f:300,g:.25});break;
    case 'cg':if(ch==='o')osc(t,330,.15,{f2:300,g:.25});else{nz(t,.04,{f:3000,g:.18});osc(t,500,.04,{g:.1});}break;
    case 'sk':nz(t,ch==='X'?.12:.08,{f:5200,q:.9,g:.13*A});break;
    case 'sis':for(let i=0;i<3;i++)nz(t+i*.012,.1,{f:7800+i*500,q:7,g:.07*A});break;
    case 'rav':if(ch==='X'){osc(t,110,.28,{f2:78,g:.42});nz(t,.08,{f:900,g:.1});}else nz(t,.06,{f:1900,q:1,g:.16*A});break;
    case 'sb':nz(t,.06,{f:3200,q:2,g:.24*A});osc(t,ch==='X'?720:600,.05,{g:.12*A});break;
  }
}
function auPlay(country,immediate,place=0,scn=null){
  auInit();if(!AU.ctx)return;
  const file=musicFileFor(country,place);
  if(file){if(scn)auAmb(scn);if(AU.star){AU.preStar=null;}auFile(file,()=>auPlay(country,immediate,place,scn));return;}
  if(AU.fileSrc){auFileStop();AU.fileUrl=null;immediate=true;}
  const s=buildStyle(placeStyleCo(country,place)||country,place,scn);if(scn)auAmb(scn);echoBus();AU.echoD.delayTime.setValueAtTime(Math.min(.9,60/s.m.b*.75),AU.ctx.currentTime);
  if(AU.star){AU.preStar=s;return;}
  if(!AU.style||immediate){AU.style=s;AU.step=0;AU.bar=0;AU.nt=AU.ctx.currentTime+.06;}
  else AU.next=s;
  if(!AU.timer)AU.timer=setInterval(auTick,25);
}
function auStop(){if(AU.timer){clearInterval(AU.timer);AU.timer=null;}AU.style=null;AU.next=null;}
function stepDur(){const s=AU.style;return 60/(s.m.b*AU.tempoMul)/(s.st/4);}
function auTick(){
  if(!AU.ctx||AU.ctx.state!=='running')return;ambTick();if(!AU.style)return;
  while(AU.nt<AU.ctx.currentTime+.12){
    const s=AU.style;let t=AU.nt;
    if(s.m.sw&&AU.step%2)t+=s.m.sw*stepDur()*.33;
    playStep(s,AU.step,AU.bar,t);
    AU.nt+=stepDur();AU.step++;
    if(AU.step>=s.st){AU.step=0;AU.bar++;if(AU.next){AU.style=AU.next;AU.next=null;AU.bar=0;}}
  }
}
function patAt(p,s,bar,i){return p[(bar*s.st+i)%p.length];}
// ---------- effets « slowed » / « sped up » ----------
let fxTimer=null;
function auMood(kind,ms){
  if(!AU.ctx)return;const t=AU.ctx.currentTime;
  AU.lp.frequency.cancelScheduledValues(t);
  if(kind==='slowed'){AU.tempoMul=.78;AU.pitch=-3;AU.lp.frequency.setTargetAtTime(900,t,.05);}
  else if(kind==='sped'){AU.tempoMul=1.14;AU.pitch=2;AU.lp.frequency.setTargetAtTime(18000,t,.05);}
  else if(kind==='slowmo'){AU.tempoMul=.86;AU.pitch=-1;AU.lp.frequency.setTargetAtTime(5000,t,.1);}
  else {AU.tempoMul=1;AU.pitch=0;AU.lp.frequency.setTargetAtTime(18000,t,.1);}
  if(AU.fileSrc)try{AU.fileSrc.playbackRate.setTargetAtTime(1+(AU.tempoMul-1)*.5,t,.1);}catch(e){}
  clearTimeout(fxTimer);if(ms)fxTimer=setTimeout(()=>auMood(typeof speedMood==='function'?speedMood():'normal'),ms);
}
// ---------- bruitages ----------
function sfx(n){
  if(!AU.ctx||AU.ctx.state!=='running')return;const t=AU.ctx.currentTime,D=AU.sfx;
  const o=(f,d,x={})=>osc(t+(x.dt||0),f,d,{...x,dest:D});
  switch(n){
    case 'jump':o(330,.12,{type:'square',f2:660,ft:.1,g:.08,lp:2000});break;
    case 'jump2':o(500,.12,{type:'square',f2:990,ft:.1,g:.07,lp:2500});break;
    case 'coin':o(1320,.07,{type:'square',g:.05,lp:4000});o(1760,.12,{type:'square',g:.05,lp:4000,dt:.05});break;
    case 'item':[0,4,7,12,16].forEach((s,i)=>o(mf(72+s),.25,{type:'triangle',g:.14,dt:i*.07}));break;
    case 'power':[0,7,12,19].forEach((s,i)=>o(mf(67+s),.18,{type:'square',g:.06,lp:3000,dt:i*.05}));break;
    case 'hit':o(180,.3,{type:'sawtooth',f2:60,g:.2,lp:900});nz(t,.2,{type:'lowpass',f:600,g:.3,dest:D});break;
    case 'goat':o(480,.45,{type:'sawtooth',vib:14,vd:.05,g:.06,bp:1100,q:3});break;
    case 'switch':nz(t,.6,{f:800,q:.5,g:.15,dest:D});o(200,.6,{type:'sawtooth',f2:1600,ft:.55,g:.06,lp:3000});break;
    case 'stamp':o(90,.2,{f2:50,g:.5});nz(t,.12,{type:'lowpass',f:800,g:.3,dest:D});break;
    case 'win':[0,4,7,12,7,12,16,19].forEach((s,i)=>o(mf(67+s),.2,{type:'triangle',g:.13,dt:i*.09}));break;
    case 'lose':[7,4,0,-5].forEach((s,i)=>o(mf(64+s),.3,{type:'triangle',g:.12,dt:i*.16}));break;
    case 'click':o(900,.04,{type:'square',g:.04,lp:3000});break;
    case '1up':[64,67,76,72,74,79].forEach((m,i)=>o(mf(m),.1,{type:'square',g:.07,lp:4000,dt:i*.07}));break;
    case 'honk':o(420,.12,{type:'square',g:.07,lp:1800});o(420,.14,{type:'square',g:.07,lp:1800,dt:.17});break;
    case 'zone':[60,64,67,72].forEach((m,i)=>o(mf(m),.12,{type:'triangle',g:.08,dt:i*.06}));break;
    case 'snap':nz(t,.05,{f:2500,q:2,g:.35,dest:D});o(160,.08,{type:'square',g:.08,lp:800});break;
    case 'click':for(let i=0;i<4;i++)nz(t+i*.05,.02,{f:4200,q:4,g:.25,dest:D});break;
    case 'cluck':[0,.12,.22].forEach(d=>o(620,.06,{type:'sawtooth',f2:420,g:.07,bp:900,q:3,dt:d}));break;
    case 'thunder':nz(t,1.6,{type:'lowpass',f:220,g:.6,dest:D});nz(t,.18,{type:'highpass',f:1200,g:.18,dest:D});o(55,1.2,{type:'sawtooth',f2:35,g:.12,lp:200});break;
    case 'roar':o(140,.9,{type:'sawtooth',f2:90,g:.2,lp:700,vib:28,vd:.12});nz(t,.8,{type:'lowpass',f:700,g:.22,dest:D});break;
    case 'boss':[0,3,6,9,12,15].forEach((s,i)=>o(mf(52+s),.16,{type:'square',g:.09,lp:1800,dt:i*.08}));o(mf(40),.8,{type:'sawtooth',g:.12,lp:600,dt:.5});break;
    case 'bosshit':o(300,.2,{type:'square',f2:90,g:.16,lp:1600});o(600,.1,{type:'square',f2:200,g:.08,dt:.05});nz(t,.12,{type:'lowpass',f:1400,g:.25,dest:D});break;
    case 'gong':o(196,2.2,{type:'triangle',g:.18,vib:3,vd:.02});o(293,1.6,{type:'sine',g:.08});nz(t,.08,{f:2200,g:.15,dest:D});break;
    case 'fanfare':[0,0,0,4,7,7,4,7,12].forEach((s,i)=>o(mf(67+s),i===8?.6:.12,{type:'square',g:.08,lp:3200,dt:[0,.1,.2,.3,.45,.6,.7,.8,.95][i]}));break;
    case 'warp':o(180,.75,{type:'square',f2:1400,ft:.7,g:.07,lp:2600,vib:30,vd:.04});o(90,.75,{type:'sawtooth',f2:700,ft:.7,g:.06,lp:1200});nz(t,.75,{type:'bandpass',f:900,q:1.2,g:.18,dest:D,rate:1.6});[0,4,7,12,16,19,24].forEach((s,i)=>o(mf(76+s),.08,{type:'triangle',g:.06,dt:.25+i*.06}));break;
    case 'warpout':o(1600,.5,{type:'square',f2:200,ft:.45,g:.05,lp:3000});[24,19,16,12,7,12,19,24].forEach((s,i)=>o(mf(72+s),.1,{type:'triangle',g:.08,dt:i*.05}));nz(t,.35,{type:'highpass',f:3000,g:.12,dest:D});setTimeout(()=>sfx('cheer'),300);break;
    case 'trumpet':o(330,.7,{type:'sawtooth',f2:520,ft:.2,g:.14,lp:2200,vib:22,vd:.05});o(660,.5,{type:'square',f2:900,g:.05,lp:3000,dt:.05});break;
    case 'portal':[0,7,12,16,19,24].forEach((s,i)=>o(mf(72+s),.35,{type:'triangle',g:.04,dt:i*.05,vib:8,vd:.03}));nz(t,.6,{type:'bandpass',f:2400,q:2,g:.05,dest:D});break;
    case 'grunt':o(95,.35,{type:'sawtooth',f2:70,g:.18,lp:500,vib:20,vd:.08});nz(t,.3,{type:'lowpass',f:400,g:.15,dest:D});break;
    case 'screech':o(1600,.5,{type:'sawtooth',f2:900,g:.06,bp:1500,q:4,vib:18,vd:.03});break;
    case 'squeak':o(3200,.08,{f2:4200,g:.08});o(3600,.06,{g:.06,dt:.1});break;
    case 'hiss':nz(t,.6,{type:'highpass',f:5000,g:.2,dest:D});break;
    case 'buzz':o(180,.4,{type:'sawtooth',g:.05,bp:600,q:3,vib:40,vd:.04});break;
    case 'squawk':o(900,.18,{type:'sawtooth',f2:1400,g:.08,bp:1300,q:2});o(1300,.15,{type:'sawtooth',f2:800,g:.07,bp:1300,q:2,dt:.18});break;
    case 'cry':o(1300,.35,{type:'sawtooth',f2:800,g:.06,bp:1200,q:3});o(1200,.3,{type:'sawtooth',f2:750,g:.05,bp:1200,q:3,dt:.4});break;
    case 'neigh':o(700,.7,{type:'sawtooth',f2:400,g:.07,bp:900,q:2,vib:12,vd:.08});break;
    case 'tweet':[0,.09,.18].forEach(d=>o(3000,.06,{f2:4200,g:.06,dt:d}));break;
    case 'stomp':o(220,.12,{type:'square',f2:80,g:.16,lp:1500});nz(t,.06,{f:800,g:.2,dest:D});break;
    case 'bump':o(120,.08,{type:'square',g:.16,lp:900});break;
    case 'blockcoin':o(988,.06,{type:'square',g:.07,lp:4000});o(1319,.25,{type:'square',g:.07,lp:4000,dt:.06});break;
    case 'powup':[0,4,7,12,16,19,24].forEach((s,i)=>o(mf(60+s),.08,{type:'square',g:.06,lp:3500,dt:i*.04}));break;
    case 'checkpoint':[67,71,74,79].forEach((m,i)=>o(mf(m),.14,{type:'triangle',g:.12,dt:i*.08}));break;
    case 'blip':o(1100+Math.random()*300,.025,{type:'square',g:.03,lp:3000});break;
    case 'splash':nz(t,.5,{type:'lowpass',f:1400,g:.35,dest:D});o(400,.3,{f2:120,g:.1});break;
    case 'door':[72,76,79,84,88].forEach((m,i)=>o(mf(m),.12,{type:'square',g:.06,lp:3000,dt:i*.06}));nz(t,.4,{f:900,g:.08,dest:D});break;
    case 'step':nz(t,.03,{type:'lowpass',f:AU.stepF||900,g:.08,dest:D});break;
    case 'cheer':nz(t,1.1,{f:1600,q:.6,g:.12,dest:D,rate:.9});break;
    case 'whistle':o(2300,.35,{vib:16,vd:.05,g:.05});break;
    case 'dodge':o(880,.06,{type:'triangle',g:.06});break;
  }
}

// ---------- ambiances par décor ----------
const AMB={desert:{f:['bandpass',500,.8],g:.05,lfo:[.15,.6],shots:{}},oasis:{f:['bandpass',600,.8],g:.04,lfo:[.15,.5],shots:{birds:.08}},
 beach:{f:['lowpass',650,.7],g:.07,lfo:[.12,.9],shots:{gull:.15}},island:{f:['lowpass',650,.7],g:.07,lfo:[.1,.9],shots:{gull:.15,birds:.1}},
 lake:{f:['lowpass',900,.7],g:.025,lfo:[.2,.5],shots:{frog:.2,birds:.1}},river:{f:['lowpass',900,.7],g:.03,lfo:[.25,.4],shots:{frog:.25,birds:.1}},wetland:{f:['lowpass',800,.7],g:.02,lfo:[.2,.3],shots:{frog:.4}},
 falls:{f:['lowpass',2500,.6],g:.09,lfo:[0,0],shots:{birds:.1}},forest:{f:['highpass',4000,.7],g:.012,lfo:[.3,.4],shots:{birds:.6,monkey:.06}},
 savanna:{f:['bandpass',350,.8],g:.025,lfo:[.1,.5],shots:{birds:.15,roar:.025}},village:{f:['bandpass',380,.8],g:.02,lfo:[.1,.5],shots:{birds:.15,rooster:.04}},
 mountain:{f:['bandpass',700,.8],g:.045,lfo:[.2,.7],shots:{bell:.2}},highland:{f:['bandpass',650,.8],g:.03,lfo:[.15,.5],shots:{bell:.15,birds:.15}},
 city:{f:['lowpass',260,.7],g:.05,lfo:[.05,.3],shots:{horn:.12}},souk:{f:['bandpass',1100,1.2],g:.03,lfo:[5,.35],shots:{call:.15}},medina:{f:['bandpass',1100,1.2],g:.025,lfo:[5,.3],shots:{call:.1}}};
AU.ambCfg=null;
function auAmb(scn){const c=AMB[scn.t]||AMB.savanna;AU.ambCfg={...c,shots:{...c.shots},night:scn.n,fest:scn.f};if(scn.n){AU.ambCfg.shots.crickets=1;delete AU.ambCfg.shots.birds;}if(scn.f){AU.ambCfg.shots.cheer=.12;AU.ambCfg.shots.whistle=.15;}
  if(!AU.ctx)return;const f=AU.ambF,t=AU.ctx.currentTime;f.type=c.f[0];f.frequency.setTargetAtTime(c.f[1],t,.2);f.Q.value=c.f[2];}
function ambTick(){
  const c=AU.ambCfg;if(!c||!AU.ctx)return;const t=AU.ctx.currentTime,v=AU.sfxVol*(AU.muted?0:1);
  const l=c.lfo[0]?1-c.lfo[1]*(.5+.5*Math.sin(t*c.lfo[0]*Math.PI*2)):1;AU.ambG.gain.setTargetAtTime(c.g*l*v*1.6,t,.08);
  for(const k in c.shots)if(Math.random()<c.shots[k]*.025)ambShot(k,t+.02);
}
function ambShot(k,t){const D=AU.sfx,o=(f,d,x={})=>osc(t+(x.dt||0),f,d,{...x,dest:D}),g=.6;
  switch(k){
    case 'birds':{const b=2400+Math.random()*1800;for(let i=0;i<2+Math.random()*3;i++)o(b,.05,{f2:b*1.4,g:.035*g,dt:i*.08});break;}
    case 'gull':o(1300,.3,{type:'sawtooth',f2:800,g:.035*g,bp:1200,q:3});o(1250,.25,{type:'sawtooth',f2:760,g:.03*g,bp:1200,q:3,dt:.32});break;
    case 'frog':for(let i=0;i<3;i++)o(115,.05,{type:'square',g:.05*g,lp:600,dt:i*.09});break;
    case 'monkey':for(let i=0;i<4;i++)o(700+i*150,.08,{type:'sawtooth',g:.03*g,bp:1000,q:2,dt:i*.1});break;
    case 'roar':o(85,1.1,{type:'sawtooth',f2:60,g:.06*g,lp:300,vib:9,vd:.1});break;
    case 'rooster':[0,.12,.28].forEach((d,i)=>o([700,900,820][i],.14,{type:'sawtooth',g:.035*g,bp:1100,q:3,dt:d}));break;
    case 'bell':o(1900,.6,{g:.03*g});o(2860,.4,{g:.02*g});break;
    case 'horn':o(380,.14,{type:'square',g:.03*g,lp:1500});o(380,.18,{type:'square',g:.03*g,lp:1500,dt:.2});break;
    case 'call':inst(Math.random()<.5?'voice':'voiceo',t,60+Math.floor(Math.random()*7),.35,.35);break;
    case 'crickets':for(let i=0;i<5;i++)o(4600,.012,{g:.025*g,dt:i*.03});break;
    case 'cheer':nz(t,1.1,{f:1600,q:.6,g:.05*g,dest:D,rate:.9});break;
    case 'whistle':o(2300,.3,{vib:16,vd:.05,g:.025*g});break;
  }}
// petite signature musicale à l’arrivée dans un pays
function auStinger(co){if(!AU.ctx||AU.ctx.state!=='running')return;const s=buildStyle(co,0),t=AU.ctx.currentTime+.05,ins=sigOf(co).ld;[0,2,4,7].forEach((d,i)=>inst(ins,t+i*.09,s.k+12+s.deg(d),.18,.7));}
