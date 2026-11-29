// ===================== PLATEFORME : WEB (PWA) ET ANDROID (CAPACITOR) =====================
const CAP=window.Capacitor,NATIVE=!!(CAP&&CAP.isNativePlatform&&CAP.isNativePlatform());
if(NATIVE){
  // Pas d'achats intégrés dans la v1 Android : on masque l'aperçu de la boutique.
  document.querySelectorAll('[data-go="shop"]').forEach(b=>b.style.display='none');
  document.documentElement.classList.add('native');
  const AppP=CAP.Plugins&&CAP.Plugins.App;
  if(AppP){
    // Bouton retour Android : pause en jeu, retour au menu ailleurs, quitter depuis le menu.
    AppP.addListener('backButton',()=>{
      if(SCREEN==='play'&&G&&!G.ended){togglePause();return;}
      if(SCREEN==='pause'){togglePause();return;}
      if(SCREEN==='detail'){show('map');return;}
      if(SCREEN!=='title'){paused=false;if(!G||G.mode!=='demo')goDemo();show('title');return;}
      AppP.exitApp();
    });
    AppP.addListener('pause',()=>{flushTime();persist();if(SCREEN==='play'&&!paused&&G&&!G.ended)togglePause();if(AU.ctx&&AU.ctx.state==='running')AU.ctx.suspend();});
    AppP.addListener('resume',()=>{if(SCREEN!=='pause')auResume();});
  }
}else if('serviceWorker' in navigator&&location.protocol==='https:'){
  addEventListener('load',()=>{navigator.serviceWorker.register('sw.js').catch(()=>{});});
}
