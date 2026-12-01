# Vendre le Passeport Premium : appli Android et site web

## Appli Android (Google Play) : Google Play Billing, obligatoire
La règle de Google Play : tout contenu payant **débloqué dans une appli du Play Store** doit être payé avec le système de paiement de Google Play. Un code acheté ailleurs et saisi dans l'appli est interdit (sauf programmes spéciaux UE / États-Unis / Japon). C'est pourquoi **l'appli Android n'a pas de champ « code »** : le bouton ACHETER passe par Google, qui encaisse, rembourse et restaure l'achat sur tous les appareils du joueur.

**Ton générateur de codes côté Android = les codes promo Google** : Play Console → Monétiser → Codes promotionnels → Créer → produit `passeport_premium`.
- Jusqu'à 500 codes par trimestre.
- Le joueur saisit le code dans le Play Store (ou via `https://play.google.com/redeem?code=…`).
- Au lancement suivant, le jeu voit l'achat, le confirme auprès de Google et active le Premium.
- Idéal pour les cadeaux, les testeurs, les influenceurs et les concours.

## Site web : tes propres codes AO-XXXX-XXXX-XXXX
Sur le site, Google n'intervient pas : tu vends comme tu veux (Stripe Payment Link, Lemon Squeezy, PayPal, ou en direct) et tu envoies un code.

### Installation (une seule fois)
1. Ouvre `CODE_SECRET-afrika-odyssey.txt` (fourni à part, jamais dans le dépôt).
2. Copie la même valeur à deux endroits :
   - **Vercel** → Settings → Environment Variables → `CODE_SECRET` (Production) → **Redeploy** ;
   - **GitHub** → Settings → Secrets and variables → Actions → `CODE_SECRET`.
3. Vérifie : `https://afrika-odyssey.vercel.app/api/redeem` doit afficher `"configured":true`.

### Générer des codes
- **Depuis ton téléphone ou ton PC** : GitHub → Actions → **Générer des codes Premium** → Run workflow.
  - Choisis le nombre de codes.
  - Laisse « premier numéro » vide : il est calculé automatiquement, sans doublon.
  - Télécharge l'artefact `codes-premium` : c'est un fichier CSV, supprimé de GitHub au bout de 3 jours.
- **En local** : `CODE_SECRET=… node scripts/codes.mjs 20 1000` → codes n° 1000 à 1019 dans `out/`.

Garde le CSV dans un tableur (colonnes « donné à » et « date ») : c'est ton registre de ventes.

### Annuler un code (remboursement, code partagé publiquement)
Vercel → `CODE_REVOKED` = les numéros séparés par des virgules (ex. `1003,1017`) → Redeploy. Au prochain lancement en ligne, le Premium de ce code est retiré.

### Bouton « ACHETER » sur le site
Dans `src/meta.js`, mets ton lien de paiement dans `WEB_BUY_URL` (par exemple un Stripe Payment Link). S'il est vide, seul le champ « J'AI UN CODE » s'affiche.
Pour aller plus loin, Stripe peut appeler une fonction Vercel après chaque paiement pour envoyer le code automatiquement par e-mail. Cette étape n'est pas faite.

### Sécurité
- Un code = 20 bits de numéro + 40 bits de signature HMAC-SHA256. Impossible d'en fabriquer un sans le secret.
- L'API autorise 10 essais par 10 minutes et par adresse : impossible de deviner un code.
- Un code partagé peut être réutilisé par d'autres personnes, d'où `CODE_REVOKED`.
- Le jeu web tourne dans le navigateur : un tricheur très motivé peut contourner n'importe quelle protection. Pour un jeu à 4,99 €, c'est un compromis raisonnable.
- **Si le secret fuit** : change-le aux deux endroits. Tous les anciens codes deviennent invalides.
