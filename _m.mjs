import { chromium } from '@playwright/test';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
const p=await (await b.newContext({viewport:{width:1280,height:720}})).newPage();
await p.goto('http://localhost:4174/');await p.waitForFunction(()=>window.__AO&&__AO.COUNTRIES.length>70);
console.log(await p.evaluate(()=>{const A=__AO;A.SAVE.tutoRun=1;A.startGame();A.G.ready=0;A.paused=true;A.G.lives=9;
 const T=(f)=>{const t0=performance.now();for(let i=0;i<300;i++){A.update(1/60);f();}return ((performance.now()-t0)/300).toFixed(2);};
 const full=T(()=>A.render());const q=T(()=>{});return {full,updateOnly:q};}));
await b.close();
