# Afrika Odyssey

Jeu rétro 8-bit (style NES) à travers **55 pays d'Afrique** et **20 pays bonus** : runner infini ou aventure en plateforme, 600+ lieux réels, boss, mondes de nuit, une musique par pays.

- **Web** : site statique (PWA hors ligne) généré dans `dist/`.
- **Android** : application Capacitor `com.heykelh.afrikaodyssey` (cible Android 16 / API 36), publiée sur Google Play.

## Démarrer
```bash
npm ci
npm run build          # génère dist/
npm run serve          # http://localhost:8080
```

## Langues
Le jeu est écrit en français ; `src/i18n.js` le traduit en anglais (interface, textes du canvas, pages) et `src/en1-4.js` + `src/en_mon.js` contiennent le contenu anglais des 75 destinations. Langue choisie automatiquement selon le navigateur/téléphone, bouton ENGLISH / FRANÇAIS sur l'écran titre.

## Structure
| Dossier | Contenu |
|---|---|
| `src/` | Code du jeu (JavaScript sans framework) et `shell.html` |
| `public/` | Polices locales, icônes, manifeste PWA, `_headers` (en-têtes de sécurité), politique de confidentialité |
| `scripts/` | `build.mjs` (assemblage, empreinte du JS, service worker, sitemap), `serve.mjs` |
| `android/` | Projet Android natif (Capacitor) |
| `resources/` | Sources des icônes et de l'écran de démarrage Android |
| `store/` | Fiche Play Store : textes, icône 512, bannière, captures |
| `.github/workflows/` | CI web + build Android signé (AAB / APK) |
| `docs/` | Guide de publication Play Store |

## Ordre des fichiers du jeu
`data → bonus → story2 → story → en1-4 → en_mon → i18n → flags → audio → hero → pixel → mobs → world → scenes → boss → fauna → game → adv → platform` (voir `scripts/build.mjs`). Tout est encapsulé dans une IIFE en mode strict.

## Sécurité
- Aucune dépendance au runtime, aucun script tiers, aucune requête réseau pendant le jeu.
- Content-Security-Policy stricte (`script-src 'self'`), en-têtes HSTS / nosniff / frame-ancestors dans `public/_headers`.
- Android : aucune permission (même pas Internet), débogage WebView désactivé en release.
- La clé de signature n'est **jamais** dans le dépôt : elle vient des secrets GitHub (voir `docs/PUBLIER-PLAY-STORE.md`).

## Migrer / héberger ailleurs
`dist/` est un site 100 % statique : il marche sur Netlify (`netlify.toml` fourni), Cloudflare Pages (lit `_headers`), Vercel, un bucket S3/GCS + CDN, ou n'importe quel serveur web.

## Licences
Code et graphismes : © heykelh, tous droits réservés. Police « Press Start 2P » : SIL Open Font License 1.1 (`public/fonts/OFL.txt`).


## Tests, journal de bord et notifications
- `npm test` : tests automatiques (runner, aventure, tous les lieux jour/nuit, bonus, personnage, résistance aux erreurs). Lancés aussi sur GitHub à chaque push dans Chromium et WebKit (Safari iPhone).
- Journal de bord intégré (erreurs, gels, perf) et bouton « SIGNALER UN BUG » dans AIDE.
- Notifications de sessions de la version web : voir `docs/NOTIFICATIONS-ET-LOGS.md`.
- Ajouter des lieux détaillés : `docs/AJOUTER-UN-LIEU.md`.
