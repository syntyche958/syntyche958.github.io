# Portfolio — Syntyche Djuissi

Site vitrine codé à la main (HTML, CSS, JavaScript), dans le style de mon premier portfolio :
accueil bleu nuit avec console animée, puis un parcours en 7 « zones » : Profil, Expérience, Parcours,
Compétences, Projets, Veille, Contact. Le menu reste court (5 liens) : Profil, Compétences, Projets, Veille, Contact.
Aucune bibliothèque externe ni CDN : le site fonctionne même hors ligne et se charge très vite.

## Structure
```
index.html                 → contenu de toutes les rubriques
css/style.css              → tout le style (couleurs en haut du fichier, dans :root)
js/main.js                 → menu, console animée, fond animé, apparitions, formulaire, copie de l'e-mail
js/effets.js               → animations : barre de lecture, titres « décodés », cartes 3D, compteurs, frise
js/projets-data.js         → ✏️ TES PROJETS : textes, captures, vidéos, liens
js/projets.js              → cartes, filtres et carrousel (rien à modifier)
assets/projets/<projet>/   → captures (.webp), un dossier par projet
assets/fonts/              → polices Inter et JetBrains Mono hébergées en local
assets/CV_Syntyche_Djuissi.pdf
```

## Ajouter ou modifier un projet
Tout se passe dans **`js/projets-data.js`**.

- **Images** : mets le fichier dans `assets/projets/<id-du-projet>/`, puis ajoute-le dans `images` :
  `{ src: "assets/projets/mealapp/2.webp", alt: "Ce qu'on voit sur la capture" }`
- **Vidéo** : `{ video: "assets/projets/unity/demo.mp4", poster: "assets/projets/unity/apercu.webp", alt: "…" }`
- Dès qu'un projet a 2 images ou plus, les flèches ‹ › et les points apparaissent.
  On peut aussi glisser au doigt (mobile), à la souris, ou utiliser les flèches du clavier.
- Un champ vide (`""`) n'est pas affiché. Un lien qui contient `TODO` n'est pas affiché.
- `vedette: true` = grande carte sur toute la largeur (2 projets maximum).

Conseils pour les médias : captures en .webp (https://squoosh.app, qualité 80),
vidéos en .mp4 de moins de 5 Mo (HandBrake, préréglage « Fast 720p30 »).

## Modifier l'atelier de développement
Les 4 cartes (Langages, Web & frameworks, Données, Méthodes & outils) sont dans `index.html`, zone 04 « Compétences ».
Pour ajouter une technologie, ajoute une ligne `<li>…</li>` dans la liste de la carte.

## Animations
Barre de progression en haut, mots du titre qui apparaissent un à un, titres de zone qui se
« décodent » comme dans un terminal, cartes qui s'inclinent en 3D sous la souris,
boutons magnétiques, frise du parcours qui se dessine au défilement, filigranes en profondeur.
Toutes se désactivent automatiquement si le visiteur a demandé à réduire les animations dans son système.

## Avant le rendu (1/12, 23h59)
- [x] LinkedIn et formulaire Formspree reliés
- [ ] **Mettre le site en ligne** (voir « Mise en ligne » plus bas) et déposer le lien sur Moodle
- [ ] **Tester le formulaire une fois en ligne** : envoie-toi un message ; au premier envoi, Formspree demande de confirmer ton adresse
- [ ] **CV** : ajouter l'adresse du portfolio dans le CV (demandé par la consigne), puis remplacer `assets/CV_Syntyche_Djuissi.pdf`
- [ ] **Projets** (`js/projets-data.js`) : nombre de personnes (exigé par la consigne), rôle et dates
- [ ] **Veille** : écrire les 3 notes avec tes mots (la consigne demande des textes originaux)
- [ ] **GitHub** : profil soigné et README clairs sur les dépôts cités

## Qualité mesurée (29/11/2026)
- Lighthouse : 100 / 100 / 100 / 100 sur ordinateur et sur mobile
- axe (accessibilité WCAG 2.1 AA) : 0 erreur, sur ordinateur, sur mobile et avec animations réduites

## Mise en ligne gratuite (GitHub Pages)
1. Crée un dépôt nommé `syntyche958.github.io` et pousse tout le dossier dedans.
2. Le site est en ligne à `https://syntyche958.github.io`.
3. Nom de domaine perso (facultatif) : *Settings → Pages → Custom domain*.
