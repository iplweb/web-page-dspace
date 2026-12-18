// DSpace news: short dated entries, newest first. Each links its sources and,
// where there is more to say, the matching entry on the known-issues page
// (anchor = Issue.id in ../problemy/content.ts).

export type Source = [label: string, href: string]

export type Entry = {
  date: string // ISO
  title: string
  paragraphs: string[]
  items?: string[]
  issue?: string // anchor on /problemy
  sources: Source[]
}

export type Content = {
  h1: string
  lead: string
  more: string
  sourcesLabel: string
  entries: Entry[]
  ctaTitle: string
  ctaText: string
  book: string
  close: string
}

const S = {
  techList: "https://groups.google.com/g/dspace-tech",
  release: "https://github.com/DSpace/DSpace/releases/tag/dspace-10.2",
  announce102: "https://groups.google.com/g/dspace-tech/c/bvYJgBHxczs",
  advisories: "https://github.com/DSpace/DSpace/security/advisories",
  angular6277: "https://github.com/DSpace/dspace-angular/pull/6277",
  pr13521: "https://github.com/DSpace/DSpace/pull/13521",
  pr13446: "https://github.com/DSpace/DSpace/pull/13446",
}

const pl: Content = {
  h1: "Aktualności DSpace",
  lead: "Nowe wersje, luki bezpieczeństwa i to, co zauważyłem przy utrzymaniu repozytoriów. Krótko, z datą i ze źródłami.",
  more: "Szczegóły w znanych problemach",
  sourcesLabel: "Źródła",
  entries: [
    {
      date: "2026-12-18",
      title: "Google Scholar a przeglądanie w DSpace 7–10",
      paragraphs: [
        "Domyślny DSpace 7–10 nie daje robotom listy prac po dacie ze zwykłymi linkami HTML, a właśnie takiej listy wymagają wytyczne Google Scholar. Opisałem, jak to sprawdzić jednym poleceniem i jak włączyć obejście w konfiguracji interfejsu.",
        "Nie wiadomo, ile to zmienia: Googlebot znajduje prace także przez mapę witryny. Sprawę opisałem na liście dyskusyjnej dspace-tech.",
      ],
      issue: "google-scholar",
      sources: [["Lista dspace-tech", S.techList]],
    },
    {
      date: "2026-12-16",
      title: "Aktualizujesz do 10.2? Trzy zmiany w konfiguracji",
      paragraphs: ["DSpace 10.2 nie dodaje nowych funkcji, ale zmienia kilka ustawień. Przed aktualizacją sprawdź:"],
      items: [
        "Wzorce ssr.excludePathPatterns w konfiguracji interfejsu nie przyjmują już parametru flag. Wzorzec z flag trzeba przepisać.",
        "Backend inaczej sprawdza nagłówki X-Forwarded-* od serwera proxy. Jeśli DSpace stoi za nginx albo innym proxy, sprawdź ustawienia zaufanych proxy.",
        "Pamięć podręczna odpowiedzi OAI-PMH jest domyślnie wyłączona.",
      ],
      sources: [
        ["dspace-angular #6277: wzorce SSR bez parametru flag", S.angular6277],
        ["DSpace #13521: nagłówki proxy", S.pr13521],
        ["DSpace #13446: cache OAI-PMH domyślnie wyłączony", S.pr13446],
        ["Ogłoszenie DSpace 10.2 (dspace-tech)", S.announce102],
      ],
    },
    {
      date: "2026-12-16",
      title: "DSpace 10.2, 9.5 i 8.6: poprawki 17 luk bezpieczeństwa",
      paragraphs: [
        "Twórcy DSpace wydali jednocześnie trzy wersje z poprawkami 17 luk: jednej krytycznej, czterech wysokich, dziewięciu średnich i trzech niskich. Część luk da się wykorzystać bez logowania, a niektóre dotyczą wszystkich wersji od 1.x.",
        "Dla DSpace 7 i starszych poprawek nie będzie. Kto ma takie repozytorium, powinien zaplanować przejście na wspieraną wersję.",
      ],
      issue: "luki-2026-12",
      sources: [
        ["Ogłoszenia bezpieczeństwa DSpace (GitHub)", S.advisories],
        ["DSpace 10.2 na GitHubie", S.release],
      ],
    },
  ],
  ctaTitle: "Repozytorium wymaga aktualizacji?",
  ctaText: "Sprawdzę wersję i konfigurację Twojego DSpace i powiem, co trzeba zrobić. Pierwsza rozmowa jest bezpłatna.",
  book: "Umów rozmowę",
  close: "Zamknij",
}

