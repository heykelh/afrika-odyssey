// Outils communs aux tests du jeu : ouverture d'une page partagée, garde-fou d'erreurs, simulateur accéléré + bots.
import { expect } from '@playwright/test';

// Script injecté dans la page avant le jeu : hasard reproductible (graine) + simulateur rapide.
const PAGE_LIB = `
(()=>{
  let s=(window.__SEED=Number(new URLSearchParams(location.search).get('seed')||0))>>>0;
  if(s){Math.random=function(){s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
  window.__H={
    reseed(n){s=n>>>0;},
    ready(){const A=__AO;return !!(A&&A.COUNTRIES&&A.COUNTRIES.length>70);},
    startRun(){const A=__AO;A.SAVE.tutoRun=1;A.SAVE.tutoAdv=1;if(A.G)A.G.ended=true;A.startGame();A.G.ready=0;A.G.dying=null;return true;},
    startAdv(){const A=__AO;A.SAVE.tutoAdv=1;if(A.G)A.G.ended=true;A.startAdv();return true;},
    // invariants du jeu : rien d'infini ni de NaN, compteurs dans leurs bornes
    check(){const G=__AO.G,bad=[];if(!G)return ['pas de partie'];
      for(const k of ['score','cauris','dist','t'])if(G[k]!=null&&!Number.isFinite(G[k]))bad.push(k+'='+G[k]);
      if(G.p){for(const k of ['x','y','vy'])if(G.p[k]!=null&&!Number.isFinite(G.p[k]))bad.push('p.'+k+'='+G.p[k]);}
      if(G.lives<0||G.lives>9)bad.push('lives='+G.lives);if(G.cauris<0)bad.push('cauris<0');
      if(G.ents&&G.ents.length>800)bad.push('ents='+G.ents.length);if(G.parts&&G.parts.length>2500)bad.push('parts='+G.parts.length);
      if(G.plan){for(let i=1;i<G.plan.length;i++)if(Math.abs(G.plan[i].start-G.plan[i-1].end)>1)bad.push('plan discontinu');}
      return bad;},
    // simulation accélérée : la vraie boucle est mise en pause, on appelle update() nous-mêmes
    sim(sec,o={}){const A=__AO,dt=1/30,n=Math.round(sec/dt);let G=A.G;const was=A.paused;A.paused=true;const st={steps:0,jumps:0,bad:[],countries:new Set()};
      for(let i=0;i<n;i++){G=A.G;if(!G||G.ended)break;if(o.god){G.lives=9;if(G.dying){G.dying=null;A.respawn(false);}}if(o.nopow){G.ents=G.ents.filter(e=>e.type!=='pow');G.cmile=1e9;G.nextEv=G.t+99;G.ev=null;G.rb=null;}
        if(o.bot==='smart'&&G.mode!=='adv'){const p=G.p;for(const e of G.ents){if(e.dead)continue;const sx=e.x-G.dist;if((e.type==='obst'||e.type==='bird')&&sx>A.PX+8&&sx<A.PX+62&&p.ground){A.INPUT.jump=true;st.jumps++;break;}}}
        else if(o.bot==='random'){const r=Math.random();if(r<.04)A.INPUT.jump=true;else if(r<.06)A.INPUT.down=true;if(G.mode==='adv'){A.INPUT.right=Math.random()<.85;A.INPUT.left=!A.INPUT.right&&Math.random()<.3;A.INPUT.run=Math.random()<.5;A.INPUT.jumpHeld=Math.random()<.5;}}
        else if(o.bot==='adv'){A.INPUT.right=true;A.INPUT.run=true;if(Math.random()<.08){A.INPUT.jump=true;A.INPUT.jumpHeld=true;}}
        (G.mode==='adv'?A.updateAdv:A.update)(dt);st.steps++;
        if(o.render&&i%o.render===0)(G.mode==='adv'?A.renderAdv:A.render)();
        if(G.co)st.countries.add(G.co.c);
        if(i%30===0){const b=this.check();if(b.length){st.bad=b;break;}}}
      A.paused=was;G=A.G;return {steps:st.steps,jumps:st.jumps,bad:st.bad,countries:st.countries.size,score:G.score,cauris:G.cauris,lives:G.lives,ended:!!G.ended,dist:Math.round(G.dist||0)};}
  };
})();`;

export async function boot(browser, testInfo, { lang = 'fr', seed = 0 } = {}) {
  const u = testInfo.project.use || {};
  const ctx = await browser.newContext({ viewport: u.viewport, userAgent: u.userAgent, deviceScaleFactor: u.deviceScaleFactor, isMobile: u.isMobile, hasTouch: u.hasTouch, locale: lang === 'en' ? 'en-US' : 'fr-FR', baseURL: u.baseURL || 'http://localhost:4173' });
  await ctx.addInitScript({ content: PAGE_LIB });
  const page = await ctx.newPage();
  page.__errs = []; page.__telSeen = 0;
  page.on('pageerror', e => page.__errs.push(String(e.message)));
  page.on('console', m => { if (m.type() === 'error' && !/favicon|404|Failed to load resource|AudioContext|autoplay/i.test(m.text())) page.__errs.push('console: ' + m.text()); });
  await page.goto(`/?seed=${seed}`);
  await page.waitForFunction(() => window.__H && window.__H.ready(), null, { timeout: 30_000 });
  return page;
}

// aucune erreur de page, et aucune erreur attrapée par le journal de bord depuis le dernier contrôle
export async function guard(page, where = '') {
  const errs = page.__errs.splice(0);
  const tel = await page.evaluate(() => (window.__AO ? __AO.TEL.log.filter(e => e.type === 'error').map(e => `${e.where}: ${e.msg} ${(e.stack || '').slice(0, 160)} [${e.st ? e.st.co + ' ' + (e.st.pl || '') : ''}]`) : [])).catch(() => []);
  const fresh = tel.slice(page.__telSeen); page.__telSeen = tel.length;
  expect([...errs, ...fresh], `erreurs ${where}`).toEqual([]);
}
export const ev = (page, f, a) => page.evaluate(f, a);
