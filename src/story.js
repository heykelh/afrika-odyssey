// ===================== HISTOIRES : 4 CHAPITRES PAR PAYS =====================
// chapitre = [type de scène, lieu, [[monument, étiquette], ...], texte, options]
// options : n = nuit, s = coucher de soleil, f = fête, a=animal1,animal2
// Les objets 1, 2 et 3 se trouvent dans les chapitres 1, 2 et 3. Le chapitre 4 mène à la frontière.
const STORY={
dz:{it:[['🥘','Couscous'],['🏺','Poterie kabyle'],['🌴','Dattes Deglet Nour']],ch:[
 ['city','Alger',[['martyr','Maqam Echahid'],['casbah','La Casbah']],'Alger la Blanche ! Tata Yasmina t’a gardé un couscous au pied du Maqam Echahid.'],
 ['mountain','Kabylie',[['huts','Village kabyle']],'Dans les montagnes de Kabylie, les potières peignent l’argile en rouge et noir.','a=goat'],
 ['oasis','Vallée du M’zab',[['mzab','Ghardaïa']],'Ghardaïa et ses maisons pastel. Les palmiers croulent sous les dattes !','a=camel'],
 ['desert','Tassili n’Ajjer',[['rockpeaks','Forêt de pierre'],['rockarch','Arche du Tassili']],'Sous les étoiles du Tassili, des girafes gravées il y a 8 000 ans. La frontière approche !','n a=camel']]},
eg:{it:[['📜','Papyrus'],['🪲','Scarabée sacré'],['🏺','Vase canope']],ch:[
 ['souk','Le Caire',[['dome','Mosquée Mohamed Ali'],['stalls','Khan el-Khalili']],'Au souk Khan el-Khalili, un marchand t’offre un vrai papyrus. Ton guide Karim t’attend !'],
 ['desert','Gizeh',[['pyramids','Pyramides de Gizeh'],['sphinx','Grand Sphinx']],'Les pyramides ! Karim jure que le Sphinx t’a fait un clin d’œil. Un scarabée brille dans le sable.','a=camel'],
 ['river','Louxor',[['karnak','Temple de Karnak']],'En felouque sur le Nil jusqu’à Louxor. À Karnak, un vase canope dépasse d’une colonne.','s'],
 ['desert','Abou Simbel',[['abusimbel','Abou Simbel']],'Abou Simbel : quatre Ramsès géants te regardent filer vers le sud.']]},
ly:{it:[['🫒','Olives'],['🏛️','Chapiteau romain'],['🌙','Lanterne de Ghadamès']],ch:[
 ['medina','Tripoli',[['arch','Arc de Marc Aurèle'],['stalls','Médina de Tripoli']],'Tripoli : près de l’arc de Marc Aurèle, la médina sent l’olive et le pain chaud.'],
 ['beach','Leptis Magna',[['columns','Leptis Magna']],'Leptis Magna, ville romaine au bord de l’eau. Un chapiteau sculpté traîne dans le sable.'],
 ['desert','Ghadamès',[['ghadames','Ghadamès']],'Ghadamès, perle du désert : ses ruelles couvertes restent fraîches. Prends la lanterne !','a=camel'],
 ['desert','Akakus',[['rockarch','Arche de l’Akakus'],['rockpeaks','Montagnes de l’Akakus']],'L’Akakus : arches de grès et peintures rupestres. Cap sur la frontière !','n']]},
ma:{it:[['🫖','Thé à la menthe'],['🪬','Khamsa'],['🍲','Tajine']],ch:[
 ['beach','Casablanca',[['minaret','Mosquée Hassan II']],'La mosquée Hassan II, posée sur l’Atlantique. Un thé à la menthe pour te souhaiter la bienvenue !'],
 ['mountain','Chefchaouen',[['chaouen','La ville bleue']],'Chefchaouen, la ville bleue du Rif. Sur une porte, une khamsa porte-bonheur.','a=goat'],
 ['souk','Marrakech',[['koutoubia','Koutoubia'],['stalls','Jemaa el-Fna']],'Place Jemaa el-Fna : conteurs, gnaouas et tajines fumants. Goûte !','s'],
 ['desert','Merzouga',[['kasbah','Aït-Ben-Haddou'],['dunes','Erg Chebbi']],'La kasbah d’Aït-Ben-Haddou puis les dunes de Merzouga à dos de dromadaire. Yallah !','a=camel']]},
tn:{it:[['🫒','Huile d’olive'],['🌶️','Harissa'],['🚪','Porte bleue']],ch:[
 ['medina','Tunis',[['dome','Mosquée Zitouna'],['stalls','Souk de la médina']],'La médina de Tunis et la mosquée Zitouna. On t’offre du pain trempé dans l’huile d’olive.'],
 ['village','El Jem',[['amphi','Amphithéâtre d’El Jem']],'L’amphithéâtre d’El Jem, plus grand que bien des stades ! Ton casse-croûte pique : harissa !'],
 ['beach','Sidi Bou Saïd',[['bluevillage','Sidi Bou Saïd']],'Sidi Bou Saïd, blanc et bleu face à la mer. Trouve la plus belle porte bleue !'],
 ['desert','Tataouine',[['ghorfa','Ksar Ouled Soltane']],'Au ksar Ouled Soltane, les greniers s’empilent comme des alvéoles. La frontière t’attend.','a=camel']]},
sd:{it:[['🌺','Karkadé glacé'],['🏺','Jabana (cafetière)'],['🐪','Dromadaire de course']],ch:[
 ['river','Khartoum',[['dome','Tombeau du Mahdi']],'À Khartoum, le Nil Bleu et le Nil Blanc se rejoignent. Un karkadé glacé contre la chaleur !'],
 ['souk','Omdurman',[['stalls','Souk d’Omdurman']],'Au souk d’Omdurman, ton ami Amir prépare le café dans sa jabana.'],
 ['desert','Méroé',[['meroe','Pyramides de Méroé']],'Les pyramides de Méroé, pointues comme des crayons. Une course de dromadaires passe !','a=camel'],
 ['desert','Djebel Barkal',[['barkal','Djebel Barkal']],'Le Djebel Barkal, montagne sacrée des pharaons noirs de Koush. En route !','s']]},
mr:{it:[['🫖','Thé maure'],['📚','Manuscrits de Chinguetti'],['🥛','Lait de chamelle']],ch:[
 ['beach','Nouakchott',[['pirogue','Port de pêche']],'À Nouakchott, des centaines de pirogues rentrent de la pêche. Un thé maure en trois verres ?'],
 ['desert','Chinguetti',[['stonemosque','Mosquée de Chinguetti']],'Chinguetti, ville des bibliothèques du désert : ces manuscrits ont des siècles.','a=camel'],
 ['desert','Adrar',[['eye','Œil du Sahara']],'L’Œil du Sahara mesure 40 km ! Un nomade t’offre du lait de chamelle.','a=camel'],
 ['beach','Banc d’Arguin',[['pinklake','Banc d’Arguin']],'Au Banc d’Arguin, des milliers d’oiseaux. Le fleuve Sénégal est tout près !','a=flamingo']]},
ml:{it:[['🪕','Ngoni'],['🎭','Masque kanaga'],['🧱','Brique de banco']],ch:[
 ['river','Bamako',[['pirogue','Fleuve Niger']],'Bamako, sur le fleuve Niger. Un griot accorde son ngoni rien que pour toi.'],
 ['village','Pays dogon',[['dogon','Falaises de Bandiagara']],'Les falaises de Bandiagara. Les danseurs dogon portent le masque kanaga.','f'],
 ['village','Djenné',[['mudmosque','Grande Mosquée de Djenné']],'À Djenné, tout le village recrépit la mosquée avec des briques de banco. Aide-les !','f'],
 ['desert','Tombouctou',[['mudmosque','Djingareyber']],'Tombouctou, la ville aux 333 saints, porte du Sahara.','s a=camel']]},
ne:{it:[['🦒','Girafe de Kouré'],['✴️','Croix d’Agadez'],['🗡️','Takouba']],ch:[
 ['river','Niamey',[['stalls','Grand marché']],'Niamey et son grand marché. Direction Kouré, où vivent les dernières girafes d’Afrique de l’Ouest !'],
 ['savanna','Kouré',[['huts','Village de Kouré']],'Les girafes de Kouré se promènent entre les champs. L’une d’elles vient te renifler !','a=giraffe'],
 ['desert','Agadez',[['agadez','Grande Mosquée d’Agadez']],'Agadez et son minaret de terre hérissé de bois. Un forgeron te donne une croix d’Agadez.','a=camel'],
 ['desert','Ténéré',[['dunes','Désert du Ténéré']],'Dans le Ténéré, la caravane du sel part sous les étoiles. Un Touareg te salue.','n a=camel']]},
sn:{it:[['🥁','Sabar'],['🐟','Thiéboudienne'],['🚣','Pirogue peinte']],ch:[
 ['city','Dakar',[['statue','Monument de la Renaissance africaine']],'Dakar ! Le Monument de la Renaissance domine la ville. Les sabars résonnent : nanga def ?'],
 ['island','Gorée',[['gate','Maison des Esclaves'],['goree','Maisons de Gorée']],'Gorée et la Maison des Esclaves, lieu de mémoire. Fatou t’invite à manger un thiéboudienne.'],
 ['beach','Saint-Louis',[['stlouis','Île de Saint-Louis'],['bridge','Pont Faidherbe'],['pirogue','Guet Ndar']],'Saint-Louis, ses maisons coloniales colorées et le pont Faidherbe. Les pirogues peintes partent en mer.'],
 ['savanna','Lac Rose',[['pinklake','Lac Rose']],'Le lac Rose, rose bonbon grâce à une algue. Teranga !','s']]},
gm:{it:[['🎶','Kora'],['🥜','Arachides grillées'],['🏝️','Île Kunta Kinteh']],ch:[
 ['city','Banjul',[['arch22','Arch 22']],'Banjul et l’Arch 22. Sous l’arche, un jali joue de la kora.'],
 ['village','Kachikally',[['huts','Bakau']],'Au bassin sacré de Kachikally, on caresse les crocodiles ! Des arachides grillées ?','a=croc'],
 ['river','Fleuve Gambie',[['fort','Île Kunta Kinteh']],'En pirogue jusqu’à l’île Kunta Kinteh, mémoire de la traite.'],
 ['wetland','Mangroves',[['pirogue','Bolongs']],'Les mangroves du fleuve, pleines d’oiseaux. Le Sénégal est tout autour !','a=flamingo']]},
gw:{it:[['🥜','Noix de cajou'],['🎭','Masque du carnaval'],['🐢','Tortue des Bijagós']],ch:[
 ['city','Bissau',[['fort','Forteresse d’Amura']],'Bissau et sa forteresse d’Amura. Ça sent la noix de cajou grillée.'],
 ['city','Carnaval de Bissau',[['stalls','Défilé']],'C’est le carnaval ! Masques géants et gumbe dans toutes les rues.','f'],
 ['island','Bijagós',[['island','Île de Poilão']],'Aux Bijagós, sur l’île de Poilão, les tortues marines pondent par milliers.','a=turtle'],
 ['beach','Orango',[['huts','Village d’Orango']],'À Orango, les hippopotames nagent dans la mer ! La Guinée est juste à côté.','a=hippo']]},
gn:{it:[['🥁','Djembé'],['🎹','Balafon Sosso-Bala'],['💧','Source du Niger']],ch:[
 ['beach','Conakry',[['dome','Grande Mosquée']],'Conakry, sa grande mosquée et ses vagues. Ici, le djembé est roi !'],
 ['village','Niagassola',[['huts','Case du Sosso-Bala']],'À Niagassola, on garde le Sosso-Bala, un balafon de 800 ans.','f'],
 ['forest','Forêt de Guinée',[['forest','Source du Niger']],'Dans la forêt, une petite source… c’est le fleuve Niger qui naît ! 4 200 km l’attendent.','a=monkey'],
 ['mountain','Fouta-Djalon',[['waterfall','Voile de la Mariée']],'Le Fouta-Djalon, château d’eau de l’Afrique de l’Ouest. Sa cascade : le Voile de la Mariée.']]},
sl:{it:[['🌳','Feuille du Cotton Tree'],['🎸','Guitare palm-wine'],['💎','Diamant']],ch:[
 ['city','Freetown',[['bigtree','Cotton Tree']],'Freetown et son vieux Cotton Tree, symbole de liberté. Ramasse une feuille !'],
 ['beach','Péninsule',[['huts','River No. 2']],'Sur la plage, un musicien joue du palm-wine à la guitare. Kushɛ-o !'],
 ['forest','Île de Tiwai',[['forest','Réserve de Tiwai']],'Tiwai : singes colobes et hippos pygmées. Dans la rivière, un éclat… un diamant !','a=monkey'],
 ['mountain','Montagnes du Lion',[['mountain','Montagnes du Lion']],'Les montagnes qui ont donné son nom au pays. Le Liberia est derrière !']]},
lr:{it:[['⚓','Ancre de Monrovia'],['🌿','Latex d’hévéa'],['⭐','Étoile solitaire']],ch:[
 ['city','Monrovia',[['lighthouse','Phare du cap Mesurado']],'Monrovia et le phare du cap Mesurado. Une vieille ancre dort sur le port.'],
 ['forest','Plantation d’hévéas',[['forest','Hévéas']],'Les hévéas donnent le caoutchouc : une goutte de latex coule du tronc.'],
 ['beach','Robertsport',[['huts','Village de pêcheurs']],'Robertsport, spot de surf ! Le drapeau à l’étoile solitaire flotte sur la plage.'],
 ['forest','Forêt de Sapo',[['forest','Parc de Sapo']],'La forêt de Sapo et ses éléphants de forêt. Direction la Côte d’Ivoire !','a=elephant']]},
ci:{it:[['☕','Café'],['🍫','Cabosse de cacao'],['🎭','Masque zaouli']],ch:[
 ['city','Abidjan',[['skyline','Le Plateau']],'Abidjan, le Plateau et la lagune Ébrié. On dit quoi ? Un café, et on danse le coupé-décalé !'],
 ['forest','Soubré',[['forest','Plantation de cacao']],'Les cabosses de cacao poussent sur le tronc ! La Côte d’Ivoire en produit plus que tout le monde.'],
 ['village','Pays gouro',[['huts','Village gouro']],'Au village, la danse des masques zaouli des Gouro commence !','f'],
 ['city','Yamoussoukro',[['basilica','Notre-Dame-de-la-Paix']],'La basilique de Yamoussoukro, l’une des plus grandes églises du monde.','s']]},
bf:{it:[['🏆','Étalon d’or du FESPACO'],['🥁','Bendré'],['🎭','Masque de feuilles bwa']],ch:[
 ['city','Ouagadougou',[['monument','Place des Cinéastes']],'Ouaga, capitale du cinéma africain : c’est le FESPACO ! L’Étalon d’or brille.','f'],
 ['city','Bobo-Dioulasso',[['mudmosque','Grande Mosquée']],'Bobo-Dioulasso et sa mosquée de banco. Le bendré résonne dans le vieux quartier.'],
 ['village','Pays bwa',[['huts','Village bwa']],'Les masques de feuilles des Bwa dansent pour annoncer la saison des pluies.','f'],
 ['savanna','Sindou',[['rockpeaks','Pics de Sindou']],'Les pics de Sindou, sculptés par le vent. La frontière arrive !','s']]},
gh:{it:[['🧵','Pagne kente'],['🍫','Cacao'],['🪑','Tabouret d’or']],ch:[
 ['city','Accra',[['stargate','Black Star Gate']],'Accra et la Black Star Gate. Akwaaba ! On t’enroule dans un kente.'],
 ['forest','Kakum',[['canopy','Passerelle de Kakum']],'Les passerelles de Kakum, à 40 m au-dessus de la forêt ! Plus bas, des cacaoyers.','a=monkey'],
 ['city','Kumasi',[['palace','Palais de Manhyia']],'Kumasi, cœur du royaume ashanti. Le Tabouret d’or abrite l’âme du peuple.','f'],
 ['beach','Cape Coast',[['fort','Château de Cape Coast']],'Le château de Cape Coast, lieu de mémoire. Le Togo est à l’est.','s']]},
tg:{it:[['🥁','Tambour agbadja'],['☕','Café de Kpalimé'],['🛖','Takienta']],ch:[
 ['city','Lomé',[['monument','Monument de l’Indépendance'],['stalls','Grand marché']],'Lomé ! Au grand marché, un tambour agbadja t’appelle. Woézon !'],
 ['highland','Kpalimé',[['waterfall','Cascade de Womé']],'Les collines de Kpalimé : cascades, papillons et café.'],
 ['village','Koutammakou',[['tata','Takienta batammariba']],'Au Koutammakou, les Batammariba bâtissent des takienta, maisons-châteaux en terre.'],
 ['lake','Lac Togo',[['pirogue','Togoville']],'En pirogue sur le lac Togo jusqu’à Togoville. Le Bénin t’attend !','s']]},
bj:{it:[['🐍','Python sacré'],['👑','Couronne d’Abomey'],['🛶','Pirogue de Ganvié']],ch:[
 ['beach','Ouidah',[['gate','Porte du Non-Retour']],'Ouidah : la Porte du Non-Retour face à l’océan. Au temple, un python sacré se laisse caresser.'],
 ['city','Abomey',[['palace','Palais royaux d’Abomey']],'Les palais d’Abomey et leurs bas-reliefs. Voici la couronne du roi Ghézo !'],
 ['lake','Ganvié',[['stilts','Ganvié']],'Ganvié, village sur pilotis du lac Nokoué. Ici, tout se fait en pirogue.'],
 ['savanna','Pendjari',[['huts','Tanguiéta']],'Le parc de la Pendjari : éléphants, lions et buffles. Direction le Nigeria !','a=elephant,lion']]},
ng:{it:[['🍛','Jollof rice'],['🥁','Dùndún'],['🎬','Clap de Nollywood']],ch:[
 ['city','Lagos',[['skyline','Lagos']],'Lagos, 20 millions d’habitants, et du jollof rice partout. How far ?'],
 ['forest','Osogbo',[['bigtree','Forêt sacrée d’Osun']],'La forêt sacrée d’Osun-Osogbo. Un batteur fait parler son dùndún.','f'],
 ['savanna','Route d’Abuja',[['zuma','Zuma Rock']],'Le rocher Zuma, porte d’Abuja. Un tournage Nollywood bloque la route !'],
 ['city','Kano',[['kano','Porte de Kano']],'Le Durbar de Kano : cavaliers en tenue d’apparat, trompettes kakaki. Quelle fête !','f a=horse']]},
cv:{it:[['🪗','Gaita du funaná'],['🍲','Cachupa'],['🌋','Pierre de lave']],ch:[
 ['city','Praia',[['church','Plateau de Praia']],'Praia, sur l’île de Santiago. Un funaná s’échappe d’un bar : quelle gaita !'],
 ['village','Cidade Velha',[['church','Cidade Velha']],'Cidade Velha, première ville coloniale des tropiques. Une cachupa mijote.'],
 ['mountain','Fogo',[['volcano','Volcan du Fogo']],'Le volcan du Fogo fume encore. Un morceau de lave en souvenir.'],
 ['beach','Mindelo',[['lighthouse','Baie de Mindelo']],'Mindelo et ses mornas au clair de lune. Cesária Évora chantait ici.','n']]},
td:{it:[['🎺','Kakaki'],['🦴','Crâne de Toumaï'],['🐊','Crocodile du guelta']],ch:[
 ['river','N’Djaména',[['dome','Grande Mosquée']],'N’Djaména, au bord du Chari. Pour t’accueillir, le kakaki sonne !'],
 ['desert','Djourab',[['dunes','Désert du Djourab']],'Ici, on a trouvé Toumaï, un ancêtre vieux de 7 millions d’années !','a=camel'],
 ['desert','Ennedi',[['rockarch','Arche d’Aloba']],'L’Ennedi et l’arche d’Aloba. Au guelta d’Archei, des crocodiles vivent en plein Sahara !','a=croc,camel'],
 ['lake','Lac Tchad',[['huts','Îles du lac']],'Le lac Tchad et ses vaches kouri aux cornes géantes. En route !','s a=cow']]},
cm:{it:[['⚽','Ballon des Lions'],['🎭','Masque bamiléké'],['☕','Café du mont Cameroun']],ch:[
 ['city','Douala',[['skyline','Douala']],'Douala, berceau du makossa. Un match dans la rue : passe-moi le ballon !'],
 ['highland','Grassfields',[['chefferie','Chefferie de Bafut']],'La chefferie de Bafut et ses cases géantes. Les masques bamiléké sortent pour la fête.','f'],
 ['mountain','Mont Cameroun',[['volcano','Mont Cameroun']],'Le mont Cameroun, 4 040 m. Sur ses pentes, du café.'],
 ['savanna','Extrême-Nord',[['musgum','Cases obus musgum']],'Les cases obus des Musgum, en terre crue. L’Afrique en miniature !','a=giraffe']]},
cf:{it:[['🦋','Papillon de Bangui'],['🦍','Gorille de Dzanga'],['💎','Diamant']],ch:[
 ['river','Bangui',[['huts','Bangui la coquette']],'Bangui « la coquette » sur l’Oubangui. Des papillons partout !'],
 ['forest','Dzanga-Sangha',[['forest','Dzanga Bai']],'Dzanga-Sangha : les gorilles des plaines et la clairière aux éléphants.','a=gorilla,elephant'],
 ['falls','Boali',[['waterfall','Chutes de Boali']],'Les chutes de Boali, 50 m de haut. Au pied, un éclat brille : un diamant !'],
 ['forest','Campement aka',[['huts','Campement aka']],'Le soir, les Aka chantent leurs polyphonies. Magique.','n']]},
ga:{it:[['🌲','Bois d’okoumé'],['🐘','Éléphanteau'],['🎭','Masque punu']],ch:[
 ['beach','Libreville',[['church','Église Saint-Michel']],'Libreville au bord de l’océan. Mbolo ! Le bois d’okoumé arrive au port.'],
 ['beach','Loango',[['beachforest','Plages de Loango']],'À Loango, éléphants et hippos sur la plage. Un éléphanteau joue dans les vagues !','a=elephant,hippo'],
 ['village','Pays punu',[['huts','Village punu']],'Au village, le masque punu blanc danse sur des échasses.','f'],
 ['savanna','La Lopé',[['forest','Parc de la Lopé']],'La Lopé, entre forêt et savane : des mandrills par centaines.','a=monkey']]},
gq:{it:[['🍫','Cacao de Bioko'],['🐢','Tortue luth'],['🎶','Mvet']],ch:[
 ['city','Malabo',[['cathedral','Cathédrale de Malabo']],'Malabo, sur l’île de Bioko. ¡Hola ! Les fèves de cacao sèchent au soleil.'],
 ['beach','Ureka',[['beachforest','Plage d’Ureka']],'La nuit, à Ureka, les tortues luth viennent pondre.','n a=turtle'],
 ['village','Río Muni',[['huts','Village fang']],'Sur le continent, un conteur fang joue du mvet.'],
 ['mountain','Pico Basilé',[['volcano','Pico Basilé']],'Le Pico Basilé domine Bioko. ¡Adiós !']]},
st:{it:[['🍫','Chocolat'],['🎭','Masque du Tchiloli'],['🥥','Noix de coco']],ch:[
 ['city','São Tomé',[['church','Cathédrale de São Tomé']],'Léve-léve, tout doucement ! Dans une roça, on fait l’un des meilleurs chocolats du monde.'],
 ['village','Roça Agua Izé',[['church','Roça']],'Le Tchiloli : un théâtre masqué venu du Moyen Âge portugais !','f'],
 ['beach','Praia Jalé',[['island','Ilhéu das Rolas']],'Plage de Jalé : cocotiers et tortues.','a=turtle'],
 ['forest','Pico Cão Grande',[['needle','Pico Cão Grande']],'Le Pico Cão Grande, aiguille de 300 m sortie de la jungle !']]},
cg:{it:[['🎸','Guitare de la rumba'],['👔','Costume de sapeur'],['🛶','Pirogue']],ch:[
 ['city','Brazzaville',[['basilica','Basilique Sainte-Anne']],'Brazzaville, mbote ! Un orchestre de rumba accorde ses guitares.'],
 ['city','Bacongo',[['stalls','Rue de la Sape']],'À Bacongo, les sapeurs défilent : costumes roses, cannes et souliers cirés !','f'],
 ['river','Fleuve Congo',[['river','Rapides du Congo']],'En pirogue sur le fleuve Congo, face à Kinshasa.'],
 ['forest','Odzala',[['forest','Odzala-Kokoua']],'Odzala-Kokoua et ses gorilles. Vers la RD Congo !','a=gorilla']]},
cd:{it:[['🎸','Guitare du sebene'],['👗','Liputa en wax'],['🦓','Okapi']],ch:[
 ['city','Kinshasa',[['skyline','Kinshasa']],'Kin la belle ! Ça danse le ndombolo, la guitare du sebene s’envole.','f'],
 ['souk','Marché de Gambela',[['stalls','Marché de Gambela']],'Au grand marché, les couturiers taillent des liputas en wax.'],
 ['forest','Forêt de l’Ituri',[['forest','Réserve d’Okapis']],'Forêt de l’Ituri : un okapi ! Moitié girafe, moitié zèbre.','a=monkey'],
 ['mountain','Virunga',[['volcano','Nyiragongo']],'Le Nyiragongo et son lac de lave. Les gorilles des Virunga veillent.','n a=gorilla']]},
ao:{it:[['🥁','Ngoma'],['☕','Café de Kalandula'],['🎭','Masque Mwana Pwo']],ch:[
 ['beach','Luanda',[['rocket','Mausolée Agostinho Neto'],['fort','Forteresse São Miguel']],'Luanda et sa Marginal. Bué fixe ! Une ngoma lance le kuduro.'],
 ['falls','Kalandula',[['waterfall','Chutes de Kalandula']],'Les chutes de Kalandula, 105 m. Autour, des plantations de café.'],
 ['village','Lunda',[['huts','Village tchokwe']],'Chez les Tchokwe, le masque Mwana Pwo danse.','f'],
 ['mountain','Serra da Leba',[['leba','Route de la Serra da Leba']],'La route en lacets de la Serra da Leba. Vertigineux !']]},
ss:{it:[['🥁','Tambour acholi'],['🐄','Vache à longues cornes'],['🌾','Sorgho']],ch:[
 ['river','Djouba',[['river','Nil Blanc']],'Djouba, sur le Nil Blanc. Salam ! Les tambours acholi annoncent une fête.','f'],
 ['savanna','Camp dinka',[['cattle','Camp de bétail']],'Au camp dinka, chaque vache a un nom et sa propre chanson !','a=cow'],
 ['wetland','Le Sudd',[['huts','Village nuer']],'Le Sudd, l’un des plus grands marais du monde. Le sorgho sèche au soleil.'],
 ['savanna','Boma',[['huts','Parc de Boma']],'À Boma, des centaines de milliers d’antilopes migrent. Spectacle !','a=antelope']]},
ke:{it:[['🍵','Chai'],['🥇','Médaille de marathon'],['🛡️','Bouclier maasaï']],ch:[
 ['city','Nairobi',[['kicc','KICC']],'Nairobi : des girafes avec les gratte-ciel derrière ! Un chai pour commencer. Jambo !','a=giraffe'],
 ['highland','Iten',[['tea','Collines d’Iten']],'Iten, village des champions du marathon. Une médaille t’attend à l’arrivée !'],
 ['savanna','Masai Mara',[['huts','Manyatta maasaï']],'Le Masai Mara ! Un guerrier maasaï te montre son bouclier.','a=lion,zebra'],
 ['beach','Lamu',[['dhow','Vieille ville de Lamu']],'Lamu, ses boutres et ses ânes. Kwaheri !','s']]},
tz:{it:[['💎','Tanzanite'],['🌶️','Clous de girofle'],['⛵','Boutre (dhow)']],ch:[
 ['mountain','Kilimandjaro',[['snowpeak','Kilimandjaro']],'Le Kilimandjaro, toit de l’Afrique ! À ses pieds, on extrait la tanzanite bleue.'],
 ['island','Zanzibar',[['dhow','Stone Town']],'Zanzibar, l’île aux épices : ça sent le clou de girofle partout !'],
 ['beach','Océan Indien',[['dhow','Boutres']],'En boutre sur l’océan Indien, voile au vent.','s'],
 ['savanna','Serengeti',[['huts','Serengeti']],'La grande migration du Serengeti ! Mambo, poa !','a=zebra,giraffe']]},
ug:{it:[['🥁','Tambour baganda'],['🍌','Matoke'],['🦍','Gorille de Bwindi']],ch:[
 ['city','Kampala',[['kasubi','Tombeaux de Kasubi']],'Kampala et les tombeaux de Kasubi. Les tambours baganda résonnent.'],
 ['river','Jinja',[['river','Source du Nil']],'Jinja : ici naît le Nil ! Un plat de matoke pour reprendre des forces.'],
 ['forest','Bwindi',[['forest','Forêt impénétrable']],'La forêt impénétrable de Bwindi et ses gorilles des montagnes.','a=gorilla'],
 ['falls','Murchison',[['waterfall','Chutes Murchison']],'Les chutes Murchison : tout le Nil passe dans une gorge de 7 m !','a=hippo']]},
rw:{it:[['🧺','Panier agaseke'],['☕','Café des collines'],['🥁','Ingoma']],ch:[
 ['city','Kigali',[['skyline','Kigali']],'Kigali, propre et verte, sur ses collines. Muraho ! Au marché, des paniers agaseke.'],
 ['highland','Mille collines',[['hills','Collines de café']],'Mille collines couvertes de caféiers.'],
 ['highland','Nyanza',[['kasubi','Palais royal de Nyanza']],'Au palais de Nyanza, les danseurs intore et leurs ingoma !','f'],
 ['forest','Parc des Volcans',[['volcano','Volcans des Virunga']],'Un gorille dos argenté te regarde… Ne bouge plus !','a=gorilla']]},
bi:{it:[['🥁','Ingoma'],['☕','Café'],['🐊','Gustave, le croco géant']],ch:[
 ['highland','Gitega',[['drums','Sanctuaire des tambours']],'Gitega, cœur du Burundi. Les tambourinaires royaux t’accueillent !','f'],
 ['highland','Collines',[['hills','Collines de café']],'Les collines vertes et leurs caféiers.'],
 ['lake','Lac Tanganyika',[['huts','Rives du Tanganyika']],'Le lac Tanganyika… On dit que Gustave, croco de 6 m, rôde encore !','a=croc,hippo'],
 ['falls','Karera',[['waterfall','Chutes de Karera']],'Les chutes de Karera. Amahoro, Burundi !']]},
et:{it:[['☕','Cérémonie du café'],['🥞','Injera'],['✝️','Croix de Lalibela']],ch:[
 ['city','Addis-Abeba',[['skyline','Addis-Abeba']],'Addis-Abeba, Selam ! La cérémonie du café commence : trois tasses, c’est la règle.'],
 ['mountain','Monts Simien',[['mountain','Monts Simien']],'Les monts Simien et leurs singes geladas. Pique-nique d’injera !','a=monkey'],
 ['highland','Lalibela',[['lalibela','Bete Giyorgis']],'Lalibela et ses églises taillées dans la roche. Un prêtre te montre une croix.','f'],
 ['highland','Aksoum',[['stele','Stèles d’Aksoum']],'Les stèles géantes d’Aksoum, vieilles de 1 700 ans.','s']]},
er:{it:[['☕','Bunna'],['🚲','Vélo d’Asmara'],['🍝','Pasta all’asmarina']],ch:[
 ['city','Asmara',[['tagliero','Station Fiat Tagliero']],'Asmara l’art déco : la station Fiat Tagliero a des ailes d’avion ! Un bunna ?'],
 ['city','Harnet Avenue',[['cathedral','Cathédrale d’Asmara']],'Le dimanche, toute la ville fait du vélo. Ici, on adore le cyclisme !'],
 ['mountain','Route de Massaoua',[['mountain','Escarpement']],'La route descend 2 300 m en lacets. Pause pasta all’asmarina !'],
 ['beach','Massaoua',[['arcades','Vieille ville de Massaoua']],'Massaoua et la mer Rouge, ses arcades de corail.','s']]},
dj:{it:[['🫖','Thé épicé'],['🧂','Sel du lac Assal'],['🐚','Coquillage']],ch:[
 ['city','Djibouti',[['dome','Mosquée Hamoudi']],'Djibouti, carrefour de la mer Rouge. Iska warran ? Un thé épicé au marché ?'],
 ['desert','Lac Assal',[['saltlake','Lac Assal']],'Le lac Assal, 155 m sous la mer : le sel croustille sous tes pieds.'],
 ['beach','Tadjourah',[['huts','Golfe de Tadjourah']],'Un requin-baleine passe sous le bateau ! Un coquillage sur la plage.'],
 ['desert','Lac Abbé',[['chimneys','Cheminées du lac Abbé']],'Les cheminées fumantes du lac Abbé au lever du soleil.','s a=flamingo']]},
so:{it:[['📜','Poème somali'],['🍌','Bananes de la Shabelle'],['🥛','Lait de chamelle']],ch:[
 ['beach','Mogadiscio',[['lighthouse','Plage du Lido']],'Mogadiscio et la plage du Lido. Nabad ! Un poète récite des vers.'],
 ['river','Shabelle',[['huts','Bananeraies']],'Le long de la Shabelle, les bananeraies à perte de vue.'],
 ['desert','Brousse somalie',[['huts','Campement nomade']],'Les nomades et leurs chamelles : la Somalie compte des millions de dromadaires.','a=camel'],
 ['city','Hamar Weyne',[['dome','Mosquée de Hamar Weyne']],'La vieille ville de Hamar Weyne. Au revoir, nation des poètes !','s']]},
mw:{it:[['🪕','Banjo'],['🍵','Thé de Thyolo'],['🎭','Masque gule wamkulu']],ch:[
 ['city','Lilongwe',[['stalls','Marché de Lilongwe']],'Lilongwe, au cœur chaud de l’Afrique. Muli bwanji ? Un musicien sort son banjo.'],
 ['highland','Thyolo',[['tea','Plantations de thé']],'Les plantations de thé de Thyolo, vertes à perte de vue.'],
 ['village','Pays chewa',[['huts','Village chewa']],'Le gule wamkulu : les danseurs masqués des Chewa.','f'],
 ['lake','Lac Malawi',[['lake','Lac Malawi']],'Le lac Malawi et ses poissons multicolores.','s']]},
mz:{it:[['🌶️','Piri-piri'],['🎶','Timbila'],['🥥','Noix de coco']],ch:[
 ['city','Maputo',[['station','Gare de Maputo']],'Maputo et sa gare à coupole. Avuxeni ! Un poulet piri-piri ?'],
 ['village','Zavala',[['huts','Village chopi']],'À Zavala, l’orchestre de timbila des Chopi joue pour toi.','f'],
 ['beach','Bazaruto',[['dhow','Archipel de Bazaruto']],'Bazaruto : dunes, lagons et cocotiers.','a=turtle'],
 ['island','Île de Mozambique',[['fort','Forteresse São Sebastião']],'L’île de Mozambique, ancienne capitale, toute en pierre blanche.','s']]},
zm:{it:[['🪙','Cuivre'],['🦛','Hippo du Zambèze'],['💧','Embruns des chutes']],ch:[
 ['city','Lusaka',[['monument','Freedom Statue']],'Lusaka et la Freedom Statue. Le cuivre a fait la richesse du pays.'],
 ['river','Zambèze',[['river','Zambèze']],'Le Zambèze en canoë : attention aux hippos !','a=hippo,croc'],
 ['falls','Mosi-oa-Tunya',[['waterfall','Chutes Victoria']],'Mosi-oa-Tunya, « la fumée qui gronde ». Tu es trempé par les embruns !'],
 ['savanna','South Luangwa',[['huts','South Luangwa']],'South Luangwa, royaume des léopards.','a=elephant,giraffe']]},
zw:{it:[['🎶','Mbira'],['🪨','Sculpture shona'],['🐘','Éléphant de Hwange']],ch:[
 ['city','Harare',[['balancing','Rochers en équilibre']],'Harare et ses rochers en équilibre. Un joueur de mbira t’accueille. Mhoro !'],
 ['village','Tengenenge',[['huts','Village des sculpteurs']],'Les sculpteurs shona taillent la serpentine.'],
 ['savanna','Hwange',[['huts','Parc de Hwange']],'Hwange et ses dizaines de milliers d’éléphants !','a=elephant,zebra'],
 ['savanna','Grand Zimbabwe',[['greatzim','Grand Zimbabwe']],'Le Grand Zimbabwe, cité de pierre bâtie sans mortier.','s']]},
bw:{it:[['💎','Diamant'],['🛶','Mokoro'],['🐘','Éléphant du Chobe']],ch:[
 ['city','Gaborone',[['skyline','Gaborone']],'Gaborone. Dumela ! Les diamants ont changé l’histoire du pays.'],
 ['wetland','Okavango',[['delta','Delta de l’Okavango']],'En mokoro, la pirogue locale, dans le delta de l’Okavango.','a=hippo'],
 ['river','Chobe',[['river','Rivière Chobe']],'Le Chobe : des centaines d’éléphants se baignent !','a=elephant'],
 ['desert','Makgadikgadi',[['saltlake','Salines de Makgadikgadi']],'Les salines de Makgadikgadi, plates à l’infini.','s a=zebra']]},
na:{it:[['👒','Coiffe herero'],['🌿','Welwitschia'],['💎','Diamant de la côte']],ch:[
 ['city','Windhoek',[['church','Christuskirche']],'Windhoek. Wa lalapo ! Une dame herero en robe victorienne et coiffe à cornes te salue.'],
 ['desert','Désert du Namib',[['dunes','Namib']],'Une welwitschia : cette plante peut vivre plus de 1 000 ans !','a=antelope'],
 ['beach','Côte des Squelettes',[['wreck','Épave']],'La côte des Squelettes, ses épaves et ses otaries. Un diamant dans le sable ?'],
 ['desert','Sossusvlei',[['dunesred','Sossusvlei']],'Les dunes rouges de Sossusvlei au lever du soleil.','s a=antelope']]},
za:{it:[['🎹','Piano amapiano'],['🏉','Ballon de rugby'],['🦒','Big Five']],ch:[
 ['city','Soweto',[['skyline','Johannesburg']],'Soweto, Vilakazi Street : deux prix Nobel de la paix y ont vécu. Amapiano à fond !'],
 ['beach','Le Cap',[['table','Montagne de la Table']],'Le Cap et la montagne de la Table. Match des Springboks ce soir !'],
 ['savanna','Kruger',[['huts','Parc Kruger']],'Le parc Kruger : lion, léopard, éléphant, buffle, rhino. Le Big Five !','a=lion,rhino,elephant'],
 ['beach','Boulders Beach',[['lighthouse','Cap de Bonne-Espérance']],'Les manchots de Boulders Beach. Sawubona, Mzansi !','a=penguin']]},
ls:{it:[['🧣','Couverture basotho'],['🐎','Poney basotho'],['❄️','Neige d’Afriski']],ch:[
 ['city','Maseru',[['moko','Mont Qiloane'],['stalls','Marché de Maseru']],'Maseru. Lumela ! Au marché, on vend les couvertures basotho.'],
 ['mountain','Thaba Bosiu',[['moko','Thaba Bosiu']],'Thaba Bosiu, forteresse du roi Moshoeshoe. Un poney basotho t’attend.','a=horse'],
 ['mountain','Afriski',[['rondavel','Village de montagne']],'Afriski : de la neige en Afrique ! Fais une bataille de boules de neige.'],
 ['falls','Maletsunyane',[['waterfall','Chutes de Maletsunyane']],'Les chutes de Maletsunyane, 192 m de chute libre.']]},
sz:{it:[['🕯️','Bougie de Malkerns'],['🛡️','Bouclier swazi'],['🌾','Roseau de l’Umhlanga']],ch:[
 ['mountain','Malkerns',[['bigrock','Rocher de Sibebe']],'Le rocher de Sibebe. À Malkerns, on fabrique des bougies en forme d’animaux.'],
 ['village','Mantenga',[['beehive','Huttes de Mantenga']],'Le village de Mantenga : huttes en ruche et danse sibhaca.','f'],
 ['village','Ludzidzini',[['beehive','Umhlanga']],'La fête de l’Umhlanga : des milliers de jeunes filles portent des roseaux.','f'],
 ['savanna','Hlane',[['huts','Parc de Hlane']],'Hlane, royaume des rhinocéros. Sawubona !','a=rhino,elephant']]},
km:{it:[['🌼','Ylang-ylang'],['🌿','Vanille'],['🌰','Clou de girofle']],ch:[
 ['beach','Moroni',[['dome','Mosquée du Vendredi']],'Moroni et sa mosquée du Vendredi au bord de l’eau. Djedje ! Ça sent l’ylang-ylang.'],
 ['mountain','Karthala',[['volcano','Karthala']],'Sur les pentes du Karthala, des lianes de vanille.'],
 ['island','Mohéli',[['island','Parc marin de Mohéli']],'Mohéli, l’île aux tortues. Des girofliers bordent la route.','a=turtle'],
 ['beach','Grand mariage',[['huts','Mitsamiouli']],'Le grand mariage comorien : twarab toute la nuit !','n f']]},
mg:{it:[['🎶','Valiha'],['🦎','Caméléon'],['🌿','Vanille']],ch:[
 ['city','Antananarivo',[['rova','Rova de Tana']],'Tana et le Rova sur sa colline. Salama ! Un joueur de valiha au marché.'],
 ['forest','Andasibe',[['forest','Andasibe']],'Andasibe : les indris chantent, un caméléon change de couleur !','a=lemur'],
 ['forest','Sava',[['forest','Plantations de vanille']],'La région de la vanille : on la pollinise à la main, fleur par fleur.','a=lemur'],
 ['savanna','Morondava',[['baobabs','Allée des Baobabs']],'L’allée des Baobabs au coucher du soleil. Veloma !','s']]},
mu:{it:[['🥁','Ravanne'],['🍬','Sucre de canne'],['🌺','Fleur de trochetia']],ch:[
 ['city','Port-Louis',[['stalls','Marché central']],'Port-Louis, son marché et ses dholl puri. Ki manyer ? Un musicien chauffe sa ravanne.'],
 ['village','Champs de canne',[['chimney','Ancienne sucrerie']],'Les champs de canne et les vieilles cheminées des sucreries.'],
 ['mountain','Chamarel',[['sevencolors','Terre des Sept Couleurs']],'La terre des Sept Couleurs de Chamarel. Une fleur de trochetia !'],
 ['beach','Le Morne',[['lemorne','Le Morne Brabant']],'Le Morne, lieu de mémoire. Le soir, un séga au son de la ravanne.','s f']]},
sc:{it:[['🥁','Tambour moutya'],['🌴','Coco de mer'],['🐢','Tortue géante']],ch:[
 ['city','Victoria',[['clocktower','Horloge de Victoria']],'Victoria, une des plus petites capitales du monde. Bonzour ! Le tambour moutya chauffe.'],
 ['forest','Vallée de Mai',[['forest','Vallée de Mai']],'La vallée de Mai, forêt de cocos de mer.'],
 ['island','Curieuse',[['island','Île Curieuse']],'Les tortues géantes de Curieuse : 200 kg de douceur.','a=turtle'],
 ['beach','La Digue',[['boulders','Anse Source d’Argent']],'Feu de camp à Anse Source d’Argent : on danse la moutya.','n f']]}
,
re:{it:[['🌿','Vanille Bourbon'],['🥁','Roulèr du maloya'],['🍛','Rougail saucisse']],ch:[
 ['city','Saint-Denis',[['goree','Cases créoles'],['church','Cathédrale de Saint-Denis']],'Saint-Denis et ses cases créoles à lambrequins. Kossa i di ? La vanille Bourbon embaume.'],
 ['village','Kabar maloya',[['huts','Kabar']],'Un kabar : le roulèr et le kayamb font danser tout le monde. C’est le maloya !','n f'],
 ['mountain','Cirque de Mafate',[['mountain','Cirque de Mafate']],'Mafate, cirque sans route : on y va à pied. Un rougail saucisse t’attend au gîte.','a=goat'],
 ['mountain','Piton de la Fournaise',[['volcano','Piton de la Fournaise']],'Le Piton de la Fournaise, l’un des volcans les plus actifs du monde.']]}
};
for(const co of COUNTRIES){const s=STORY[co.c]||{it:co.items,ch:co.ch8};co.items=s.it;co.ch=[...s.ch,...(STORY2[co.c]||[])].map(([t,p,mon,txt,o=''])=>({t,p,p0:p,mon,txt,n:/\bn\b/.test(o),s:/\bs\b/.test(o),f:/\bf\b/.test(o),a:(o.match(/a=([\w,]+)/)||[,''])[1].split(',').filter(Boolean)}));}

