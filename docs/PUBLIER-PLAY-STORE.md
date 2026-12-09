# Publier Afrika Odyssey sur Google Play

Compte personnel récent : Google impose un **test fermé de 14 jours avec au moins 12 testeurs** avant la production. Le calendrier réaliste est donc :

| Jour | Étape |
|---|---|
| J0 | Secrets GitHub → build de l'AAB → fiche Play → test fermé envoyé en examen |
| J0 à J2 | Examen Google du test fermé, puis invitation des testeurs |
| J1 à J15 | 12 testeurs (ou plus) inscrits et qui jouent, **sans interruption** |
| J15 | Demande d'accès à la production (questionnaire) |
| J16 à J22 | Examen, puis publication publique |

## 1. Ajouter les secrets de signature (5 min)
Dépôt GitHub → **Settings → Secrets and variables → Actions → New repository secret**. Crée 4 secrets avec les valeurs du fichier `github-secrets-afrika-odyssey.txt` (fourni à part, jamais dans le dépôt) :
`ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD`.

## 2. Compiler l'application (10 min)
Onglet **Actions → « Android release (AAB + APK signés) » → Run workflow** (version `1.0.0`).
À la fin, télécharge l'artefact : il contient
- `afrika-odyssey-1.0.0-N.aab` : le fichier à envoyer sur Google Play ;
- `afrika-odyssey-1.0.0-N.apk` : pour l'installer directement sur ton téléphone et le tester.

Chaque nouveau build a automatiquement un numéro de version plus grand (le numéro du run GitHub).

## 3. Mettre la politique de confidentialité en ligne
Google exige une URL publique. Au choix :
- **Netlify** (recommandé, gratuit) : « Add new site → Import from GitHub », choisis le dépôt. `netlify.toml` est déjà prêt. L'URL sera `https://<nom>.netlify.app/privacy.html` et le jeu web sera jouable sur `https://<nom>.netlify.app/`.
- Ou n'importe quelle page publique contenant le texte de `public/privacy.html`.

## 4. Créer l'application dans la Play Console
**Créer une application** :
- nom `Afrika Odyssey`, langue par défaut Français ;
- Jeu, Gratuit (avec achats intégrés) ;
- coche les déclarations.

