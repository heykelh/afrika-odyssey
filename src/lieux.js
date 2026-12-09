// ===================== LIEUX DÉTAILLÉS — à enrichir au fur et à mesure =====================
// Ce fichier sert à AJOUTER des villes / lieux réels, ou à RETOUCHER un lieu existant, sans toucher au moteur.
//
// Ajouter un lieu : une ligne dans LIEUX['code pays'] :
//   { ville, p: 'nom du lieu', t: 'type de décor', mon: [['forme', 'étiquette affichée'], …],
//     txt: 'texte FR', en: ['nom EN', 'texte EN'], o: 'options', sty: 'style de rue' }
//   - t   : city, souk, medina, village, river, beach, island, desert, oasis, forest, falls, mountain, highland, lake, wetland, savanna
//   - mon : formes dessinées en fond (voir MON dans world.js et decor.js : poterie, jarre, sidiachour, oued, kasbahsea, marina, darseb…)
//   - o   : 'n' = nuit, 's' = coucher de soleil, 'f' = fête, 'a=camel,flamingo' = animaux du décor
//   - sty : style de rue (voir STYLES dans decor.js : sbs, nabeul, oued, hammamet, yasmine, plage…)
// Retoucher un lieu existant : LIEUX_FIX['code pays']['nom actuel du lieu'] = { champs à remplacer }.
// Les étiquettes de monuments en anglais vont dans MON_EN_PLUS.

const LIEUX={
 tn:[
  {ville:'Nabeul',p:'Nabeul · rue des potiers',t:'souk',sty:'nabeul',mon:[['poterie','Rue des potiers'],['jarre','La Jarre de Nabeul']],
   txt:'Nabeul, capitale de la poterie : des rues entières de jarres et de plats peints en bleu, vert et jaune. Le potier tourne l’argile devant toi.',
   en:['Nabeul · potters’ street','Nabeul, capital of pottery: whole streets of jars and plates painted blue, green and yellow. The potter shapes the clay right in front of you.']},
  {ville:'Nabeul',p:'Nabeul · oued Souhil',t:'oasis',sty:'oued',mon:[['oued','Oued Souhil']],o:'a=goat',
   txt:'L’oued Souhil traverse Nabeul jusqu’à la mer : un lit de sable et de galets, souvent à sec, entre roseaux, eucalyptus et vieux pont de pierre.',
   en:['Nabeul · Oued Souhil','The Oued Souhil crosses Nabeul down to the sea: a bed of sand and pebbles, often dry, between reeds, eucalyptus trees and an old stone bridge.']},
  {ville:'Nabeul',p:'Nabeul · la plage',t:'beach',sty:'plage',mon:[['marina','Port de pêche'],['jarre','La Jarre de Nabeul']],
   txt:'La grande plage de sable fin de Nabeul, au cœur du cap Bon. Les barques des pêcheurs rentrent au port.',
   en:['Nabeul · the beach','Nabeul’s long fine-sand beach, in the heart of Cap Bon. The fishing boats head back to the harbour.']},
  {ville:'Nabeul',p:'Nabeul · mosquée Sidi Achour',t:'medina',sty:'nabeul',mon:[['sidiachour','Mosquée Sidi Achour']],o:'s',
   txt:'La mosquée de Sidi Achour, au cœur de Nabeul : murs blancs, portes vertes et minaret carré. Ça sent la fleur d’oranger.',
   en:['Nabeul · Sidi Achour Mosque','The Sidi Achour Mosque, in the heart of Nabeul: white walls, green doors and a square minaret. It smells of orange blossom.']},
  {ville:'Hammamet',p:'Hammamet · la médina',t:'medina',sty:'hammamet',mon:[['kasbahsea','Kasbah de Hammamet']],
   txt:'La médina de Hammamet et ses remparts dorés plantés dans la mer. Dans les ruelles blanches aux portes bleues, ça sent le jasmin.',
   en:['Hammamet · the medina','Hammamet’s medina and its golden ramparts standing in the sea. In the white alleys with blue doors, it smells of jasmine.']},
  {ville:'Hammamet',p:'Hammamet · Yasmine',t:'beach',sty:'yasmine',mon:[['marina','Marina de Yasmine'],['kasbahsea','Medina Mediterranea']],
   txt:'Yasmine Hammamet : la marina, les voiliers, la grande plage et la médina neuve aux remparts de conte.',
   en:['Hammamet · Yasmine','Yasmine Hammamet: the marina, the sailing boats, the long beach and the new medina with fairy-tale ramparts.']},
  {ville:'Hammamet',p:'Hammamet · Dar Sébastien',t:'village',sty:'hammamet',mon:[['darseb','Centre culturel international']],o:'s f',
   txt:'La villa Dar Sébastien et son théâtre en plein air : chaque été, le Festival international de Hammamet y fait la fête.',
   en:['Hammamet · Dar Sebastian','Villa Dar Sebastian and its open-air theatre: every summer, the Hammamet International Festival celebrates here.']}
 ]
};
const LIEUX_FIX={
 tn:{'Sidi Bou Saïd':{sty:'sbs',t:'beach',mon:[['bluevillage','Sidi Bou Saïd'],['sbscafe','Café des Délices']],
   txt:'Sidi Bou Saïd, perché sur la falaise : maisons blanches, portes et moucharabiehs bleus, bougainvilliers. On dirait Santorin, face à la mer !'}}
};
const LIEUX_FIX_EN={tn:{'Sidi Bou Saïd':'Sidi Bou Said, perched on the cliff: white houses, blue doors and mashrabiya, bougainvillea. It looks like Santorini, facing the sea!'}};
const MON_EN_PLUS={'Rue des potiers':'Potters’ street','La Jarre de Nabeul':'The Nabeul Jar','Oued Souhil':'Oued Souhil','Port de pêche':'Fishing harbour','Mosquée Sidi Achour':'Sidi Achour Mosque',
 'Kasbah de Hammamet':'Hammamet Kasbah','Marina de Yasmine':'Yasmine Marina','Medina Mediterranea':'Medina Mediterranea','Centre culturel international':'International Cultural Centre','Café des Délices':'Café des Délices'};

(function applyLieux(){
  const opt=o=>({n:/\bn\b/.test(o||''),s:/\bs\b/.test(o||''),f:/\bf\b/.test(o||''),a:((o||'').match(/a=([\w,]+)/)||[,''])[1].split(',').filter(Boolean)});
  for(const cc in LIEUX_FIX){const co=BY[cc];if(!co)continue;for(const name in LIEUX_FIX[cc]){const h=co.ch.find(x=>x.p===name||x.p0===name);if(!h)continue;Object.assign(h,LIEUX_FIX[cc][name]);
    if(LANG==='en'&&LIEUX_FIX_EN[cc]&&LIEUX_FIX_EN[cc][name])h.txt=LIEUX_FIX_EN[cc][name];}}
  for(const cc in LIEUX){const co=BY[cc];if(!co)continue;
    for(const L of LIEUX[cc]){const en=LANG==='en'&&L.en;co.ch.push({t:L.t,p:en?L.en[0]:L.p,p0:L.p,ville:L.ville,mon:L.mon,txt:en?L.en[1]:L.txt,sty:L.sty,...opt(L.o)});}}
  if(typeof MON_EN_EXACT==='object')Object.assign(MON_EN_EXACT,MON_EN_PLUS);
})();
