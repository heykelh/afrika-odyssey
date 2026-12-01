# Tests automatiques d'Afrika Odyssey

| Batterie | Outil | Où | Nombre |
|---|---|---|---|
| 🧪 Données : 75 pays, 607 lieux, monuments, styles, animaux, musique, traductions | Playwright | `tests/game/data.spec.mjs` | 76 |
| 🎨 Visuels : chaque lieu de chaque pays en jour / coucher / nuit, 106 monuments, 28 ennemis, 15 boss, 11 animaux, 400 personnages, icônes — détection d'image vide, d'écran uni, de couleur manquante (magenta) | Playwright | `visual.spec.mjs` | 135 |
| 🎮 Gameplay : saut, double saut, glissade, dégâts, bouclier, fin de partie, cauris, vie à 100, paliers 500…2500, 10 bonus dont MAMA AFRIKA, portails (saut / sol / double saut), lieu culte, sauvegarde, pause, écrans, anglais | Playwright | `gameplay.spec.mjs` | 33 |
| 🤖 Bots : 40 parties simulées en accéléré (200 la nuit) avec contrôle d'invariants, partie sans triche, « singe » de 5 000 actions | Playwright | `bots.spec.mjs` | 42 |
| 🔥 Stress : 300 ennemis, 3 000 particules, partie de 30 min (2 h la nuit), 200 changements de musique, fuite mémoire | Playwright | `stress.spec.mjs` | 5 |
| ⚡ Performance : chargement < 4 s, ≥ 45 img/s, coût d'une image, téléphone lent (CPU ÷ 4) | Playwright | `perf.spec.mjs` | 4 |
| 📱 Compatibilité : titre, lancement au doigt, taille du canvas, saut tactile, 10 s de jeu, rotation, arrière-plan | Playwright | `compat.spec.mjs` | 7 par appareil |
| 🔒 API : méthodes, validation, injections, robots, anti-abus, taille, canaux en panne + fuzzing de 1 000 corps aléatoires | Vitest + fast-check | `tests/unit/api.test.mjs` | 17 |
| 🔒 Build & sécurité : CSP, SEO, fichiers, service worker, en-têtes Vercel, secrets, fonctions en double, couleurs invalides | Vitest | `tests/unit/build.test.mjs` | 14 |
| ⚡ Lighthouse (perf, SEO, bonnes pratiques) · k6 (charge sur le site en ligne) · OWASP ZAP (scan de sécurité) | | `extended.yml` | nuit |

**Navigateurs** : Chromium et WebKit (moteur de Safari, iPhone 13) à chaque push ; la nuit en plus Firefox, Pixel 7, iPad, écran HD et petit écran.
**Total** : ≈ 465 tests à chaque push (+ 1 000 cas de fuzzing), ≈ 665 la nuit.

## Lancer en local
```
npm test              # unitaires + jeu (Chromium + WebKit si installés : npx playwright install chromium webkit)
npm run test:unit     # Vitest seulement
npx playwright test --project=chromium      # un seul navigateur
npx playwright show-report                  # rapport HTML
```

## Bloquer la mise en production si un test critique échoue (Vercel Deployment Checks)
1. Pousse le code : le workflow **Tests** doit apparaître dans l'onglet Actions de GitHub et passer au vert une première fois.
2. Vercel → projet → **Settings → Build and Deployment → Deployment Checks → Add Checks** → choisis **GitHub** puis le check **Tests critiques**.
3. Vercel → **Settings → Environments → Production** : vérifie que l'assignation automatique du domaine de production est activée.

Ensuite, à chaque push : Vercel construit le déploiement, mais ne le met sur `afrika-odyssey.vercel.app` qu'une fois **Tests critiques** au vert. S'il est rouge, l'ancienne version reste en ligne.

## Bugs déjà trouvés par ces tests
- Gel du jeu la nuit dans les pays dont le drapeau a une couleur écrite en format court (`#fff`) — corrigé.
- Rue des potiers de Nabeul : erreur à chaque image (index négatif) — corrigé.
- Sahara : monument « caravane » inexistant — corrigé.
- Nouveau cauri jamais affiché (une ancienne fonction du même nom l'écrasait) — corrigé, et test anti-doublon ajouté.
- Particules sans limite, sons créés quand le son est en pause (iPhone) — corrigés.

## Galerie et HUD (v20)
- `tests/game/gallery.spec.mjs` : bouton ▶ JOUER, HUD sur son calque `#hudcv` (jamais tramé), nouveau cauri, royaumes d'autrefois sans gratte-ciel ni motos, et **chaque lieu de chaque pays en jour / coucher / nuit** affiché via la galerie (≈ 1 900 scènes, 5 tests).

## Progression et boutique (v21)
- `tests/game/meta.spec.mjs` (12 tests) : 20 pays bonus répartis 3 / 9 / 8, aucun pays fermé tiré en partie (3 000 tirages), déblocage aux cauris, Premium impossible sur le web même en trichant, boutique, fin de partie → porte-monnaie, défi du jour (déterministe, récompensé une fois), série de jours, titres, aides des pouvoirs, galerie verrouillée / mode créateur, traduction anglaise.

## Cultures, Kankourang, Bida, codes (v22)
- `tests/game/culture.spec.mjs` :
  - une culture par pays réel (format, longueur) ;
  - l'événement culture et sa carte (Sénégal, Mali, Éthiopie, Bénin), jamais dans un pays sans culture ;
  - l'épreuve du Kankourang, Bida à 7 têtes (une tête de moins à chaque coup) ;
  - la GALERIE visible sur le titre en paysage.
- `tests/unit/codes.test.mjs` : génération et vérification des codes, falsification (500 essais), normalisation, codes annulés, API `/api/redeem`, limite anti force brute.
