import type { Content } from "../content"

export const meta = {
  title: "DSpace Turbo Frontend : une interface rapide pour DSpace 10",
  description:
    "DSpace Turbo Frontend : la partie publique de DSpace 10 rendue côté serveur (Django, HTMX), en lecture seule, avec cache et mesures face à dspace-angular.",
}

export const content: Content = {
  label: "Description technique",
  h1: "DSpace Turbo Frontend",
  lead: "Une interface rapide pour la partie publique de DSpace 10, entièrement rendue côté serveur. Elle lit directement la base PostgreSQL et le Solr de DSpace et affiche ce qu'un lecteur anonyme a le droit de voir : pages de notices et d'entités, recherche, navigation, téléchargement de fichiers, handles et anciennes adresses. Tout le reste demeure dans l'interface Angular standard, que Turbo appelle le panneau.",
  status:
    "Expérimental. Conçu et testé sur DSpace 10.1 avec les données de démonstration officielles ; il ne fonctionne encore nulle part en production.",
  github: "Code sur GitHub",
  book: "Planifier une réunion",
  close: "Fermer",
  why: {
    title: "Pourquoi ce projet",
    angular: {
      title: "dspace-angular",
      items: [
        "À l'ouverture d'une page de notice, le navigateur télécharge environ 1 à 1,6 Mo en 55 à 90 requêtes.",
        "Le contenu apparaît au bout d'environ une seconde, une fois l'application démarrée.",
        "Les pages de recherche et de navigation arrivent du serveur sous forme de coquille vide (environ 1 Ko). Les moteurs de recherche ne voient aucun résultat tant qu'ils n'exécutent pas le JavaScript.",
      ],
    },
    turbo: {
      title: "DSpace Turbo Frontend",
      items: [
        "Une page HTML de quelques Ko par vue.",
        "Aucun framework à démarrer dans le navigateur ; le contenu est déjà dans le HTML.",
        "Les moteurs de recherche et les moissonneurs reçoivent le contenu immédiatement, et le site fonctionne aussi sans JavaScript.",
      ],
    },
  },
  arch: {
    title: "Architecture",
    lead: "Turbo se place devant le même DSpace qu'Angular et utilise les mêmes données. Rien n'est à modifier ni à copier dans DSpace.",
    browser: "Lecteur",
    turbo: "DSpace Turbo Frontend",
    turboNote: "Django · pages publiques",
    panel: "Panneau (dspace-angular)",
    panelNote: "connexion, dépôt, administration",
    stores: [
      { name: "PostgreSQL", note: "rôle en lecture seule" },
      { name: "Solr", note: "cœur search, même configuration discovery" },
      { name: "REST API", note: "fichiers, statistiques de consultation, Signposting" },
    ],
  },
  sections: [
    {
      title: "Technologies",
      items: [
        "Python 3.14, Django 5.2, gunicorn et psycopg 3.",
        "HTMX (environ 14 Ko compressé) est le seul script : changer de facette ou de page de résultats ne remplace que les résultats, et la même adresse sans HTMX renvoie la page entière.",
        "Une seule feuille de style maison, sans Bootstrap. Ni bundler ni Node à l'exécution.",
        "Environ 3 700 lignes de Python. Un seul module (widocznosc.py) décide de ce qu'un lecteur anonyme peut voir, ce qui permet de l'auditer en entier.",
      ],
    },
    {
      title: "Accès aux données",
      items: [
        "Turbo se connecte à PostgreSQL avec un rôle en lecture seule, et la session est en plus forcée en lecture seule. Dans la pile Docker, il se connecte uniquement par un socket Unix.",
        "Il n'a pas de migrations ORM et n'écrit jamais dans la base de DSpace.",
        "La recherche et la navigation interrogent le cœur search de Solr avec la même configuration discovery que DSpace.",
        "La REST API de DSpace ne sert qu'au téléchargement des fichiers, aux statistiques de consultation et aux en-têtes Signposting, jamais à construire une page.",
      ],
    },
    {
      title: "Un cache qui sait quand il est périmé",
      text: "Turbo n'a pas d'utilisateurs connectés : chaque page est donc identique pour tous les lecteurs (seule la langue change). C'est le cas idéal pour mettre en cache la réponse HTTP entière. Le cache intégré de Django n'expire toutefois qu'au bout d'un délai, c'est pourquoi Turbo construit des clés qui se périment d'elles-mêmes :",
      items: [
        "Page de notice : chemin, langue, date de dernière modification de la notice et date du jour (un embargo prend fin à minuit). La vérification tient en une requête par clé primaire, environ 0,1 ms.",
        "Recherche, navigation, page d'accueil : chemin, requête complète, langue et une « génération », c'est-à-dire la date de modification la plus récente de tout le dépôt, recalculée en arrière-plan toutes les 30 à 60 s. Toute modification du dépôt rafraîchit les listes en moins d'une minute, sans aucun hook dans DSpace.",
        "Redis partagé par tous les processus gunicorn. Les fragments HTMX sont mis en cache séparément (Vary: HX-Request).",
        "ETag et Last-Modified : revenir sur une page donne une réponse 304 sans contenu.",
        "Les consultations sont transmises aux statistiques de DSpace même lorsque la page provient du cache.",
      ],
    },
    {
      title: "Compatibilité avec DSpace standard",
      items: [
        "Les mêmes adresses publiques que dspace-angular : /items/…, /entities/…, /search, /browse/…, /handle/…, /bitstreams/…/download et les anciens liens /bitstream/handle/…. Sur 59 adresses tirées des routes d'Angular, 56 aboutissent au même résultat ; 3 diffèrent volontairement, par exemple Turbo renvoie une vraie erreur 404 là où Angular renvoie 200 avec un message d'erreur.",
        "Des tests comparent Turbo à la REST API de DSpace : métadonnées de chaque notice publique, ses fichiers, communautés et collections ; résultats de recherche, leur ordre et leurs facettes ; index de navigation ; visibilité des notices sous embargo, à accès restreint, retirées et non découvrables.",
        "Les consultations parviennent aux statistiques de DSpace comme depuis Angular, avec la véritable adresse IP du lecteur : DSpace continue donc de filtrer les robots.",
        "Méta-balises Google Scholar établies comme dans Angular, et en-têtes Signposting.",
        "Un serveur handle optionnel dont les réponses sont identiques octet pour octet à celles du serveur du CNRI.",
        "Apparence issue des mêmes réglages qu'Angular : 16 thèmes prêts à l'emploi, mode sombre, polices hébergées localement, mises en page de l'en-tête, de la page d'accueil et des pages de notices. Le CSS personnalisé écrit pour le balisage d'Angular n'est pas appliqué.",
        "Anglais et polonais, choisis comme dans dspace-angular ; les libellés des facettes et des tris reprennent ceux d'Angular.",
      ],
    },
    {
      title: "Ce qui reste dans Angular",
      text: "Tout ce qui modifie les données : connexion, dépôt et édition des notices, workflow et administration, demande de copie et formulaire de commentaires. Turbo répond à ces adresses par une redirection vers le même chemin sur le panneau (panel.<domaine>). Les éditeurs continuent de travailler dans Angular comme avant ; les lecteurs remarquent seulement que les pages publiques se chargent plus vite. Cette répartition correspond à l'état actuel et peut évoluer.",
    },
  ],
  bench: {
    title: "Mesures",
    lead: "Les données de démonstration de DSpace 10.1 multipliées par 100 : 48 700 notices, 712 000 valeurs de métadonnées, 74 100 relations. Les deux interfaces sur le même backend, Solr et PostgreSQL 17, sur une seule machine. Mesures du 7 décembre 2026.",
    head: ["Page", "Turbo", "Angular", "Turbo : requêtes / Ko", "Angular : requêtes / Ko"],
    rows: [
      ["Page d'accueil", 43, 396, "13 / 74", "56 / 1 348"],
      ["Page de notice", 47, 399, "4 / 73", "58 / 1 169"],
      ["Personne avec 190 publications", 43, 476, "2 / 68", "86 / 1 349"],
      ["Recherche « dengue » (11 300 résultats)", 52, 1042, "2 / 70", "85 / 1 392"],
      ["Recherche, page 40", 52, 924, "8 / 73", "86 / 1 214"],
      ["Recherche avec une facette sujet", 56, 955, "22 / 76", "84 / 1 408"],
      ["Navigation par titre, page 50", 47, 914, "2 / 67", "55 / 1 124"],
    ],
    tpTitle: "Débit du serveur, page de notice (8 clients simultanés, sauf mention contraire)",
    tpHead: ["", "req./s", "médiane"],
    tpRows: [
      ["Turbo avec cache de pages (propre à chaque processus)", "8 450", "1 ms"],
      ["Turbo avec cache de pages dans memcached (partagé entre processus)", "6 074", "1 ms"],
      ["Turbo + moteur en Rust, cache de pages dans memcached", "39 760", "< 1 ms"],
      ["Turbo + moteur en Rust, memcached, 32 clients", "40 068", "1 ms"],
      ["Turbo avec cache de pages, 32 processus et 32 clients", "17 300", "2 ms"],
      ["Turbo sans cache", "1 209", "7 ms"],
      ["Turbo sans cache, 32 processus et 32 clients", "4 328", "7 ms"],
      ["Angular SSR, lecteur ordinaire (sans cache par défaut)", "7", "1 052 ms"],
      ["Angular SSR, Googlebot (cache pour les robots)", "769", "10 ms"],
      ["Comme un robot : Turbo, chacune des 48 700 notices une fois, cache vide", "721", "11 ms"],
      ["Comme un robot : Turbo + moteur en Rust, chacune des 48 700 notices une fois, cache vide", "794", "10 ms"],
      ["Comme un robot : Turbo, 32 processus et 32 clients", "1 159", "27 ms"],
      ["Comme un robot : Turbo + moteur en Rust, 32 processus et 32 clients (95e centile : 153 ms)", "861", "11 ms"],
      ["Comme un robot : Angular SSR, 2 000 notices au hasard, une fois chacune (Googlebot)", "4,5", "1 807 ms"],
    ],
    tpNote: "Angular ne rend les pages de recherche et de navigation que dans le navigateur (le serveur envoie une coquille vide de 1 Ko) ; elles ne figurent donc pas dans le tableau de débit. Le moteur en Rust est optionnel et se place devant Python : il sert lui-même les pages de notices depuis le cache de pages (Redis ou memcached) et transmet tout le reste, ainsi que chaque défaut de cache, à Turbo. Cela a un coût : les pages qu'il ne sert pas lui-même (accueil, recherche) sont 6 à 26 % plus lentes à travers lui, un défaut de cache coûte environ 0,2 ms, et un robot à 32 clients obtient 29 à 38 % de pages par seconde en moins, avec une longue traîne de latence (cause encore inconnue).",
    method:
      "Délai d'affichage du contenu : Chromium avec un cache de navigateur vide à chaque chargement, médiane de 5 mesures ; le chronomètre s'arrête dès que le titre de la notice, le premier résultat ou la première entrée est visible. Turbo est ici plus lent que lors de la mesure du 6 décembre (22–27 ms) : la version du 6 décembre, mesurée aujourd'hui avec le même navigateur, donne 35–36 ms ; l'essentiel de l'écart vient donc de l'environnement de test, le reste d'une page plus lourde (le CSS du thème visuel est intégré à la page). Débit : ApacheBench avec gzip ; Turbo 5 000 requêtes, moyenne de deux passages, Angular 400 requêtes ; Turbo tourne sous gunicorn avec 4 processus, sauf mention de 32. « Comme un robot » : chaque notice une fois, dans un ordre aléatoire, avec un cache vide et l'User-Agent de Googlebot. Charge de la machine (32 threads) au début des mesures : 1,2–7,6. Les scripts, le SQL qui multiplie les données et les résultats bruts se trouvent dans le dépôt de code, pour que chacun puisse refaire la mesure.",
  },
  run: {
    title: "Mise en route",
    text: "Il faut un DSpace 10 en fonctionnement dont la base de données, Solr et la REST API sont accessibles depuis l'endroit où tourne Turbo.",
    code: `uv sync
make web-configure   # réglages dans le navigateur, écrit .env
make rola            # rôle PostgreSQL en lecture seule
make serwer          # gunicorn, 4 processus`,
    docker:
      "Dans la pile dspace-iplweb, Turbo s'ajoute comme service Docker Compose supplémentaire : il partage le socket de PostgreSQL et durcit pg_hba.conf. Le domaine principal va à Turbo et panel.<domaine> à Angular.",
  },
  closing: {
    title: "Ce n'est pas mon dernier mot",
    text: [
      "DSpace Turbo Frontend pourrait un jour être réécrit dans quelque chose d'encore plus rapide. Il ne s'agit pas d'une technologie en particulier.",
      "C'est une proposition de corriger une seule hypothèse : les pages publiques d'un dépôt gagnent à être préparées sur le serveur plutôt qu'assemblées dans le navigateur. Tout le reste demeure tel que les auteurs de DSpace l'ont conçu, dans le plein respect de leur travail : la même base de données, le même Solr, le même DSpace en dessous.",
    ],
  },
}
