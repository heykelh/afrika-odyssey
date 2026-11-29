// ===================== LANGUES : FRANÇAIS / ENGLISH =====================
// Le jeu est écrit en français ; en anglais, tr() traduit chaque texte affiché (canvas et pages).
const LANG_KEY='afrikaOdyssey.lang';
const LANG=(()=>{try{const s=localStorage.getItem(LANG_KEY);if(s==='fr'||s==='en')return s;}catch(e){}const n=(navigator.languages&&navigator.languages[0])||navigator.language||'fr';return /^fr\b/i.test(n)?'fr':'en';})();
function setLang(l){try{localStorage.setItem(LANG_KEY,l);}catch(e){}location.reload();}
const UI_EN={
// --- écran titre, manette, menus
'55 pays + 20 pays bonus':'55 countries + 20 bonus lands','SON':'SOUND','GLISSE':'SLIDE','SELECT · SON':'SELECT · SOUND','SELECT · MUET':'SELECT · MUTED','MUET':'MUTED',
'ESPACE/↑ SAUT · ↓ GLISSE · P PAUSE · M SON':'SPACE/↑ JUMP · ↓ SLIDE · P PAUSE · M SOUND','← → MARCHER · MAJ COURIR · ESPACE SAUT · P PAUSE · M SON':'← → WALK · SHIFT RUN · SPACE JUMP · P PAUSE · M SOUND',
'START · PAUSE':'START · PAUSE','COURIR':'RUN','SAUT':'JUMP','55 PAYS + 20 PAYS BONUS · 600 LIEUX':'55 COUNTRIES + 20 BONUS LANDS · 600 PLACES','DEUX FAÇONS DE VOYAGER · JAMAIS DEUX FOIS LE MÊME':'TWO WAYS TO TRAVEL · NEVER THE SAME TRIP TWICE',
'course infinie de pays en pays':'endless run from country to country','▶ AVENTURE':'▶ ADVENTURE','plateforme · prends ton temps dans chaque pays':'platformer · take your time in every country',
'PASSEPORT':'PASSPORT','MON PERSO':'MY HERO','★ BOUTIQUE':'★ SHOP','STATS':'STATS','AIDE':'HELP','MON PERSONNAGE':'MY HERO','ESSAYER UNE TENUE':'TRY AN OUTFIT','TENUE DE BASE':'BASIC OUTFIT',
'★ ARMURE SOLAIRE':'★ SOLAR ARMOUR','🔒 ARMURE SOLAIRE':'🔒 SOLAR ARMOUR','ENLEVER L’ARMURE':'REMOVE ARMOUR','PRÉNOM':'NAME','PEAU':'SKIN','COIFFURE':'HAIRSTYLE','CHEVEUX':'HAIR','YEUX':'EYES','BARBE':'BEARD','T-SHIRT':'T-SHIRT','C’EST MOI !':'THAT’S ME!',
'STATISTIQUES':'STATISTICS','PAYS':'COUNTRY','RÉGION':'REGION','TEMPS':'TIME','VISITES':'VISITS','SOUVENIRS':'SOUVENIRS','LIEUX':'PLACES','COMMENT JOUER':'HOW TO PLAY','MODE RUNNER':'RUNNER MODE','MODE AVENTURE':'ADVENTURE MODE',
'MUSIQUE':'MUSIC','EFFETS':'EFFECTS','MISSIONS':'MISSIONS','▶ REPRENDRE':'▶ RESUME','QUITTER':'QUIT','PAUSE':'PAUSE','▶ REPARTIR':'▶ PLAY AGAIN','MENU':'MENU','FIN DU VOYAGE':'END OF THE JOURNEY','RETOUR AU PASSEPORT':'BACK TO PASSPORT',
'Zone de jeu':'Game area','Gauche':'Left','Droite':'Right','Glisser':'Slide','Courir':'Run','Sauter':'Jump','ENGLISH':'FRANÇAIS',
'Court':'Short','Afro':'Afro','Tresses':'Braids','Locks':'Locs','Chignon':'Bun','Crête':'Mohawk','Chauve':'Bald','Normal':'Normal','Joyeux':'Happy','Lunettes':'Glasses','Lunettes de soleil':'Sunglasses','Sans':'None','Barbe':'Beard',
'TENUE DE BASE · CHAQUE PAYS TE DONNE SA TENUE':'BASIC OUTFIT · EVERY COUNTRY GIVES YOU ITS OUTFIT','ARMURE DE GARDIEN SOLAIRE · PORTÉE DANS TOUS LES PAYS, TU PLANES EN GARDANT A':'SOLAR GUARDIAN ARMOUR · WORN IN EVERY COUNTRY, HOLD A TO GLIDE',
'VISITE SOLEYA (PAYS BONUS) POUR DEBLOQUER L’ARMURE':'VISIT SOLÉYA (BONUS LAND) TO UNLOCK THE ARMOUR',
'CAPITALE':'CAPITAL','BONJOUR':'HELLO','TENUE':'OUTFIT','SYMBOLE':'SYMBOL','??? LIEU À DÉCOUVRIR':'??? PLACE TO DISCOVER','Cours encore : ce lieu peut apparaître à tout moment.':'Keep running: this place can show up at any time.',
'TAMPONS':'STAMPS','RECORD':'BEST','CAURIS':'COWRIES','PARTIES':'GAMES','BOSS VAINCUS':'BOSSES BEATEN',
// --- aide
'— A / ESPACE : sauter (deux fois = double saut). B / ↓ : glisser, ou redescendre vite en l’air.':'— A / SPACE: jump (twice = double jump). B / ↓: slide, or drop fast in mid-air.',
'— ◀ ▶ / ← → : marcher. B / MAJ / X : courir. A / ESPACE : sauter (garde appuyé pour sauter plus haut). Écrase les animaux, cogne les blocs « ? », parle aux habitants, saute sur les 3 djembés musicaux, trouve le bloc secret. Chaque pays = 8 lieux à parcourir à ton rythme, avec drapeaux de contrôle, de jour, au coucher du soleil ou de nuit (suis les lanternes). Monte sur un dromadaire, un zèbre, une autruche ou un moto-taxi. Frappe le grand tam-tam pour lancer la fête du village. À la fin, un BOSS t’attend (chameau fou, roi lion, gorille, hippo, croco, crabe corsaire, vautour royal, masque géant, taxi fou, sphinx gardien, éléphant de guerre, grand buffle…) : saute-lui 3 fois sur la tête pour gagner son pouvoir (ailes, géant, invincible, super vitesse, pluie de cauris…). Puis choisis ton portail : deux pays au hasard. Pendant le niveau, cherche aussi les portails cachés, les BRIQUES DE VOYAGE (bloc ? à globe) et la BOUSSOLE MAGIQUE : elles ouvrent un portail vers un autre pays.':
 '— ◀ ▶ / ← →: walk. B / SHIFT / X: run. A / SPACE: jump (hold to jump higher). Stomp animals, bump the “?” blocks, talk to locals, bounce on the 3 musical djembes, find the secret block. Each country = 8 places to explore at your own pace, with checkpoints, by day, at sunset or at night (follow the lanterns). Ride a camel, a zebra, an ostrich or a moto-taxi. Hit the big tam-tam to start the village party. At the end, a BOSS awaits (crazy camel, lion king, gorilla, hippo, croc, pirate crab, royal vulture, giant mask, crazy taxi, sphinx guardian, war elephant, great buffalo…): jump on its head 3 times to win its power (wings, giant, invincible, super speed, cowrie rain…). Then pick your portal: two random countries. During the level, also look for hidden portals, TRAVEL BRICKS (globe “?” block) and the MAGIC COMPASS: they open a portal to another country.',
'La course ne s’arrête jamais : régulièrement, un PORTAIL vers un autre pays apparaît devant toi. SAUTE dedans pour t’y téléporter. Reste au sol, ou passe au-dessus avec un double saut, pour continuer dans le pays actuel (un autre portail viendra plus loin).':'The run never stops: every so often a PORTAL to another country appears ahead. JUMP into it to warp there. Stay on the ground, or clear it with a double jump, to keep running in the current country (another portal will come later).',
'Chaque pays a 8 lieux réels (Gizeh, Gorée, Kilimandjaro…) et 3 SOUVENIRS à trouver, affichés en haut de l’écran.':'Each country has 8 real places (Giza, Gorée, Kilimanjaro…) and 3 SOUVENIRS to find, shown at the top of the screen.',
'ÉVÉNEMENTS SURPRISES : DUEL CONTRE UN BOSS (saute-lui 3 fois dessus pour gagner un pouvoir spécial), la nuit qui tombe (cauris lumineux x2), saison des pluies et arc-en-ciel, danse des masques, jour de marché (attrape les fruits), pluie de cauris, grande migration (rebondis sur les zèbres), fête, harmattan, taxi-brousse, saut lunaire, chèvre géante, défi éclair, portail mystère.':'SURPRISE EVENTS: BOSS DUEL (jump on it 3 times to win a special power), nightfall (glowing cowries x2), rainy season and rainbow, mask dance, market day (catch the fruit), cowrie rain, great migration (bounce on the zebras), party, harmattan, bush taxi, moon jump, giant goat, flash challenge, mystery portal.',
'3 MISSIONS à la fois (barre du haut) : chacune réussie rapporte 2000 points et en débloque une nouvelle.':'3 MISSIONS at a time (top bar): each one completed gives 2000 points and unlocks a new one.',
'Le compteur de cauris (en haut) compte tout ce que tu ramasses. 100 cauris = 1 vie. Tous les 500 (500, 1000, 1500…) : un GROS BONUS (bouclier + aimant, score x2 + 5000 pts, invincible, ailes + 10 000 pts) et une vie. Combo de cauris sans être touché : multiplicateur jusqu’à x5, SPED UP à 30.':'The cowrie counter (top) counts everything you collect. 100 cowries = 1 life. Every 500 (500, 1000, 1500…): a BIG BONUS (shield + magnet, score x2 + 5000 pts, invincible, wings + 10,000 pts) and a life. Cowrie combo without getting hit: multiplier up to x5, SPED UP at 30.',
'Retombe sur un animal ou un tambour : SUPER REBOND. Un « ! » rouge annonce les animaux rapides.':'Land on an animal or a drum: SUPER BOUNCE. A red “!” warns of fast animals.',
'Le PASSEPORT garde tes tampons, les lieux découverts et les souvenirs. Les nouveaux pays sortent plus souvent tant que tu ne les as pas vus.':'The PASSPORT keeps your stamps, discovered places and souvenirs. New countries come up more often until you have seen them.',
'55 pays : les 54 États d’Afrique et La Réunion. Plus 20 PAYS BONUS : royaumes historiques (Kemet, Koush, Carthage, Aksoum, Ghana, Mali, Songhaï, Grand Zimbabwe, Kongo, Dahomey, Bénin-Edo, Ashanti, Kanem-Bornou, Kilwa, Zoulou), le pays massaï, le Sahara, royaumes de légende (Saba, Prêtre Jean) et Soléya, pays imaginaire créé pour le jeu : son boss est le griot-robot géant, et la première visite débloque l’ARMURE DE GARDIEN SOLAIRE (à enfiler dans MON PERSO, pour planer en gardant A appuyé). Les bannières des royaumes anciens sont imaginées. Musiques jouées par le jeu dans l’esprit des styles de chaque pays (pas des enregistrements).':
 '55 countries: the 54 African states and Réunion. Plus 20 BONUS LANDS: historic kingdoms (Kemet, Kush, Carthage, Aksum, Ghana, Mali, Songhai, Great Zimbabwe, Kongo, Dahomey, Benin-Edo, Ashanti, Kanem-Bornu, Kilwa, Zulu), Maasailand, the Sahara, legendary kingdoms (Sheba, Prester John) and Soléya, an imaginary land made for the game: its boss is the giant robot griot, and your first visit unlocks the SOLAR GUARDIAN ARMOUR (put it on in MY HERO, then hold A to glide). The banners of ancient kingdoms are imagined. Music is played by the game in the spirit of each country’s styles (not recordings).',
// --- boutique (web)
'Aperçu de l’offre : le paiement n’est pas encore branché. Dans cette version de test, tout est déjà débloqué.':'Offer preview: payment is not connected yet. In this test version, everything is already unlocked.',
'PASSEPORT OR · ACHAT UNIQUE':'GOLD PASSPORT · ONE-TIME PURCHASE','Les 55 pays et les 20 pays bonus dans la course (gratuit : 20 pays tirés au hasard), l’album complet des 600 lieux, le mode Aventure illimité':'All 55 countries and 20 bonus lands (free: 20 random countries), the full album of 600 places, unlimited Adventure mode',
'RADIO AFRIKA : le juke-box des 54 musiques, à écouter hors jeu':'RADIO AFRIKA: a jukebox of 54 tunes to listen to outside the game','Album de cartes postales pixel de chaque lieu visité, avec sa fiche':'Pixel postcard album of every place visited, with its card','Zéro publicité, pour toujours':'No ads, ever',
'TENUES DE FÊTE':'FESTIVAL OUTFITS','Une 2e tenue par pays, pour les grandes fêtes : Timkat, Durbar, Umhlanga, Tabaski, grand mariage…':'A 2nd outfit per country for big celebrations: Timkat, Durbar, Umhlanga, Tabaski, grand marriage…',
'MA FAMILLE':'MY FAMILY','Jusqu’à 4 personnages (toi, tes enfants, tes amis), chacun avec ses stats.':'Up to 4 heroes (you, your kids, your friends), each with their own stats.','FÊTES DU MOIS':'FESTIVAL OF THE MONTH',
'Un événement gratuit calé sur une vraie fête africaine, avec un objet à gagner.':'A free event based on a real African festival, with an item to win.','LICENCE':'LICENCE','ÉDITION ÉCOLE':'SCHOOL EDITION','Pour les classes : quiz après chaque pays, suivi des élèves, sans compte enfant.':'For classrooms: a quiz after each country, student tracking, no child accounts.',
// --- textes du jeu (canvas)
'NOUVEAU TAMPON !':'NEW STAMP!','PRET ?':'READY?','PARTEZ !':'GO!','SPED UP !':'SPED UP!','SLOWED + REVERB':'SLOWED + REVERB','1UP !':'1UP!','BOING':'BOING','MEGA BOING':'MEGA BOING','REBOND':'BOUNCE','POUF':'POOF','BAM':'BAM','MIAM':'YUM',
'BEEEEEE!':'BAAAAAH!','BEEE!':'BAAA!','POUET!':'HONK!','COT!':'CLUCK!','HAUT':'UP','OU BAS':'OR DOWN','PORTAIL !':'PORTAL!','TERMINUS !':'LAST STOP!','ARC-EN-CIEL !':'RAINBOW!','CONTROLE !':'CHECKPOINT!','BLOC SECRET !':'SECRET BLOCK!',
'BOUSSOLE MAGIQUE !':'MAGIC COMPASS!','MONTE !':'HOP ON!','TA MONTURE S\'ENFUIT !':'YOUR MOUNT RUNS OFF!','DJEMBES MUSICAUX ! +800':'MUSICAL DJEMBES! +800','FÊTE AU VILLAGE ! PLUIE DE CAURIS':'VILLAGE PARTY! COWRIE RAIN',
'LA NUIT TOMBE : SUIS LES LANTERNES':'NIGHT FALLS: FOLLOW THE LANTERNS','MONDE DE NUIT : SUIS LES LANTERNES':'NIGHT WORLD: FOLLOW THE LANTERNS','ARMURE SOLAIRE ! GARDE A POUR PLANER':'SOLAR ARMOUR! HOLD A TO GLIDE','EN ROUTE POUR':'NOW TRAVELLING TO',
'TELEPORTATION !':'TELEPORT!','AÏE !':'OUCH!','OUILLE !':'OW!','GRRR !':'GRRR!','PAS JUSTE !':'NOT FAIR!','K.O. !':'K.O.!','IL S\'ENFUIT ! LA PROCHAINE FOIS…':'IT RAN AWAY! NEXT TIME…','DÉFI RÉUSSI ! +1500 ET 1 VIE':'CHALLENGE DONE! +1500 AND 1 LIFE',
'Aïe, mon boubou !':'Ouch, my boubou!','Ouille !':'Ow!','Ma tenue !':'My outfit!','Mes cauris !':'My cowries!','Hé, la chèvre !':'Hey, goat!','Trop beau !':'So pretty!','Souvenir !':'Souvenir!','Dans la poche !':'In the bag!','Waouh !':'Wow!',
'Aimant':'Magnet','Bouclier':'Shield','Score x2':'Score x2','Ralenti':'Slow-mo','Vie +1':'Life +1','Fièvre du djembé':'Djembe fever','Ailes : sauts infinis':'Wings: endless jumps','Géant':'Giant','Super vitesse':'Super speed',
'Visite 5 pays':'Visit 5 countries','Visite 12 pays':'Visit 12 countries','Visite 25 pays':'Visit 25 countries','Ramasse 100 cauris':'Collect 100 cowries','Ramasse 250 cauris':'Collect 250 cowries','Rebondis 8 fois':'Bounce 8 times','Trouve 3 souvenirs':'Find 3 souvenirs',
'Vis 3 événements':'Live 3 events','Monte dans un taxi-brousse':'Ride a bush taxi','6 pays de suite sans être touché':'6 countries in a row without a hit','Passe un portail mystère':'Go through a mystery portal','Combo de 40 cauris':'40-cowrie combo','Rebondis sur 5 animaux':'Bounce on 5 animals',
'LA NUIT TOMBE : CAURIS LUMINEUX x2':'NIGHT FALLS: GLOWING COWRIES x2','SAISON DES PLUIES !':'RAINY SEASON!','DANSE DES MASQUES : REBONDIS !':'MASK DANCE: BOUNCE!','JOUR DE MARCHÉ : ATTRAPE LES FRUITS !':'MARKET DAY: CATCH THE FRUIT!',
'PLUIE DE CAURIS !':'COWRIE RAIN!','GRANDE MIGRATION ! REBONDIS !':'GREAT MIGRATION! BOUNCE!','C’EST LA FÊTE !':'PARTY TIME!','HARMATTAN ! CAURIS x2':'HARMATTAN! COWRIES x2','NOIX DE KOLA : SAUT LUNAIRE !':'KOLA NUT: MOON JUMP!',
'ATTENTION : CHÈVRE GÉANTE !':'WATCH OUT: GIANT GOAT!','DÉFI ÉCLAIR : 15 CAURIS EN 8 S':'FLASH CHALLENGE: 15 COWRIES IN 8 S','PORTAIL MYSTÈRE : HAUT OU BAS ?':'MYSTERY PORTAL: UP OR DOWN?','TAXI-BROUSSE':'BUSH TAXI','NAVETTE SOLAIRE':'SOLAR SHUTTLE',
'55 PAYS · 20 PAYS BONUS · 600 LIEUX':'55 COUNTRIES · 20 BONUS LANDS · 600 PLACES','HABITANT':'LOCAL',
// --- boss
'LE CHAMEAU FOU':'THE CRAZY CAMEL','LE ROI SCORPION':'THE SCORPION KING','LE ROI DE LA SAVANE':'THE SAVANNA KING','L\'AUTRUCHE ÉCLAIR':'THE LIGHTNING OSTRICH','LE GORILLE DES BRUMES':'THE MIST GORILLA','L\'HIPPO GROGNON':'THE GRUMPY HIPPO',
'LE GRAND CROCO':'THE BIG CROC','LE CRABE CORSAIRE':'THE PIRATE CRAB','LE VAUTOUR ROYAL':'THE ROYAL VULTURE','LE MASQUE GÉANT':'THE GIANT MASK','LE TAXI FOU':'THE CRAZY TAXI','LE GRIOT-ROBOT GÉANT':'THE GIANT ROBOT GRIOT','LE SPHINX GARDIEN':'THE SPHINX GUARDIAN',
'L\'ÉLÉPHANT DE GUERRE':'THE WAR ELEPHANT','LE GRAND BUFFLE':'THE GREAT BUFFALO','AILES DU DÉSERT':'DESERT WINGS','DARD DE FEU':'FIRE STINGER','CŒUR DE LION':'LIONHEART','PLUMES D\'AUTRUCHE':'OSTRICH FEATHERS','FORCE DU GORILLE':'GORILLA STRENGTH',
'PEAU D\'HIPPO':'HIPPO HIDE','DENT DU CROCO':'CROC TOOTH','PINCE D\'OR':'GOLDEN CLAW','AILES DU VAUTOUR':'VULTURE WINGS','MASQUE SACRÉ':'SACRED MASK','KLAXON D\'OR':'GOLDEN HORN','RÉACTEURS SOLAIRES':'SOLAR THRUSTERS','SAGESSE DU SPHINX':'SPHINX WISDOM',
'BOUCLIER D\'HANNIBAL':'HANNIBAL’S SHIELD','COURSE DU BUFFLE':'BUFFALO RUSH','SAUTS INFINIS 15 S':'ENDLESS JUMPS 15 S','INVINCIBLE 12 S':'INVINCIBLE 12 S','SUPER VITESSE 15 S':'SUPER SPEED 15 S','HÉROS GÉANT 12 S':'GIANT HERO 12 S','BOUCLIER + 2 VIES':'SHIELD + 2 LIVES',
'AIMANT GÉANT 20 S':'GIANT MAGNET 20 S','PLUIE DE 50 CAURIS':'RAIN OF 50 COWRIES','SCORE x2 30 S':'SCORE x2 30 S','SCORE x2 + AIMANT 20 S':'SCORE x2 + MAGNET 20 S',
// --- montures, régions
'DROMADAIRE':'CAMEL','ZÈBRE':'ZEBRA','AUTRUCHE':'OSTRICH','MOTO-TAXI':'MOTO-TAXI',
'Afrique du Nord':'North Africa','Afrique de l’Ouest':'West Africa','Afrique centrale':'Central Africa','Afrique de l’Est & Corne':'East Africa & Horn','Afrique australe':'Southern Africa','Océan Indien':'Indian Ocean','Pays bonus':'Bonus lands',
'Département français':'French overseas department',
'MODE AVENTURE · LIEU':'ADVENTURE MODE · PLACE','SOUVENIRS DU PAYS':'COUNTRY SOUVENIRS','DJEMBÉS':'DJEMBES','PAYS VISITÉS':'COUNTRIES VISITED','Bonus : ':'Bonus: ',
'CAR RAPIDE':'CAR RAPIDE','MINIBUS BLEU':'BLUE MINIBUS','CAR JAUNE':'YELLOW BUS','TAXI MINIBUS':'MINIBUS TAXI','GRAND TAXI':'GRAND TAXI','Chaque pays commence, à ta première visite, par son lieu le plus célèbre : les pyramides de Gizeh en Égypte, un SAFARI dans le Masai Mara au Kenya, les dunes du Grand Erg au Sahara… Si tu ne sautes pas dans le portail, tu files vers un autre lieu connu du même pays, avec son décor, ses animaux et sa musique. Jour, coucher de soleil et nuit alternent, avec la météo du lieu (pluie, brume, tempête de sable).':'On your first visit, each country starts at its most famous place: the Giza pyramids in Egypt, a SAFARI in the Maasai Mara in Kenya, the Grand Erg dunes in the Sahara… If you don’t jump into the portal, you head to another famous place in the same country, with its own scenery, animals and music. Day, sunset and night take turns, with the local weather (rain, mist, sandstorms).','TUTO':'TUTORIAL','DOUBLE SAUT = ON RESTE ICI':'DOUBLE JUMP = STAY HERE','COLLIER DE CAURIS : BOUCLIER + AIMANT':'COWRIE NECKLACE: SHIELD + MAGNET','TRÉSOR DU GRIOT : SCORE x2 + 5000 PTS':'GRIOT’S TREASURE: SCORE x2 + 5000 PTS','ROI DES CAURIS : AILES + 10000 PTS':'COWRIE KING: WINGS + 10000 PTS','MODE SAFARI ! OUVRE LES YEUX':'SAFARI MODE! EYES OPEN','AVENTURE':'ADVENTURE','OBJETS':'ITEMS','▶ C’EST PARTI !':'▶ LET’S GO!','SAUTE DEDANS POUR Y ALLER !':'JUMP IN TO GO THERE!','COLLIER DE CAURIS : BOUCLIER !':'COWRIE NECKLACE: SHIELD!','TRÉSOR DU GRIOT : AIMANT + SCORE x2':'GRIOT’S TREASURE: MAGNET + SCORE x2','TRANSE DU DJEMBÉ : INVINCIBLE !':'DJEMBE TRANCE: INVINCIBLE!','ROI DES CAURIS : AILES + 5000 PTS':'COWRIE KING: WINGS + 5000 PTS'
};
// Textes composés : [motif, remplacement] (le remplacement peut appeler tr() sur une partie)
const UI_RX=[
 [/^PAYS BONUS : (.+)$/,m=>'BONUS LAND: '+m[1]],[/^NOUVEAU LIEU : (.+)$/,m=>'NEW PLACE: '+m[1]],[/^BIENVENUE : (.+) !$/,m=>'WELCOME: '+m[1]+'!'],[/^ON RESTE EN (.+) !$/,m=>'STAYING IN '+m[1]+'!'],[/^MONDE (\d+)( · ÇA SE CORSE !)?$/,m=>'WORLD '+m[1]+(m[2]?' · GETTING TOUGH!':'')],[/^(\d+) CAURIS ! (.+)$/,m=>m[1]+' COWRIES! '+tr(m[2])],[/^\+1000 PTS$/,()=>'+1000 PTS'],[/^PORTAIL VERS (.+) !$/,m=>'PORTAL TO '+m[1]+'!'],[/^BOSS : (.+)$/,m=>'BOSS: '+tr(m[1])],[/^DUEL : (.+) ! SAUTE-LUI DESSUS$/,m=>'DUEL: '+tr(m[1])+'! JUMP ON IT'],
 [/^BOSS VAINCU ! (.+)$/,m=>'BOSS BEATEN! '+tr(m[1])],[/^MISSION : (.+) \+2000$/,m=>'MISSION: '+tr(m[1])+' +2000'],[/^EN SELLE : (.+) !$/,m=>'SADDLE UP: '+tr(m[1])+'!'],[/^MERCI (.+) !$/,m=>'THANKS '+tr(m[1])+'!'],
 [/^EN (.+) !$/,m=>'ALL ABOARD THE '+tr(m[1])+'!'],[/^FIN : (.+)$/,m=>'OVER: '+tr(m[1])],[/^NOUVEAU : (.+)$/,m=>'NEW: '+m[1]],[/^LE SOLEIL SE COUCHE SUR (.+)$/,m=>'THE SUN SETS ON '+m[1]],
 [/^DÉFI RATÉ : (.+)$/,m=>'CHALLENGE FAILED: '+m[1]],[/^COMBO x(\d+)$/,m=>'COMBO x'+m[1]],[/^LIEU (\d+)\/8$/,m=>'PLACE '+m[1]+'/8'],[/^HABITANT · (.+)$/,m=>'LOCAL · '+m[1]],
 [/^(\d+)\/(\d+) TAMPONS · (\d+)\/(\d+) SOUVENIRS\. .*$/,m=>m[1]+'/'+m[2]+' STAMPS · '+m[3]+'/'+m[4]+' SOUVENIRS. Countries come up at random while you play: come back often to collect them all.'],
 [/^(\d+)\/(\d+) TAMPONS · RECORD (\d+)$/,m=>m[1]+'/'+m[2]+' STAMPS · BEST '+m[3]],[/^TOUS \((\d+)\)$/,m=>'ALL ('+m[1]+')'],[/^(.+) \((\d+)\)$/,m=>UI_EN[m[1].charAt(0)+m[1].slice(1).toLowerCase()]?UI_EN[m[1].charAt(0)+m[1].slice(1).toLowerCase()].toUpperCase()+' ('+m[2]+')':null],
 [/^LES LIEUX \((\d+)\/8 VISITÉS\)$/,m=>'PLACES ('+m[1]+'/8 VISITED)'],[/^LE SAVAIS-TU \? (.+)$/,m=>'DID YOU KNOW? '+m[1]],[/^(\d+) PTS (· NOUVEAU RECORD !)?$/,m=>m[1]+' PTS'+(m[2]?' · NEW RECORD!':'')],
 [/^(\d+) PAYS EN (.+) · CAURIS (\d+) · (\d+) ÉVÉNEMENTS · (\d+) MISSIONS$/,m=>m[1]+' COUNTRIES IN '+m[2]+' · COWRIES '+m[3]+' · '+m[4]+' EVENTS · '+m[5]+' MISSIONS'],
 [/^(\d+) NOUVEAU\(X\) TAMPON\(S\) !$/,m=>m[1]+' NEW STAMP(S)!'],[/^(\d+) NOUVEAU\(X\) SOUVENIR\(S\)$/,m=>m[1]+' NEW SOUVENIR(S)'],[/^(\d+)\/(\d+) tampons au total · (\d+)\/(\d+) lieux\.$/,m=>m[1]+'/'+m[2]+' stamps in total · '+m[3]+'/'+m[4]+' places.'],
 [/^MODE AVENTURE · LIEU$/,()=>'ADVENTURE MODE · PLACE'],[/^SOUVENIRS DU PAYS$/,()=>'COUNTRY SOUVENIRS'],[/^DJEMBÉS$/,()=>'DJEMBES'],[/^· PAYS VISITÉS$/,()=>'· COUNTRIES VISITED'],[/^(\d+:\d+|\d+H\d+) · RECORD (\d+)$/,m=>m[1]+' · BEST '+m[2]],
 [/^(.+) \((.+)\)$/,m=>UI_EN[m[1]]?UI_EN[m[1]]+' ('+m[2]+')':null],[/^Bonus : $/,()=>'Bonus: ']
];
function tr(s){
  if(LANG!=='en'||typeof s!=='string'||!s)return s;
  const k=s.trim();if(!k)return s;
  if(UI_EN[k]!=null)return s.replace(k,UI_EN[k]);
  for(const [rx,fn] of UI_RX){const m=k.match(rx);if(m){const r=fn(m);if(r!=null)return s.replace(k,r);}}
  return s;
}
// Traduit les textes d'un morceau de page (nœuds texte + quelques attributs).
function trDom(root){
  if(LANG!=='en'||!root)return;
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){const v=n.nodeValue;if(/[A-Za-zÀ-ÿ]/.test(v)){const t=tr(v);if(t!==v)n.nodeValue=t;}}
  root.querySelectorAll&&root.querySelectorAll('[aria-label],[title],[placeholder]').forEach(el=>{for(const a of ['aria-label','title','placeholder'])if(el.hasAttribute(a))el.setAttribute(a,tr(el.getAttribute(a)));});
}
// Contenu des pays en anglais
if(LANG==='en'){
  for(const k in REGIONS)REGIONS[k]=UI_EN[REGIONS[k]]||REGIONS[k];
  for(const co of COUNTRIES){const e=CONTENT_EN[co.c];if(!e)continue;
    co.n=e.n;if(e.cap)co.cap=e.cap;co.gn=e.g;co.on=e.o;co.fact=e.f;co.em=[co.em[0],e.e];if(co.terr)co.terr=e.terr||UI_EN[co.terr]||co.terr;
    co.items=co.items.map((it,i)=>[it[0],e.i[i]||it[1]]);
    co.mon=co.mon.map(m=>[m[0],monEN(m[1])]);
    e.c.forEach(([p,txt],i)=>{const h=co.ch[i];if(!h)return;h.p=p;h.txt=txt;h.mon=h.mon.map(m=>[m[0],monEN(m[1])]);});
  }
  document.documentElement.lang='en';
}

// Traduction des pages statiques dès le chargement
trDom(document.body);
{const lb=document.getElementById('langBtn');if(lb)lb.onclick=()=>setLang(LANG==='en'?'fr':'en');}
