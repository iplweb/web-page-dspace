import type { ShowcaseContent } from "../showcase-content"
import { KB, MS, pair, REQ, RPS } from "../turbo-bench"

export const showcase: ShowcaseContent = {
  region: "Le dépôt de demain",
  pause: "Mettre le défilement en pause",
  play: "Reprendre le défilement",
  turbo: {
    label: "DSpace Turbo Frontend",
    title: "Un dépôt jusqu'à 44× plus rapide",
    text: "DSpace Turbo Frontend est une nouvelle interface pour la partie publique de DSpace 10. Au lieu d'une lourde application Angular, il envoie une page prête de quelques Ko : le contenu apparaît en quelques dizaines de millisecondes, et les moteurs de recherche le voient immédiatement. La connexion, le dépôt et l'administration restent dans l'interface standard.",
    cta: "En savoir plus sur DSpace Turbo Frontend",
    badge: "expérimental",
    charts: [
      {
        title: "Délai d'affichage du contenu : notice et personne",
        unit: "ms",
        better: "lower",
        groups: [pair("Page de notice", MS.item), pair("Personne avec 190 publications", MS.person)],
        note: "Cache du navigateur vide · médiane de 5 mesures",
      },
      {
        title: "Délai d'affichage du contenu : recherche et navigation",
        unit: "ms",
        better: "lower",
        groups: [pair("Recherche (11 300 résultats)", MS.search), pair("Navigation par titre, page 50", MS.browse)],
        note: "Cache du navigateur vide · médiane de 5 mesures",
      },
      {
        title: "Requêtes par seconde traitées par le serveur",
        unit: "req./s",
        better: "higher",
        groups: [pair("Sans cache", RPS.plain), pair("Avec cache", RPS.cached)],
        note: "Page de notice, 8 clients simultanés · le cache d'Angular ne sert que les robots des moteurs de recherche",
      },
      {
        title: "Requêtes envoyées par le navigateur",
        unit: "",
        better: "lower",
        groups: [pair("Page de notice", REQ.item), pair("Recherche", REQ.search)],
        note: "Requêtes HTTP nécessaires pour afficher une page",
      },
      {
        title: "Données téléchargées par le navigateur",
        unit: "Ko",
        better: "lower",
        groups: [pair("Page de notice", KB.item), pair("Recherche", KB.search)],
        note: "Cache du navigateur vide",
      },
    ],
    method: "DSpace 10.1, 48 700 notices, base de données et Solr partagés · méthode et données brutes",
    closing: {
      title: "Ce n'est pas mon dernier mot",
      text: [
        "DSpace Turbo Frontend pourrait un jour être réécrit dans quelque chose d'encore plus rapide. Il ne s'agit pas d'une technologie en particulier.",
        "C'est une proposition de corriger une seule hypothèse : les pages publiques d'un dépôt gagnent à être préparées sur le serveur plutôt qu'assemblées dans le navigateur. Tout le reste demeure tel que les auteurs de DSpace l'ont conçu, dans le plein respect de leur travail : la même base de données, le même Solr, le même DSpace en dessous.",
      ],
    },
  },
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