const en: Content = {
  h1: "DSpace news",
  lead: "New releases, security advisories and what I noticed while running repositories. Short, dated, with sources.",
  more: "Details in known issues",
  sourcesLabel: "Sources",
  entries: [
    {
      date: "2026-12-18",
      title: "Google Scholar and browsing in DSpace 7–10",
      paragraphs: [
        "A default DSpace 7–10 gives crawlers no list of items by date built from plain HTML links, which is exactly what the Google Scholar guidelines ask for. I described how to check it with one command and how to enable a workaround in the UI configuration.",
        "How much it changes is unknown: Googlebot also finds items through the sitemap. I raised it on the dspace-tech mailing list.",
      ],
      issue: "google-scholar",
      sources: [["dspace-tech mailing list", S.techList]],
    },
    {
      date: "2026-12-16",
      title: "Upgrading to 10.2? Three configuration changes",
      paragraphs: ["DSpace 10.2 adds no features, but it changes a few settings. Check before upgrading:"],
      items: [
        "ssr.excludePathPatterns in the UI configuration no longer accepts the flag parameter. Rewrite any pattern that uses it.",
        "The backend validates X-Forwarded-* headers from the proxy differently. If DSpace runs behind nginx or another proxy, check the trusted proxy settings.",
        "The OAI-PMH response cache is disabled by default.",
      ],
      sources: [
        ["dspace-angular #6277: SSR patterns without the flag parameter", S.angular6277],
        ["DSpace #13521: proxy headers", S.pr13521],
        ["DSpace #13446: OAI-PMH cache disabled by default", S.pr13446],
        ["DSpace 10.2 announcement (dspace-tech)", S.announce102],
      ],
    },
    {
      date: "2026-12-16",
      title: "DSpace 10.2, 9.5 and 8.6 fix 17 security vulnerabilities",
      paragraphs: [
        "The DSpace team released three versions at once, fixing 17 vulnerabilities: one critical, four high, nine moderate and three low. Some can be exploited without logging in, and some affect every version since 1.x.",
        "No fixes will be released for DSpace 7 and older. If you run one, plan a move to a supported version.",
      ],
      issue: "luki-2026-12",
      sources: [
        ["DSpace security advisories (GitHub)", S.advisories],
        ["DSpace 10.2 on GitHub", S.release],
      ],
    },
  ],
  ctaTitle: "Does your repository need an upgrade?",
  ctaText: "I will check the version and configuration of your DSpace and tell you what needs doing. The first call is free.",
  book: "Book a call",
  close: "Close",
}

