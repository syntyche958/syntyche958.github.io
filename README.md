# Portfolio — Syntyche Djuissi

**Site en ligne : https://syntyche958.github.io**

Portfolio de Syntyche Djuissi, étudiante en 3ᵉ année de BUT Informatique (parcours Réalisation d’applications)
à l’IUT Nord Franche-Comté, Belfort. Je recherche un stage de 14 à 16 semaines en développement d’applications,
du 18 janvier au 30 avril 2027.

## Contenu

Le site se présente comme un parcours en 7 zones :

| Zone | Contenu |
|---|---|
| 01 · Profil | Présentation, objectif, points forts, approche |
| 02 · Expérience | Stage de développeuse full-stack : application de gestion et de suivi des absences |
| 03 · Parcours | Formation, du baccalauréat au BUT Informatique |
| 04 · Compétences | Langages, web et frameworks, données, méthodes et outils |
| 05 · Projets | 7 projets, filtrables par catégorie, avec carrousel de captures |
| 06 · Veille | Notes de veille technologique |
| 07 · Contact | Formulaire, e-mail, GitHub, LinkedIn et CV |

## Fonctionnalités

- Projets générés à partir d’un fichier de données (`js/projets-data.js`) : cartes, filtres et carrousel d’images
  (flèches, points, glisser au doigt ou à la souris, flèches du clavier)
- Formulaire de contact avec validation en direct, choix du sujet et compteur de caractères, relié à Formspree
- Copie de l’adresse e-mail en un clic
- Menu fixe qui indique la rubrique en cours, menu mobile accessible au clavier
- Animations : console qui s’écrit toute seule, titres « décodés », cartes inclinables en 3D, frise qui se dessine
  au défilement. Elles se désactivent si le visiteur a demandé moins d’animations dans son système.

## Technologies

- **HTML5** sémantique et accessible (ARIA, navigation au clavier, lien d’évitement)
- **CSS3** : Grid, Flexbox, variables CSS, `scroll-snap`, animations, responsive mobile
- **JavaScript** natif (ES2020) : `IntersectionObserver`, Canvas, API Clipboard, `fetch`
- Polices Inter et JetBrains Mono hébergées en local, images au format WebP

## Qualité

- **Lighthouse : 100** en performance, accessibilité, bonnes pratiques et SEO, sur ordinateur et sur mobile
- **0 erreur d’accessibilité** (axe, WCAG 2.1 AA), y compris sur mobile et avec les animations réduites

## Structure

```
index.html              page unique du portfolio
css/style.css           mise en forme (couleurs et thème dans :root)
js/projets-data.js      données des projets
js/projets.js           cartes, filtres et carrousel
js/main.js              menu, console animée, formulaire, copie de l’e-mail
js/effets.js            animations au défilement et au survol
assets/                 polices, captures des projets, CV, icône
```

## Lancer le site en local

Ouvrir `index.html` dans un navigateur suffit. Pour reproduire les conditions d’un vrai serveur :

```bash
python -m http.server 8000
# puis ouvrir http://localhost:8000
```

## Contact

- E-mail : syntychedjuissi@gmail.com
- LinkedIn : https://www.linkedin.com/in/syntyche-djuissi/
- GitHub : https://github.com/syntyche958
