// ===================== PUBLICITÉS (appli Android uniquement, jamais sur le site) =====================
// Règles choisies pour ne pas dégoûter les joueurs :
//  • pub RÉCOMPENSÉE, toujours au choix : « Plus de vie ? Regarde une pub = 1 vie et tu continues » (une fois par partie) ;
//  • pub plein écran : au plus 1 game over sur 3, jamais pendant les 3 premières parties, jamais pendant le jeu ;
//  • aucune pub pour les joueurs Premium (le Passeport Premium = « sans pub » + pays Premium).
// AVANT LA MISE EN PROD : remplace les identifiants de TEST ci-dessous par les tiens (AdMob → Applications → Blocs d'annonces),
// et mets ADS.test à false. Le même identifiant d'application va dans android/app/src/main/AndroidManifest.xml.
const ADS={test:true,
  reward:'ca-app-pub-3940256099942544/5224354917',   // identifiant de TEST Google (bloc « récompensé »)
  inter:'ca-app-pub-3940256099942544/1033173712'};   // identifiant de TEST Google (bloc « interstitiel »)
let ADS_READY=false,ADS_BUSY=false;
function admob(){const P=isNative()&&window.Capacitor&&window.Capacitor.Plugins;return P?P.AdMob:null;}
function adsOn(){return !!admob()&&!isPremium();}
async function adsInit(){const A=admob();if(!A||ADS_READY)return;
  try{await A.initialize({initializeForTesting:ADS.test});
    // consentement RGPD (Europe) : formulaire officiel Google (UMP), affiché seulement si la loi l'exige
    try{const ci=await A.requestConsentInfo();if(ci&&ci.isConsentFormAvailable&&ci.status==='REQUIRED')await A.showConsentForm();}catch(e){}
    ADS_READY=true;}catch(e){}}
async function adReward(){const A=admob();if(!A||ADS_BUSY)return false;ADS_BUSY=true;
  try{await adsInit();await A.prepareRewardVideoAd({adId:ADS.reward,isTesting:ADS.test});const r=await A.showRewardVideoAd();return !!r;}catch(e){return false;}finally{ADS_BUSY=false;}}
async function adInter(){const A=admob();if(!adsOn()||ADS_BUSY)return;ADS_BUSY=true;
  try{await adsInit();await A.prepareInterstitial({adId:ADS.inter,isTesting:ADS.test});await A.showInterstitial();}catch(e){}finally{ADS_BUSY=false;}}
// après un game over : une pub plein écran au plus 1 fois sur 3, pas avant la 4e partie
function adAfterRun(){if(!adsOn())return;const n=SAVE.runs|0;if(n<4||n%3)return;setTimeout(adInter,900);}

// ---------- « Plus de vie ! Continuer ? » ----------
function canContinue(){return adsOn()&&!G.usedCont&&G.mode==='run';}
function offerContinue(){G.dying={t:0,ph:'cont'};const box=document.createElement('div');box.id='contBox';
  box.innerHTML=`<div class="contIn"><div class="lbl">${tr('PLUS DE VIE !')}</div><button class="btn" id="contYes">${tr('▶ REGARDER UNE PUB : +1 VIE')}</button><button class="btn ghost" id="contNo">${tr('NON MERCI')}</button><div class="small" id="contT"></div></div>`;
  document.body.appendChild(box);let left=8;const tick=setInterval(()=>{left--;const t=$('contT');if(t)t.textContent=left+' s';if(left<=0)done(false);},1000);
  const done=async yes=>{clearInterval(tick);if(!$('contBox'))return;box.remove();
    if(yes){const ok=await adReward();if(ok){G.usedCont=1;G.lives=1;blackScreen(false);return;}}
    G.dying=null;endRun();};
  $('contYes').onclick=()=>{sfx('click');done(true);};$('contNo').onclick=()=>{sfx('click');done(false);};}