const de: Content = {
  h1: "DSpace-Neuigkeiten",
  lead: "Neue Versionen, Sicherheitsmeldungen und Beobachtungen aus dem Betrieb von Repositorien. Kurz, datiert, mit Quellen.",
  more: "Details unter bekannten Problemen",
  sourcesLabel: "Quellen",
  entries: [
    {
      date: "2026-12-18",
      title: "Google Scholar und das Blättern in DSpace 7–10",
      paragraphs: [
        "Ein Standard-DSpace 7–10 bietet Crawlern keine Liste der Publikationen nach Datum aus einfachen HTML-Links, genau das verlangen aber die Google-Scholar-Richtlinien. Ich habe beschrieben, wie man das mit einem Befehl prüft und wie man eine Abhilfe in der Konfiguration der Oberfläche einschaltet.",
        "Wie viel das ändert, ist offen: Googlebot findet Publikationen auch über die Sitemap. Ich habe das Thema auf der Liste dspace-tech angesprochen.",
      ],
      issue: "google-scholar",
      sources: [["Mailingliste dspace-tech", S.techList]],
    },
    {
      date: "2026-12-16",
      title: "Update auf 10.2? Drei Konfigurationsänderungen",
      paragraphs: ["DSpace 10.2 bringt keine neuen Funktionen, ändert aber einige Einstellungen. Vor dem Update prüfen:"],
      items: [
        "ssr.excludePathPatterns in der Konfiguration der Oberfläche akzeptiert den Parameter flag nicht mehr. Muster mit flag umschreiben.",
        "Das Backend prüft X-Forwarded-*-Header vom Proxy anders. Läuft DSpace hinter nginx oder einem anderen Proxy, die Einstellungen für vertrauenswürdige Proxys prüfen.",
        "Der OAI-PMH-Antwort-Cache ist standardmäßig ausgeschaltet.",
      ],
      sources: [
        ["dspace-angular #6277: SSR-Muster ohne Parameter flag", S.angular6277],
        ["DSpace #13521: Proxy-Header", S.pr13521],
        ["DSpace #13446: OAI-PMH-Cache standardmäßig aus", S.pr13446],
        ["Ankündigung DSpace 10.2 (dspace-tech)", S.announce102],
      ],
    },
    {
      date: "2026-12-16",
      title: "DSpace 10.2, 9.5 und 8.6 schließen 17 Sicherheitslücken",
      paragraphs: [
        "Das DSpace-Team hat gleichzeitig drei Versionen veröffentlicht, die 17 Lücken schließen: eine kritische, vier hohe, neun mittlere und drei niedrige. Einige lassen sich ohne Anmeldung ausnutzen, manche betreffen alle Versionen seit 1.x.",
        "Für DSpace 7 und älter gibt es keine Korrekturen. Wer ein solches Repositorium betreibt, sollte den Wechsel auf eine unterstützte Version planen.",
      ],
      issue: "luki-2026-12",
      sources: [
        ["DSpace-Sicherheitsmeldungen (GitHub)", S.advisories],
        ["DSpace 10.2 auf GitHub", S.release],
      ],
    },
  ],
  ctaTitle: "Braucht Ihr Repositorium ein Update?",
  ctaText: "Ich prüfe Version und Konfiguration Ihres DSpace und sage Ihnen, was zu tun ist. Das erste Gespräch ist kostenlos.",
  book: "Gespräch vereinbaren",
  close: "Schließen",
}

const fr: Content = {
  h1: "Actualités DSpace",
  lead: "Nouvelles versions, avis de sécurité et constats tirés de l'exploitation des dépôts. Court, daté, avec les sources.",
  more: "Détails dans les problèmes connus",
  sourcesLabel: "Sources",
  entries: [
    {
      date: "2026-12-18",
      title: "Google Scholar et la navigation dans DSpace 7–10",
      paragraphs: [
        "Un DSpace 7–10 par défaut n'offre pas aux robots de liste des documents par date faite de simples liens HTML, alors que c'est précisément ce que demandent les consignes de Google Scholar. J'ai décrit comment le vérifier en une commande et comment activer un contournement dans la configuration de l'interface.",
        "L'effet reste inconnu : Googlebot trouve aussi les documents par le plan du site. J'ai soulevé la question sur la liste dspace-tech.",
      ],
      issue: "google-scholar",
      sources: [["Liste de discussion dspace-tech", S.techList]],
    },
    {
      date: "2026-12-16",
      title: "Mise à jour vers 10.2 ? Trois changements de configuration",
      paragraphs: ["DSpace 10.2 n'ajoute pas de fonctions, mais modifie quelques réglages. À vérifier avant la mise à jour :"],
      items: [
        "ssr.excludePathPatterns dans la configuration de l'interface n'accepte plus le paramètre flag. Réécrivez les motifs qui l'utilisent.",
        "Le backend vérifie autrement les en-têtes X-Forwarded-* venant du proxy. Si DSpace tourne derrière nginx ou un autre proxy, vérifiez les réglages des proxys de confiance.",
        "Le cache des réponses OAI-PMH est désactivé par défaut.",
      ],
      sources: [
        ["dspace-angular #6277 : motifs SSR sans paramètre flag", S.angular6277],
        ["DSpace #13521 : en-têtes du proxy", S.pr13521],
        ["DSpace #13446 : cache OAI-PMH désactivé par défaut", S.pr13446],
        ["Annonce de DSpace 10.2 (dspace-tech)", S.announce102],
      ],
    },
    {
      date: "2026-12-16",
      title: "DSpace 10.2, 9.5 et 8.6 corrigent 17 failles de sécurité",
      paragraphs: [
        "L'équipe DSpace a publié trois versions en même temps, corrigeant 17 failles : une critique, quatre élevées, neuf moyennes et trois faibles. Certaines sont exploitables sans connexion, et certaines touchent toutes les versions depuis 1.x.",
        "Aucun correctif ne sortira pour DSpace 7 et les versions antérieures. Si vous en exploitez une, prévoyez le passage à une version maintenue.",
      ],
      issue: "luki-2026-12",
      sources: [
        ["Avis de sécurité DSpace (GitHub)", S.advisories],
        ["DSpace 10.2 sur GitHub", S.release],
      ],
    },
  ],
  ctaTitle: "Votre dépôt doit être mis à jour ?",
  ctaText: "Je vérifie la version et la configuration de votre DSpace et je vous dis ce qu'il faut faire. Le premier échange est gratuit.",
  book: "Prendre rendez-vous",
  close: "Fermer",
}

