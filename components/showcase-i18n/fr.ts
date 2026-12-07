import type { ShowcaseContent } from "../showcase-content"

export const showcase: ShowcaseContent = {
  region: "Le dépôt de demain",
  pause: "Mettre le défilement en pause",
  play: "Reprendre le défilement",
  ai: {
    label: "IA : dépôt de travaux",
    title: "L'IA dépose le travail à votre place",
    text: "Donnez un PDF à un assistant IA comme Claude et demandez-lui de l'ajouter au dépôt. L'assistant lit lui-même le document, propose le titre, les auteurs, le résumé et les mots-clés, puis dépose le travail en tant qu'utilisateur DSpace connecté, avec les droits de cet utilisateur et rien de plus. Chaque modification est d'abord soumise à votre validation.",
    cta: "Connecter à l'IA",
    prompt: "Ajoute ce PDF au dépôt",
    file: "article.pdf",
    reply: "J'ai lu le document. Description proposée :",
    fields: ["Titre", "Auteurs", "Résumé", "Mots-clés"],
    approve: "Valider",
  },
  reports: {
    label: "IA : rapports et données",
    title: "L'IA produit tous les rapports dont vous avez besoin",
    text: "À partir d'une seule consigne, l'assistant interroge l'ensemble du dépôt et compose un rapport transversal. Il complète aussi ce qui manque dans les notices. Chaque modification du dépôt est d'abord soumise à votre validation.",
    cta: "Voir un exemple de rapport",
    points: [
      "rapports transversaux : collections, tendances dans le temps, qualité des métadonnées",
      "un profil de chercheur établi à partir de ses travaux",
      "résumés tirés des textes intégraux",
      "ajout des travaux et données manquants",
    ],
    pages: ["/ai-report-en-1.png", "/ai-report-en-2.png"],
    alt: "Un rapport transversal préparé par l'IA à partir d'un dépôt DSpace",
  },
  design: {
    label: "Apparence",
    title: "L'apparence du dépôt, sans développeur",
    text: "Concepteur d'apparence : 16 thèmes prêts à l'emploi (université, musée, revue, bibliothèque numérique, etc.), mise en page et couleurs choisies séparément, modes clair et sombre, aperçu sur ordinateur, tablette et téléphone. Publication en un clic.",
    cta: "Voir le concepteur",
    shots: [
      { src: "designer-sets", caption: "Thèmes prêts à l'emploi et aperçu en direct" },
      { src: "presets-collage", caption: "La page d'accueil dans chacun des 16 thèmes" },
      { src: "designer-colours", caption: "Couleurs : 16 palettes, en mode clair et sombre" },
      { src: "designer-mobile", caption: "Aperçu sur téléphone" },
      { src: "home-university-dark", caption: "Mode sombre" },
    ],
  },
}