Ensuite, remplis **Tableau de bord → Configurer votre application** avec `store/fiche-play-store.md` :
- Règles de confidentialité → l'URL de l'étape 3 ;
- Accès à l'application → toutes les fonctionnalités sont accessibles sans identifiant (le Premium est un achat Google Play) ;
- Annonces → **oui** (AdMob, voir l'étape 4 quater) ;
- Classification du contenu → questionnaire (réponses dans la fiche) ;
- Public cible → **13 ans et plus** conseillé tant qu'il y a des pubs : avec des moins de 13 ans, le jeu entre dans le programme « Familles » (règles de pub plus strictes, examen plus long) ;
- Sécurité des données → historique des achats + **identifiants de l'appareil (identifiant publicitaire), partagés avec Google AdMob pour la publicité**, chiffrés en transit, pas de suppression sur demande (aucun compte) ;
- Applications gouvernementales, financières, santé → non ;
- Fiche principale (français) → textes, icône `store/icon-512.png`, bannière `store/feature-graphic-1024x500.png`, captures `store/screenshots/fr/`.
- **Traductions → Ajouter : anglais (en-US)** → textes anglais de la fiche, bannière `store/feature-graphic-1024x500-en.png`, captures `store/screenshots/en/`.

## 4 bis. Créer le Passeport Premium (achat intégré)
Les produits intégrés ne peuvent être créés **qu'après le premier envoi d'un AAB** (qui contient la bibliothèque de paiement) :
1. Envoie d'abord un AAB sur **Tests internes** (piste la plus rapide, pas d'examen long).
2. **Monétiser → Produits → Produits intégrés → Créer** : ID `passeport_premium` (exactement), prix 4,99 €, puis **Activer**.
3. **Paramètres → Test des licences** : ajoute ton adresse Gmail et celles de quelques testeurs. Ils pourront « acheter » avec une carte de test, sans être débités.
4. Sur le téléphone (app installée depuis le lien de test, pas l'APK) : BOUTIQUE → ACHETER → le mode Aventure et les 8 pays Premium s'ouvrent. Désinstalle / réinstalle → RESTAURER MES ACHATS doit tout rendre.

## 4 quater. Publicités AdMob (30 min)
1. Crée un compte sur **admob.google.com** avec le même compte Google, puis **Applications → Ajouter** : Android, « publiée sur Google Play : non » pour l'instant.
2. Copie l'**ID d'application** (`ca-app-pub-XXXX~YYYY`) dans `android/app/src/main/AndroidManifest.xml` (ligne `com.google.android.gms.ads.APPLICATION_ID`).
3. Crée 2 **blocs d'annonces** : « Récompensé » (+1 vie) et « Interstitiel » (après certaines fins de partie). Copie leurs ID dans `src/pub.js` (`ADS.reward`, `ADS.inter`) et mets `ADS.test = false`.
4. **Confidentialité et messages → RGPD** : crée le message de consentement européen (le jeu l'affiche tout seul au premier lancement).
5. Ajoute le fichier **app-ads.txt** que donne AdMob à la racine du site (`public/app-ads.txt`) et indique l'adresse du site dans la fiche Play.
6. Tant que `ADS.test` est à `true`, seules des pubs de test s'affichent : ne clique jamais sur tes propres vraies pubs (compte AdMob suspendu).

## 4 ter. Profil de paiement
**Paramètres → Profil de paiement** : obligatoire pour vendre. Google demande une adresse, un compte bancaire et des informations fiscales.

## 5. Lancer le test fermé (le plus important pour la date de sortie)
**Tester → Tests fermés → Alpha → Créer une version** :
1. Accepte **Play App Signing** (Google garde la clé de l'application ; la tienne n'est que la clé d'upload).
2. Envoie le fichier `.aab`, nom de version `1.0.0`, notes de version.
3. Onglet **Testeurs** : crée une liste d'e-mails (comptes Google) ou un Google Group avec **au moins 12 personnes**, idéalement 15 à 20 pour avoir de la marge.
4. **Pays** : choisis les pays visés.
5. Envoie en examen. Une fois validé, partage le **lien d'inscription** aux testeurs : ils doivent cliquer « Devenir testeur », installer l'app depuis Play et y jouer un peu plusieurs jours.

Les 14 jours ne comptent que si les 12 testeurs restent inscrits **en continu**. Si l'un d'eux se désinscrit, garde de la marge.

## 6. Demander l'accès à la production (après 14 jours)
**Tableau de bord → Demander l'accès à la production**. Réponds aux questions :
- comment tu as recruté les testeurs ;
- les retours que tu as reçus ;
- ce que tu as corrigé.

Après validation, **Production → Créer une version** : réutilise le même AAB ou un plus récent.

## 7. Mises à jour suivantes (automatiques)
1. Crée un compte de service Google Cloud avec l'accès « Release manager » dans la Play Console (Utilisateurs et autorisations).
2. Ajoute son JSON dans le secret `PLAY_SERVICE_ACCOUNT_JSON`.
3. Ensuite, chaque `Run workflow` (ou tag `v1.0.1`) envoie l'AAB directement sur la piste choisie (`internal`, `alpha`, `beta` ou `production`).

## Notes
- **Cible Android 16 (API 36)**, minimum Android 7 (API 24).
- **Paysage** sur téléphone (`sensorLandscape`) ; Android 16 laisse tourner librement sur tablettes et pliables, le jeu s'adapte.
- **Permissions** : paiement Google Play (`BILLING`, ajoutée par la bibliothèque) et notifications (`POST_NOTIFICATIONS`, demandée seulement si le joueur active le rappel). Pas d'alarme exacte (retirée du manifeste).
- **Plugins** : `@capgo/native-purchases` (Google Play Billing 9), `@capacitor/local-notifications` et `@capacitor-community/admob` 8.4.2 (pubs). Après une mise à jour des plugins : `npx cap sync android`.
- **Premium** : vérifié à chaque démarrage auprès de Google Play (un remboursement le retire). Sur le site web, le Premium n'existe pas : la boutique renvoie vers l'appli.

## Checklist à faire sur un vrai téléphone (test fermé)
- [ ] Le jeu démarre en paysage, plein écran, boutons A / B confortables, rien sous l'encoche.
- [ ] Bouton retour Android : pause en jeu, retour au menu ailleurs, quitter depuis le titre.
- [ ] Défi du jour : bon pays au départ, récompense +250 une seule fois.
- [ ] Série de jours : revenir le lendemain → toast « SÉRIE 2 JOURS ».
- [ ] Boutique : prix en euros affiché depuis Google Play, achat test, restauration après réinstallation.
- [ ] Débloquer un pays bonus avec les cauris, puis le croiser en partie.
- [ ] Rappel du soir : autorisation demandée, notification reçue vers 18 h 30, désactivation.
- [ ] Mettre l'appli en arrière-plan pendant une partie : pause automatique, son coupé.
- [ ] Galerie, passeport, stats, tuto, AIDE en paysage.
- [ ] Pubs de test : à la dernière vie, « REGARDER UNE PUB : +1 VIE » → la vidéo de test → on repart ; une pub plein écran au plus 1 fin de partie sur 3 (à partir de la 4e partie) ; aucune pub après achat du Premium.
- [ ] Formulaire de consentement RGPD affiché au premier lancement (téléphone réglé en Europe).
