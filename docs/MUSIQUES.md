# Musiques : remplacer la musique d'un pays ou d'un lieu

Le jeu sait maintenant jouer de **vraies musiques** (fichiers audio) à la place de la musique 8-bit fabriquée par le code. S'il n'y a pas de fichier pour un endroit, la musique 8-bit continue de jouer comme avant : on peut donc remplacer les pays un par un.

## 1. Ajouter un morceau (5 minutes)

1. Mets le fichier dans `public/music/`, par exemple `public/music/sn-dakar.m4a`.
2. Déclare-le dans `public/music/manifest.json`, dans la partie `"pistes"` :

```json
{
  "pistes": {
    "sn/Dakar": "sn-dakar.m4a",
    "sn/Pays bassari": "sn-bassari.m4a",
    "sn": "senegal-mbalax.m4a",
    "region/N": "maghreb.m4a"
  }
}
```

3. Pousse sur GitHub : Vercel met le site à jour, et le prochain build Android l'embarque.

Le jeu choisit dans cet ordre :

| Clé | Quand elle joue |
|---|---|
| `"sn/Dakar"` | seulement à **Dakar** (nom du lieu **en français**, exactement comme dans l'onglet « Tous les lieux » du bilan) |
| `"sn"` | dans **tout le Sénégal** (sauf les lieux qui ont leur propre morceau) |
| `"region/O"` | dans **toute l'Afrique de l'Ouest** : `N` Nord, `O` Ouest, `C` Centre, `E` Est & Corne, `A` Austral, `I` Océan Indien, `B` pays bonus |
| rien | la musique 8-bit du jeu |

Codes pays : ce sont les codes à 2 lettres du jeu (`sn`, `ma`, `ci`, `za`…) et ceux des pays bonus (`kmt`, `wgd`, `shr`…).

## 2. Préparer le fichier

- **Format : `.m4a` (AAC)**, à 128 kb/s, en stéréo. Ça marche partout : Android, iPhone, Chrome et Safari. Le `.mp3` marche aussi, mais il laisse souvent un petit blanc au moment où la boucle recommence.
- **Durée : 60 à 120 s, qui boucle proprement** (la fin doit s'enchaîner sur le début). Dans Audacity : coupe sur un temps fort, ajoute un fondu de 10 ms aux deux bouts, puis Fichier › Exporter › M4A.
- **Poids : 1 à 2 Mo par morceau.** Pour 75 pays, prévois environ 100 Mo. Commence plutôt par **une piste par région** (6 fichiers) puis affine pays par pays, sinon l'appli Android devient lourde.
- **Volume** : normalise à -14 LUFS. Dans Audacity : Effet › Normalisation de la sonie.
- Mets l'**énergie** dès la première seconde : la musique change à chaque lieu, il n'y a pas le temps pour une longue intro.

## 3. Trouver des musiques vraiment dans le thème

Du plus authentique au plus rapide :

1. **Faire jouer de vrais musiciens (le top).** Un joueur de kora, de sabar ou de mbira enregistre 1 à 2 minutes sur une boucle que tu lui donnes. Tu peux les trouver sur SoundBetter ou Fiverr (cherche « kora », « djembe loop », « mbira »), via les conservatoires, ou dans tes contacts au Sénégal. Fais **signer une cession de droits écrite** qui autorise l'usage dans un jeu vendu sur les stores. C'est ce qui rendra le jeu unique.
2. **Banques libres de droits.** Sur **Pixabay Music**, les musiques sont gratuites, même pour un usage commercial, et peuvent être intégrées à un jeu. Il est seulement interdit de revendre les fichiers seuls. Cherche par exemple « afrobeat », « kora », « highlife », « gnawa », « amapiano », « taarab », « desert blues ». Sur **Free Music Archive** et **ccMixter**, vérifie la licence de chaque morceau : ne prends **jamais** de licence « NC » (non commercial), puisque le Passeport Premium est payant. Le « BY » oblige aussi à créditer l'artiste dans le jeu.
3. **Musique générée par IA.** Avec **Suno**, il faut un **abonnement payant** (Pro ou Premier) au moment où le morceau est créé. Seuls les morceaux téléchargés depuis Suno dans le quota du mois (20 sur Pro, 60 sur Premier) ont les droits commerciaux. Les morceaux faits avec le plan gratuit restent à usage personnel, et s'abonner après coup ne régularise pas un morceau déjà créé. Garde une trace de ton abonnement et de la date de chaque téléchargement. Exemple de description : « 100 BPM Senegalese mbalax loop, sabar drums, tama talking drum, xalam guitar, instrumental, no vocals, seamless loop ».
4. **À éviter :** les morceaux de vrais artistes (Youssou N'Dour, Fela…) sans licence, les extraits trouvés sur YouTube, et les enregistrements ethnographiques sans autorisation. Un jeu peut être retiré des stores pour ça.

### Quelle musique pour quel endroit (résumé du bilan)

| Région | Sonorités à chercher |
|---|---|
| Maghreb | gnaoua (guembri, qraqeb) à Marrakech, chaâbi à Alger, raï à Oran, malouf à Tunis, mezoued pour la fête |
| Sahara et Sahel | blues touareg (guitare, tendé), imzad, tidinit maure |
| Ouest | mbalax (sabar) à Dakar, kora et ngoni dans le Mandé, balafon en Guinée et au Burkina, highlife et afrobeats au Ghana et au Nigeria, coupé-décalé à Abidjan, vodoun au Bénin, morna et funaná au Cap-Vert |
| Centre | rumba et ndombolo (guitare sébène), makossa et bikutsi au Cameroun, harpe ngombi au Gabon, polyphonies aka |
| Est et Corne | benga (Kenya), taarab (Zanzibar, Lamu), bongo flava (Dar es Salaam), tizita et éthio-jazz (Éthiopie), tambours du Burundi |
| Austral | amapiano, mbaqanga et isicathamiya (Afrique du Sud), mbira (Zimbabwe), marrabenta et timbila (Mozambique), famo (Lesotho) |
| Océan Indien | séga (Maurice), maloya (La Réunion), salegy (Madagascar), twarab (Comores), moutya (Seychelles) |

La colonne « Musique conseillée » du bilan donne le détail pays par pays.

## 4. Ce que le code fait déjà sans fichier

- Chaque pays a sa musique 8-bit, jouée par ses instruments (kora, balafon, oud, mbira…).
- **Nouveau :** certains lieux prennent le style d'une région voisine. Le Sahara algérien, libyen, tchadien et marocain sonne touareg. Lamu et Mombasa sonnent taarab. Le Masai Mara, Amboseli et le Serengeti prennent les chants maasaï. Tombouctou et Gao sonnent blues du désert. Abou Simbel prend la musique nubienne. La liste est dans `MUSIC_PLACE`, en bas de `src/music.js`, et on peut l'enrichir : `'nom du lieu':'code du pays dont on prend le style'`.
