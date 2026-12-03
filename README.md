# Site de Valérie Garzenne Bogeard – Coaching, Hypnose, Formation

Site vitrine statique (HTML, CSS, JavaScript) prêt pour **GitHub Pages**.

## Contenu

| Fichier | Page |
|---|---|
| `index.html` | Accueil |
| `hypnose.html` | Hypnose |
| `arreter-de-fumer-hypnose.html` | Arrêter de fumer par l'hypnose |
| `stress-anxiete.html` | Stress et anxiété |
| `hypnose-sommeil.html` | Hypnose et sommeil |
| `english.html` | Sessions in English |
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

## Référencement : à faire après la mise en ligne

1. Brancher le domaine coaching-hypnose-formation.com sur le site.
2. Déclarer le site dans Google Search Console et y envoyer `sitemap.xml`.
3. Créer la fiche Google Business Profile (catégorie Hypnothérapeute, lien vers le site).
4. Demander des avis Google aux patients après les séances.
5. Mettre le lien du site sur Médoucine et les annuaires (mêmes nom, adresse et téléphone partout).

## Crédits photos

- Portrait de Valérie et photo de son chien : photos personnelles (détourées).
- Illustrations Unsplash (licence Unsplash, usage libre), affichées directement depuis Unsplash : Joshua Woroniecki, Tetiana Shyshkina, Tanja Cotoaga, Tyler Clemmensen, Dario Brönnimann, Lucas George Wendt, Veerle Contant, Jessica Mangano, Kelli McClintock.