// ---------- lieu culte à la première visite + vrais safaris ----------
const ICON={eg:1,ke:2,tz:3,ma:2,tn:2,dz:3,ly:1,sd:2,mr:1,ml:3,ne:2,sn:1,gm:2,gw:2,gn:3,gh:3,bj:2,cv:2,td:2,cm:2,cf:1,ga:1,st:3,cg:2,cd:3,ao:1,ss:2,ug:2,rw:3,bi:2,et:2,dj:1,mw:3,mz:2,zm:2,zw:4,bw:1,na:3,za:1,ls:1,sz:3,km:1,mg:3,mu:3,sc:3,re:3,msi:2};
function iconZ(co){return ICON[co.c]||0;}
const SAFARI={ke:[2,5],tz:[3,4],za:[2],bw:[6],na:[4],zm:[3],zw:[2],ug:[5],rw:[6],bj:[3],sz:[3],mw:[5],msi:[2,4],cm:[7],td:[4]};
const SAFARI_A=['lion','zebra','giraffe','elephant','antelope','rhino','ostrich','gnu'];
for(const k in SAFARI){const co=BY[k];if(!co)continue;for(const i of SAFARI[k]){const h=co.ch[i];if(!h)continue;h.safari=true;h.a=[...new Set([...h.a,...SAFARI_A])].sort(()=>Math.random()-.5);}}
if(BY.shr)BY.shr.ch[5].storm=true;