const es: Content = {
  h1: "Novedades de DSpace",
  lead: "Nuevas versiones, avisos de seguridad y lo que he observado al mantener repositorios. Breve, con fecha y fuentes.",
  more: "Detalles en problemas conocidos",
  sourcesLabel: "Fuentes",
  entries: [
    {
      date: "2026-12-18",
      title: "Google Scholar y la navegación en DSpace 7–10",
      paragraphs: [
        "Un DSpace 7–10 por defecto no ofrece a los robots una lista de ítems por fecha hecha con enlaces HTML simples, que es justo lo que piden las directrices de Google Scholar. He descrito cómo comprobarlo con un solo comando y cómo activar una solución en la configuración de la interfaz.",
        "No se sabe cuánto cambia: Googlebot también encuentra los ítems por el mapa del sitio. Lo planteé en la lista dspace-tech.",
      ],
      issue: "google-scholar",
      sources: [["Lista de correo dspace-tech", S.techList]],
    },
    {
      date: "2026-12-16",
      title: "¿Actualiza a 10.2? Tres cambios de configuración",
      paragraphs: ["DSpace 10.2 no añade funciones, pero cambia algunos ajustes. Antes de actualizar, compruebe:"],
      items: [
        "ssr.excludePathPatterns en la configuración de la interfaz ya no acepta el parámetro flag. Reescriba los patrones que lo usen.",
        "El backend valida de otro modo las cabeceras X-Forwarded-* del proxy. Si DSpace funciona detrás de nginx u otro proxy, revise la configuración de proxies de confianza.",
        "La caché de respuestas OAI-PMH está desactivada por defecto.",
      ],
      sources: [
        ["dspace-angular #6277: patrones SSR sin parámetro flag", S.angular6277],
        ["DSpace #13521: cabeceras del proxy", S.pr13521],
        ["DSpace #13446: caché OAI-PMH desactivada por defecto", S.pr13446],
        ["Anuncio de DSpace 10.2 (dspace-tech)", S.announce102],
      ],
    },
    {
      date: "2026-12-16",
      title: "DSpace 10.2, 9.5 y 8.6 corrigen 17 vulnerabilidades",
      paragraphs: [
        "El equipo de DSpace publicó tres versiones a la vez que corrigen 17 vulnerabilidades: una crítica, cuatro altas, nueve medias y tres bajas. Algunas se pueden explotar sin iniciar sesión y otras afectan a todas las versiones desde 1.x.",
        "No habrá correcciones para DSpace 7 y anteriores. Si mantiene uno, planifique el paso a una versión con soporte.",
      ],
      issue: "luki-2026-12",
      sources: [
        ["Avisos de seguridad de DSpace (GitHub)", S.advisories],
        ["DSpace 10.2 en GitHub", S.release],
      ],
    },
  ],
  ctaTitle: "¿Su repositorio necesita una actualización?",
  ctaText: "Reviso la versión y la configuración de su DSpace y le digo qué hay que hacer. La primera conversación es gratuita.",
  book: "Reservar una llamada",
  close: "Cerrar",
}

export const CONTENT: Record<string, Content> = { pl, en, de, fr, es }
