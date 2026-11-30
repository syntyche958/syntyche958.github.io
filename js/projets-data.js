/* =========================================================
   📁 TES PROJETS : c'est le SEUL fichier à modifier pour la section Projets.

   images : captures et vidéos, dans l'ordre d'affichage (dossier assets/projets/<id>/).
     - une image : { src: "assets/projets/absences/1.webp", alt: "Ce qu'on voit" }
     - une vidéo (si un jour tu en enregistres une) : { video: "assets/projets/<id>/demo.mp4", poster: "assets/projets/<id>/apercu.webp", alt: "…" }
     Dès 2 éléments, les flèches ‹ › apparaissent. Liste vide = illustration à la place.
   date, cadre, equipe, role : affichés sur la carte. Un champ vide ("") n'est pas affiché.
   liens : un lien qui contient "TODO" n'est pas affiché.
   categorie : web | iot | ia | creatif
   vedette: true = grande carte sur toute la largeur (ici : le stage).
   ========================================================= */

window.PROJETS = [
  {
    id: "absences",
    court: "Absences",                 // nom court affiché dans l’atelier
    vedette: true,
    categorie: "web",
    badge: "Stage",
    titre: "Gestion et suivi des absences",
    accroche: "Une application pour le personnel administratif de l’IUT : suivi des absences, détection des seuils, convocations et courriers.",
    date: "Mai – juillet 2026 · 8 semaines",
    cadre: "Stage à l’IUT Nord Franche-Comté, Belfort",
    equipe: "",                          // ✍️ ex. "Équipe de 3 stagiaires"
    role: "Développement full-stack : interface, API et base de données",
    technologies: ["Vue.js", "Vite", "Pinia", "Vuetify", "Node.js", "Express", "PostgreSQL", "JWT", "Tests d’intégration"],
    liens: [{texte: "voir github", url: "https://github.com/syntyche958/gestion-absences-stage"}],                      
    images: [
      { src: "assets/projets/absences/1.webp", alt: "Page de connexion de l’espace administratif de suivi des absences" },
      { src: "assets/projets/absences/2.webp", alt: "Tableau de bord : absences injustifiées, dossiers ouverts, actions à traiter et convocations en attente" },
      { src: "assets/projets/absences/3.webp", alt: "Liste des étudiants avec leur nombre d’absences et leur statut : rappel, avertissement ou sanction" },
      { src: "assets/projets/absences/4.webp", alt: "Suivi administratif : convocations et actions déclenchées après les seuils d’absences" },
      { src: "assets/projets/absences/5.webp", alt: "Courriers administratifs : avertissements et rappels, mode d’envoi et signature" }
    ]
  },


  {
    id: "carcassonne",
    court: "Carcassonne",
    categorie: "web",
    badge: "Projet en équipe",
    titre: "Festival Carcassonne d’autrefois",
    accroche: "Application web multi-rôles pour les visiteurs, les prestataires et les administrateurs d’un festival médiéval.",
    date: "",
    cadre: "SAÉ S3-S4, BUT Informatique",
    equipe: "",
    role: "",
    technologies: ["Vue.js", "JavaScript", "Node.js", "PostgreSQL"],
    liens: [{ texte: "voir github", url: "https://github.com/syntyche958/SAE-S3-S4-Manifestation" }],
    images: [
      { src: "assets/projets/carcassonne/1.webp", alt: "Page d’accueil « Carcassonne autrefois » avec le menu Prestataires et Activités et le bouton Voir la carte" },
      { src: "assets/projets/carcassonne/2.webp", alt: "Page Carte : filtres par date et heure, plan de la cité et liste des prestataires et activités" },
      { src: "assets/projets/carcassonne/3.webp", alt: "Page d’accueil sur une vue des remparts de la cité" }
    ]
  },


  {
    id: "jeu-unity",
    court: "Jeu TPS",
    categorie: "creatif",
    badge: "Jeu vidéo",
    titre: "Jeu d’aventure TPS",
    accroche: "Jeu à la troisième personne avec ennemis, progression, inventaire, collecte de ressources et boss final.",
    date: "", cadre: "", equipe: "", role: "",
    technologies: ["Unity", "C#", "Game design"],
    liens: [],
    images: [{ src: "assets/projets/jeu-unity/1.webp", alt: "Le personnage du joueur face à un ennemi dans un niveau du jeu" }]
  },


  {
    id: "ecommerce",
    court: "E-commerce",
    categorie: "web",
    badge: "Application web",
    titre: "Site e-commerce",
    accroche: "Catalogue, panier, commandes et administration des produits, des utilisateurs et des commandes.",
    date: "", cadre: "SAÉ S2, BUT Informatique", equipe: "", role: "",
    technologies: ["HTML", "CSS", "JavaScript", "MySQL"],
    liens: [{ texte: "voir github", url: "https://github.com/syntyche958/But1_s2_sae_complete_website" }],
    images: [{ src: "assets/projets/ecommerce/1.webp", alt: "Catalogue de linge de maison avec prix, stock restant et bouton Ajouter" }]
  },


  {
    id: "mealapp",
    court: "MealApp",
    categorie: "web",
    badge: "Web app",
    titre: "MealApp",
    accroche: "Application pour gérer des repas, des favoris et des images personnalisées avec une interface simple.",
    date: "", cadre: "", equipe: "", role: "",
    technologies: ["JavaScript", "HTML", "CSS"],
    liens: [{ texte: "voir github", url: "https://github.com/syntyche958/MealApp" }],
    images: [{ src: "assets/projets/mealapp/1.webp", alt: "Accueil de « La Cuisine du Bonheur » : recherche et catégories de recettes" }]
  },


  {
    id: "todolist",
    court: "To Do List",
    categorie: "web",
    badge: "Productivité",
    titre: "To Do List",
    accroche: "Gestion de tâches : création, modification, suppression, priorités et sauvegarde locale.",
    date: "", cadre: "", equipe: "", role: "",
    technologies: ["JavaScript", "Local Storage", "CSS"],
    liens: [{ texte: "voir github", url: "https://github.com/syntyche958/To-Do-List" }],
    images: [
      { src: "assets/projets/todolist/1.webp", alt: "Page d’accueil de la To-Do App avec le bouton Commencer" },
      { src: "assets/projets/todolist/2.webp", alt: "Liste des tâches avec dates de début et de fin" }
    ]
  },


  {
    id: "pauvocoder",
    court: "Pauvocoder",
    categorie: "creatif",
    badge: "Projet BUT",
    titre: "Pauvocoder",
    accroche: "Une application de traitement du son qui modifie une voix enregistrée.",
    date: "", cadre: "Projet pédagogique, BUT Informatique", equipe: "", role: "",
    technologies: ["Java","Traitement du signal"],   
    liens: [{texte:"voir github", url: "https://github.com/syntyche958/But_S1_sae_pauvocoder"}],
    images: [
      { src: "assets/projets/pauvocoder/1.webp", alt: "Visualisation de la forme d’onde d’un enregistrement de voix" }
    ]
  }
];
