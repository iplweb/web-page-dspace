import type { TopicContent } from "@/components/topic-page"

// DSpace-CRIS versions checked on github.com/4Science/DSpace/releases on 24 December 2026.
// DSpace-CRIS is not in the price calculator: it is quoted after a call.
export const CONTENT: TopicContent = {
  h1: "Repozytorium danych badawczych na DSpace i DSpace-CRIS",
  lead: "Wdrażamy repozytoria, w których uczelnia lub instytut przechowuje i udostępnia dane badawcze: z DOI, licencją, embargiem i opisem, który znajdą wyszukiwarki. Osobno albo razem z publikacjami.",
  service: "Wdrożenie repozytorium danych badawczych (DSpace, DSpace-CRIS)",
  sections: [
    {
      id: "po-co",
      title: "Po co uczelni repozytorium danych",
      paragraphs: [
        "Narodowe Centrum Nauki wymaga we wnioskach planu zarządzania danymi. Program Horyzont Europa oczekuje zarządzania danymi zgodnie z zasadami FAIR i zdeponowania ich w zaufanym repozytorium. Własne repozytorium daje naukowcom gotowe miejsce na dane, a uczelni kontrolę nad tym, co i na jakich zasadach udostępnia.",
      ],
    },
    {
      id: "funkcje",
      title: "Co daje DSpace",
      items: [
        "Osobny formularz dla zbiorów danych: metoda, okres i miejsce badań, finansowanie, powiązane publikacje.",
        "DOI dla każdego zbioru przez DataCite.",
        "Licencje, np. Creative Commons, oraz embargo i ograniczenie dostępu do wybranych plików.",
        "Akceptację przed publikacją, np. przez bibliotekę.",
        "Wersje zbioru, gdy dane zostaną poprawione lub uzupełnione.",
        "Udostępnianie opisów przez OAI-PMH, także do OpenAIRE.",
        "Identyfikatory ORCID autorów.",
      ],
      links: [
        ["Ceny wdrożenia i integracji: DOI, ORCID, OpenAIRE", "/cennik"],
        ["Wymagania serwera", "/wymagania"],
      ],
    },
    {
      id: "dspace-cris",
      title: "DSpace czy DSpace-CRIS",
      paragraphs: [
        "DSpace-CRIS to rozszerzona wersja DSpace, także otwarta i bez opłat licencyjnych. Oprócz prac i danych opisuje całe środowisko badań i łączy je ze sobą.",
      ],
      table: {
        head: ["", "DSpace 10", "DSpace-CRIS"],
        rows: [
          ["Dla kogo", "repozytorium publikacji i danych", "repozytorium połączone z systemem informacji o badaniach (CRIS)"],
          ["Co opisuje", "publikacje, prace dyplomowe, dane; inne obiekty po konfiguracji", "dodatkowo profile naukowców, projekty, finansowanie i jednostki, od razu powiązane"],
          ["Najnowsza wersja", "10.2", "2025.02, oparta na DSpace 9"],
          ["Wdrożenie i utrzymanie", "prostsze", "większy zakres konfiguracji i danych do utrzymania"],
          ["Cena", "z cennika", "po rozmowie"],
        ],
      },
      after: [
        "Oba projekty się łączą. Decyzję ogłoszono w listopadzie 2025: część funkcji DSpace-CRIS trafiła do DSpace 10, a reszta ma się znaleźć w DSpace 11. Jeśli profile i projekty są potrzebne od razu, wybierz DSpace-CRIS. Jeśli mogą poczekać, wystarczy DSpace 10.",
      ],
      links: [
        ["Ogłoszenie o połączeniu DSpace i DSpace-CRIS (dspace.org)", "https://dspace.org/announcement-dspace-dspace-cris-merger-approved-by-dspace-governance/"],
        ["Wydania DSpace-CRIS na GitHubie", "https://github.com/4Science/DSpace/releases"],
      ],
    },
    {
      id: "bpp",
      title: "Połączenie z bibliografią uczelni",
      paragraphs: [
        "Uczelnie, które prowadzą bibliografię w systemie BPP, mogą wysyłać z niego opisy publikacji do DSpace, bez przepisywania. Przy rekordach w BPP pojawiają się linki do repozytorium.",
      ],
    },
    {
      id: "przygotowanie",
      title: "Co ustalić przed wdrożeniem",
      items: [
        "Jakie dane będą deponowane i jak duże są pliki. Od tego zależy serwer i sposób przesyłania.",
        "Kto sprawdza zbiory przed publikacją.",
        "Jak długo dane mają być przechowywane.",
        "Czy wśród danych są dane osobowe lub wrażliwe i kto decyduje o dostępie do nich.",
        "Czy uczelnia ma już członkostwo w DataCite, potrzebne do nadawania DOI.",
      ],
      links: [
        ["Kwestionariusz przed wdrożeniem", "/kwestionariusz"],
        ["Wzór opisu przedmiotu zamówienia na DSpace", "/przetargi"],
      ],
    },
  ],
  faq: [
    [
      "Czy dane i publikacje mogą być w jednym repozytorium?",
      "Tak. DSpace może mieć osobne zbiory, formularze i zasady akceptacji dla publikacji i dla danych. Jedno repozytorium jest prostsze w utrzymaniu i pozwala połączyć artykuł z jego danymi.",
    ],
    [
      "DSpace czy Dataverse?",
      "Dataverse powstał z myślą o samych danych i lepiej obsługuje np. podgląd tabel. DSpace jest dobrym wyborem, gdy uczelnia chce mieć publikacje i dane w jednym miejscu albo już korzysta z DSpace.",
    ],
    [
      "Czy DSpace jest „zaufanym repozytorium”?",
      "Samo oprogramowanie o tym nie decyduje. Liczą się też zasady i organizacja po stronie uczelni, a potwierdza to np. certyfikat CoreTrustSeal. DSpace zapewnia potrzebne funkcje: trwałe identyfikatory, opis, licencje i kontrolę dostępu.",
    ],
    [
      "Mamy już DSpace. Czy da się dodać dane badawcze?",
      "Tak. Zwykle wystarczy nowy zbiór, formularz i nadawanie DOI. Jeśli DSpace jest w wersji 7 lub starszej, warto najpierw go zaktualizować.",
    ],
  ],
  ctaTitle: "Planujesz repozytorium danych?",
  ctaText: "Porozmawiajmy o tym, jakie dane chcecie udostępniać i czy lepszy będzie DSpace, czy DSpace-CRIS. Rozmowa jest bezpłatna.",
}
