# Site de Valérie Garzenne Bogeard – Coaching, Hypnose, Formation

Site vitrine statique (HTML, CSS, JavaScript) prêt pour **GitHub Pages**.

## Contenu

| Fichier | Page |
|---|---|
| `index.html` | Accueil |
| `hypnose.html` | Hypnose |
| `coaching.html` | Coaching de vie et business coaching |
| `soins-energetiques.html` | Soins énergétiques et quantiques |
| `formations.html` | Formations |
| `qui-suis-je.html` | Qui suis-je ? |
| `contact.html` | Contact et rendez-vous |
| `mentions-legales.html` | Mentions légales |
| `assets/css/style.css` | Styles et animations |
| `assets/js/main.js` | Traînée d'étoiles qui suit la souris |
| `assets/img/` | Photos, étoiles, QR code Médoucine |
| `sitemap.xml`, `robots.txt` | Référencement |

## Voir le site sur son ordinateur

```bash
python serve.py
```

Le navigateur s'ouvre sur http://localhost:8000.

## Mettre en ligne avec GitHub Pages

1. Créez un dépôt sur GitHub (par exemple `site-valerie`).
2. Envoyez tous les fichiers de ce dossier à la racine du dépôt :
   ```bash
   git init
   git add .
   git commit -m "Site Valérie Garzenne Bogeard"
   git branch -M main
   git remote add origin https://github.com/VOTRE-COMPTE/site-valerie.git
   git push -u origin main
   ```
3. Sur GitHub : **Settings › Pages › Source : Deploy from a branch**, branche `main`, dossier `/ (root)`.
4. Le site est en ligne quelques minutes plus tard sur `https://VOTRE-COMPTE.github.io/site-valerie/`.

### Utiliser le nom de domaine coaching-hypnose-formation.com

1. Dans **Settings › Pages › Custom domain**, saisissez `www.coaching-hypnose-formation.com` (GitHub crée le fichier `CNAME`).
2. Chez le registraire du domaine, créez un enregistrement **CNAME** `www` → `VOTRE-COMPTE.github.io`.
3. Cochez **Enforce HTTPS** une fois le certificat prêt.

## À compléter avant la mise en ligne

- `mentions-legales.html` : contact de l'éditrice, SIRET, hébergeur (GitHub Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis).
- `contact.html` (FAQ) : moyens de paiement et délai d'annulation.
