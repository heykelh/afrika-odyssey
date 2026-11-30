# Notifications de sessions, journal de bord et tests

## 1. Recevoir une notification à chaque partie (version web)

Le jeu envoie un **résumé anonyme** à la fonction Vercel `api/session.js`, qui te le transmet sur ton téléphone.
Choisis **un** canal (ou plusieurs) et ajoute ses variables dans **Vercel → Settings → Environment Variables**, puis **Redeploy**.

### Option A — ntfy (le plus simple, gratuit, sans compte)
1. Installe l’appli **ntfy** (iPhone / Android).
2. Invente un nom de sujet long et secret, ex. `afrika-odyssey-7f3k9q2x`. Dans l’appli : **+ → Subscribe to topic** → ce nom.
3. Dans Vercel : `NTFY_TOPIC` = `afrika-odyssey-7f3k9q2x`.
> Toute personne qui connaît le nom du sujet peut lire les messages : garde-le secret.

### Option B — Telegram
1. Dans Telegram, parle à **@BotFather** → `/newbot` → récupère le **token**.
2. Envoie un message à ton bot, puis ouvre `https://api.telegram.org/bot<TOKEN>/getUpdates` pour lire ton `chat.id`.
3. Dans Vercel : `TELEGRAM_BOT_TOKEN` et `TELEGRAM_CHAT_ID`.

### Option C — Discord
Salon → Modifier → Intégrations → Webhooks → copier l’URL → `DISCORD_WEBHOOK_URL`.

### Ce que contient une notification
Ville et pays (déduits par Vercel, IP non conservée), appareil et navigateur, durée de la session et temps de jeu, parties runner / aventure (score, pays traversés, cauris, monde atteint), pays découverts, perf (images/s, pire image, voix audio) et les erreurs ou gels éventuels avec l’état du jeu (pays, lieu, n° de pays).
Trois types : 🎮 session (quand le joueur quitte / change d’appli), ⚠️ bug détecté (immédiat), 🐞 rapport envoyé par le joueur (bouton dans AIDE).

Le joueur peut désactiver les stats dans **AIDE → STATS ANONYMES**. « Ne pas suivre » / Global Privacy Control sont respectés. L’appli Android n’envoie rien.

## 2. Journal de bord (dans le jeu)
- Toutes les erreurs sont capturées ; la boucle de jeu **ne s’arrête plus** sur une erreur.
- Un chien de garde détecte les gels (boucle arrêtée, page bloquée > 3,5 s).
- Les 80 derniers évènements restent sur l’appareil (`localStorage`, clé `afrikaOdyssey.log`).
- **AIDE → 🐞 SIGNALER UN BUG** : envoie le journal + un commentaire, et le copie dans le presse-papiers.

## 3. Tests automatiques
```
npm test                                  # build de test + tous les tests
BROWSERS=chromium SOAK=60 npm test        # endurance sur 60 pays
CHROME_PATH=/usr/bin/google-chrome npm test   # avec un Chrome déjà installé
```
Les tests : démarrage FR/EN, **rendu de tous les lieux de jour et de nuit**, endurance du runner à travers N pays (portails), 40 s de jeu par un robot, tous les bonus dont MAMA AFRIKA et les paliers de cauris, 12 mondes d’aventure d’affilée, 300 personnages, et la résistance aux erreurs.
Sur GitHub, le workflow **Tests** les lance à chaque push dans **Chromium et WebKit (moteur de Safari, iPhone 13 simulé)**. Rapports dans l’onglet Actions → artefact `test-results`.
