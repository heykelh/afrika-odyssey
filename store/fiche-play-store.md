# Fiche Google Play · Afrika Odyssey (v21 : gratuit + Passeport Premium)

Le jeu est **bilingue** (français / anglais, choisi selon la langue du téléphone, modifiable dans le menu).
Langue par défaut de la fiche : **français (France) – fr-FR**. Ajoute aussi la fiche **anglais (États-Unis) – en-US** fournie en bas.

## Identité
| Champ | Valeur |
|---|---|
| Nom de l'application (30 car. max) | `Afrika Odyssey` |
| Identifiant (définitif) | `com.heykelh.afrikaodyssey` |
| Type | Jeu |
| Catégorie | Jeux › Arcade *(ou Aventure)* |
| Tags conseillés | Course sans fin, Rétro, Pixel art, Plateforme, Éducatif |
| Gratuit / payant | **Gratuit** (avec achats intégrés) |
| Annonces | **Oui, l'application contient des annonces** (Google AdMob : vidéo récompensée au choix, interstitiel rare ; aucune pub avec le Passeport Premium) |
| Achats intégrés | **Oui** : un seul produit, le Passeport Premium (achat unique) |
| E-mail de contact | *ton adresse* (obligatoire, visible publiquement) |
| Politique de confidentialité | `https://afrika-odyssey.vercel.app/privacy.html` |

## Produit intégré à créer (Monétiser › Produits › Produits intégrés)
| Champ | Valeur |
|---|---|
| ID du produit (définitif, doit être exactement celui-ci) | `passeport_premium` |
| Type | Produit unique (non consommable) |
| Nom | Passeport Premium |
| Description | 8 pays bonus de légende (Kongo, Dahomey, Bénin-Edo, Saba, Prêtre Jean, Soléya, Kanem-Bornou, Kilwa) et le mode Aventure. |
| Prix | 4,99 € (Google calcule les autres pays) |

Le jeu lit le prix réel depuis Google Play : si tu changes le prix, rien à modifier dans le code.

## Description courte (80 car. max)
```
Le tour de l'Afrique en 8-bit : 55 pays, royaumes de légende, défis du jour !
```

## Description complète (4000 car. max)
```
Fais le tour de l'Afrique dans un vrai jeu rétro 8-bit, façon console des années 80 !

AFRIKA ODYSSEY est une course sans fin à travers les 55 pays d'Afrique. Régulièrement, un portail magique t'emmène dans un nouveau pays tiré au hasard : jamais deux fois le même voyage.

600+ LIEUX RÉELS
Les pyramides de Gizeh, l'île de Gorée, le Kilimandjaro, Tombouctou, les chutes Victoria, Lalibela, le lac Rose… Chaque lieu a son décor de jour, de coucher de soleil et de nuit, ses monuments, ses animaux et sa petite histoire.

UN DÉFI CHAQUE JOUR
Chaque jour, un nouveau pays et un nouvel objectif, le même pour tout le monde. Reviens chaque jour pour faire grandir ta série et gagner toujours plus de cauris.

20 PAYS BONUS À OUVRIR
Les grands royaumes de l'histoire (Kemet, Koush, Carthage, Aksoum, l'empire du Mali de Mansa Moussa, le Grand Zimbabwe, les Ashanti, les Zoulous…), le pays massaï et le Sahara. Trois sont offerts, neuf s'ouvrent avec les cauris gagnés en jouant.

TA TENUE CHANGE À CHAQUE PAYS
Boubou, kente, pagne, djellaba, shuka massaï… ton héros ou ton héroïne enfile la tenue traditionnelle de chaque pays. Personnalise sa peau, sa coiffure et son prénom.

UNE MUSIQUE PAR PAYS
Raï, mbalax, highlife, afrobeat, gnaoua, maloya, mbira… chaque pays a sa musique 8-bit, plus des ambiances : vagues, souk, oiseaux, grillons la nuit.

DES BOSS, DES POUVOIRS, DES SURPRISES
Le roi lion, le chameau fou, le sphinx gardien… Saute-leur dessus pour gagner leur pouvoir. Fête des masques, jour de marché, grande migration, taxi-brousse, et MAMA AFRIKA qui te rend invincible !

COLLECTIONNE TOUT
Un passeport à tamponner, des souvenirs à trouver dans chaque pays, une galerie qui se dévoile lieu après lieu, et 16 titres à gagner, de « Voyageur » à « Légende du continent ».

PASSEPORT PREMIUM (ACHAT UNIQUE, FACULTATIF)
8 pays bonus de légende (Kongo, Dahomey, Bénin-Edo, Saba, Prêtre Jean, Soléya et son armure solaire, Kanem-Bornou, Kilwa) et le mode AVENTURE : un vrai jeu de plateforme avec 8 lieux par pays et des boss. Pas d'abonnement.

EN FRANÇAIS ET EN ANGLAIS · SANS PUB · SANS COMPTE · HORS LIGNE
Aucune publicité, aucun compte, aucune connexion nécessaire pour jouer. Ta progression reste sur ton téléphone.

Un jeu pour s'amuser et découvrir l'Afrique, son histoire et ses cultures. Bon voyage !
```

## Visuels (dossier `store/`)
| Élément | Fichier | Format exigé |
|---|---|---|
| Icône | `icon-512.png` | 512 × 512 PNG |
| Image de présentation | `feature-graphic-1024x500.png` (+ `-en`) | 1024 × 500 |
| Captures téléphone (2 à 8) | `screenshots/fr/` et `screenshots/en/` | 1920 × 1080 (16:9) |

**Captures conseillées, dans cet ordre (8 max)** : `11-runner-cauris`, `02-nuit-kenya`, `10-defi-du-jour`, `07-portail`, `05-runner-fete`, `12-galerie`, `04-soleya`, `13-boutique`.
Les captures du mode Aventure (`01`, `03`) restent utilisables : c'est du contenu Premium réel du jeu.

## Sécurité des données (Data safety)
Version prudente conseillée (la bibliothèque Google Play Billing est incluse) :
- L'application collecte-t-elle ou partage-t-elle des données ? → **Oui**
- Type : **Informations financières › Historique des achats** → **Collectées**, **non partagées**
  - Traitement éphémère : non · Obligatoire (l'achat du Premium en dépend) · Finalité : **Fonctionnalité de l'application**
- Chiffrées en transit : **Oui** (géré par Google Play)
- Suppression : l'utilisateur peut demander la suppression ; en pratique rien n'est stocké chez toi
- Tout le reste : **non** (pas de compte, pas de position, pas de statistiques dans l'appli Android)

## Classification du contenu (questionnaire IARC)
Catégorie : **Jeu**. Réponses conseillées :
- Violence : **oui, violence fantastique / cartoon légère** (on saute sur des animaux et des boss, sans sang)
- Sang, contenu sexuel, langage grossier, drogues, alcool, tabac, jeux d'argent : **non**
- Interaction entre utilisateurs, partage de position : **non**
- **Achats numériques : oui**
- Résultat attendu : PEGI 3 ou 7 / Tout public, mention « Achats intégrés »

## Public cible
- Conseillé au lancement : **13-15, 16-17, 18+**.
- Inclure les moins de 13 ans fait entrer l'appli dans le programme « Familles » (règles plus strictes sur les achats et la fiche). Le jeu y est compatible (pas de pub, pas de collecte), mais commence sans pour passer l'examen plus vite ; tu pourras l'ajouter ensuite.

## Notifications
Le « rappel du soir » est **désactivé par défaut**. Il ne s'active que si le joueur appuie sur « 🔔 RAPPEL DU SOIR » dans AIDE, et Android demande alors l'autorisation. Aucune alarme exacte n'est demandée.

---

## English
**Short description**
```
Tour Africa in 8-bit: 55 countries, legendary kingdoms, daily challenges!
```
**Full description**
```
Travel across Africa in a real retro 8-bit game!

AFRIKA ODYSSEY is an endless run through all 55 African countries. Magic portals keep warping you to a new random country: never the same trip twice.

600+ REAL PLACES
The pyramids of Giza, Gorée Island, Kilimanjaro, Timbuktu, Victoria Falls, Lalibela, the Pink Lake… Every place has day, sunset and night scenery, monuments, animals and a little story.

A NEW CHALLENGE EVERY DAY
Every day, a new country and a new goal, the same for everyone. Come back daily to grow your streak and earn more cowries.

20 BONUS LANDS TO OPEN
Great historic kingdoms (Kemet, Kush, Carthage, Aksum, Mansa Musa's Mali Empire, Great Zimbabwe, Ashanti, Zulu…), Maasailand and the Sahara. Three are free, nine open with the cowries you earn by playing.

A NEW OUTFIT IN EVERY COUNTRY
Boubou, kente, wrap, djellaba, Maasai shuka… your hero wears each country's traditional outfit. Customise skin, hair and name.

MUSIC FOR EVERY COUNTRY
Raï, mbalax, highlife, afrobeats, gnawa, maloya, mbira… 8-bit music for each country, plus ambient sounds.

BOSSES, POWERS, SURPRISES
The lion king, the crazy camel, the sphinx guardian… Jump on them to win their power. Mask dance, market day, great migration, bush taxi, and MAMA AFRIKA who makes you invincible!

COLLECT EVERYTHING
A passport to stamp, souvenirs in every country, a gallery that reveals itself place by place, and 16 titles to earn, from "Traveller" to "Legend of the continent".

PREMIUM PASSPORT (OPTIONAL ONE-TIME PURCHASE)
8 legendary bonus lands (Kongo, Dahomey, Benin-Edo, Sheba, Prester John, Soléya and its solar armour, Kanem-Bornu, Kilwa) and ADVENTURE mode: a real platformer with 8 places per country and bosses. No subscription.

ENGLISH AND FRENCH · NO ADS · NO ACCOUNT · OFFLINE
No ads, no account, no connection needed to play. Your progress stays on your phone.

A game to have fun while discovering Africa, its history and cultures. Enjoy the journey!
```
**In-app product** : name `Premium Passport`, description `8 legendary bonus lands and Adventure mode.`
