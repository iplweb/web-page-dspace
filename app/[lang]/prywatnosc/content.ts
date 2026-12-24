// Privacy policy. Polish is the binding version; English serves every other
// site language. Keep it in step with what the site really loads (app/layout.tsx,
// components/booking-link.tsx), with the notice in app/kwestionariusz/content.ts
// and with the Google Scholar check record (src/log.ts in iplweb/dspace-scholar-check).

export type PrivacyContent = {
  title: string
  updated: string
  sections: { title: string; paragraphs: string[] }[]
}

const CONTROLLER = "IPL Michał Pasternak, 20-388 Dominów 115M-2, NIP 946-228-27-76, m+dspace@iplweb.pl"

const pl: PrivacyContent = {
  title: "Polityka prywatności",
  updated: "Stan na 22 grudnia 2026 r.",
  sections: [
    {
      title: "Administrator",
      paragraphs: [
        `Administratorem danych osobowych zbieranych przez stronę dspace.iplweb.pl jest ${CONTROLLER}. We wszystkich sprawach dotyczących danych prosimy pisać na ten adres e-mail.`,
      ],
    },
    {
      title: "Ciasteczko",
      paragraphs: [
        "Strona zapisuje tylko jedno ciasteczko (cookie), „lang”, i tylko wtedy, gdy sam wybierzesz język w przełączniku. Pamięta ten wybór przez rok, żeby strona nie przekierowywała Cię według języka przeglądarki. Nie śledzimy odwiedzających między stronami internetowymi. Ciasteczko służy wyłącznie do działania funkcji, o którą prosisz, dlatego nie wyświetlamy okna zgody.",
      ],
    },
    {
      title: "Statystyki odwiedzin",
      paragraphs: [
        "Liczymy odwiedziny narzędziem Vercel Web Analytics (Vercel Inc., USA). Działa bez ciasteczek i pokazuje nam tylko zbiorcze dane: które strony są czytane, skąd przychodzą odwiedzający, z jakiego kraju i urządzenia. Liczymy też użycie przycisków i narzędzi, np. „Umów rozmowę” albo kalkulatora: sam fakt użycia i stronę, bez wpisanych treści i wybranych odpowiedzi. Nie łączymy tych danych z osobami.",
        "Podstawą jest nasz prawnie uzasadniony interes, czyli wiedza, które treści są przydatne (art. 6 ust. 1 lit. f RODO).",
      ],
    },
    {
      title: "Hosting",
      paragraphs: [
        "Strona działa na serwerach Vercel Inc. (USA). Przy każdym wejściu serwer otrzymuje techniczne dane połączenia, m.in. adres IP i rodzaj przeglądarki, i krótko przechowuje je w dziennikach, aby dostarczyć stronę i chronić ją przed nadużyciami (art. 6 ust. 1 lit. f RODO). Vercel przetwarza te dane w naszym imieniu. Przekazanie poza EOG odbywa się na podstawie zabezpieczeń przewidzianych w RODO (standardowe klauzule umowne).",
      ],
    },
    {
      title: "Umawianie spotkań",
      paragraphs: [
        "Przycisk „Umów spotkanie” otwiera stronę rezerwacji Google Kalendarza. Dopiero po kliknięciu przeglądarka łączy się z Google. Dane wpisane w formularzu rezerwacji (imię, adres e-mail) trafiają do nas przez Google, a Google przetwarza je także na własnych zasadach opisanych w polityce prywatności Google. Dane z rezerwacji wykorzystujemy, aby przeprowadzić rozmowę (art. 6 ust. 1 lit. b RODO).",
      ],
    },
    {
      title: "Poczta i kwestionariusz",
      paragraphs: [
        "Wiadomości wysłane do nas e-mailem, także z kwestionariusza wdrożeniowego, trafiają do skrzynki obsługiwanej przez Google (Google Workspace). Wykorzystujemy je, aby odpowiedzieć i przygotować ofertę (art. 6 ust. 1 lit. b RODO) oraz utrzymywać kontakt z instytucją (art. 6 ust. 1 lit. f RODO).",
        "Jeśli nie zawrzemy umowy, usuwamy korespondencję po 12 miesiącach. Gdy umowa dojdzie do skutku, przechowujemy ją przez czas umowy i okres wymagany przepisami, np. podatkowymi.",
      ],
    },
    {
      title: "Test widoczności w Google Scholar",
      paragraphs: [
        "Każde sprawdzenie repozytorium na stronie /google-scholar zapisujemy. Zapis obejmuje: wpisany adres repozytorium, adres IP, z którego przyszło zapytanie, informację o przeglądarce (User-Agent), czas oraz wynik testu (czy pod adresem działa DSpace, jego wersję i podsumowanie błędów). Zapisujemy także próby odrzucone, np. po przekroczeniu limitu.",
        "Liczba testów z jednego adresu IP jest ograniczona: do 6 w ciągu 10 minut, do 20 na dobę i do 10 różnych repozytoriów na dobę.",
        "Robimy to, żeby chronić narzędzie przed nadużyciami, m.in. przed wykorzystaniem go do wysyłania zapytań do cudzych serwerów, oraz żeby wiedzieć, które repozytoria sprawdzano, i móc zaproponować instytucji pomoc w poprawkach (art. 6 ust. 1 lit. f RODO).",
        "Test wykonuje nasz serwer w centrum danych DigitalOcean we Frankfurcie (DigitalOcean LLC, USA; dane pozostają w UE, a DigitalOcean przetwarza je w naszym imieniu, na podstawie standardowych klauzul umownych). Strona przekazuje mu adres repozytorium, Twój adres IP i rodzaj przeglądarki; serwer wysyła do wskazanego repozytorium kilkanaście zwykłych zapytań HTTP, przedstawiając się jako IPLWeb-ScholarCheck, i tam też zapisuje wynik. Zapisy przechowujemy przez 12 miesięcy, potem je usuwamy.",
      ],
    },
    {
      title: "Dane zapisane w przeglądarce",
      paragraphs: [
        "Strona zapisuje w pamięci Twojej przeglądarki (localStorage) szkic kwestionariusza wdrożeniowego (usuwany po 30 dniach) i wartości wpisane we wzór opisu przedmiotu zamówienia. Te dane nie są wysyłane do nas ani nikomu innemu. Możesz je usunąć przyciskiem „Wyczyść formularz” albo w ustawieniach przeglądarki.",
      ],
    },
    {
      title: "Twoje prawa",
      paragraphs: [
        "Masz prawo dostępu do swoich danych, ich sprostowania, usunięcia, ograniczenia przetwarzania i przeniesienia, a także prawo sprzeciwu wobec przetwarzania opartego na prawnie uzasadnionym interesie. Możesz też złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki 2, 00-193 Warszawa).",
        "Podanie danych jest dobrowolne. Nie podejmujemy decyzji w sposób zautomatyzowany i nie profilujemy odwiedzających.",
      ],
    },
  ],
}

const en: PrivacyContent = {
  title: "Privacy policy",
  updated: "As of 22 December 2026. The Polish version is binding.",
  sections: [
    {
      title: "Controller",
      paragraphs: [
        `The controller of personal data collected by dspace.iplweb.pl is ${CONTROLLER}. Please write to this address about anything concerning your data.`,
      ],
    },
    {
      title: "Cookies",
      paragraphs: [
        "The site sets a single cookie, “lang”, and only when you pick a language in the switcher. It remembers that choice for a year, so the site does not redirect you by your browser's language. We do not track visitors across websites. The cookie only makes a feature you asked for work, so there is no consent banner.",
      ],
    },
    {
      title: "Visit statistics",
      paragraphs: [
        "We count visits with Vercel Web Analytics (Vercel Inc., USA). It works without cookies and shows us aggregate data only: which pages are read, where visitors come from, their country and device. We also count the use of buttons and tools, such as “Book a call” or the calculator: only that they were used and on which page, never what you typed or selected. We do not link this data to individuals.",
        "The legal basis is our legitimate interest in knowing which content is useful (Art. 6(1)(f) GDPR).",
      ],
    },
    {
      title: "Hosting",
      paragraphs: [
        "The site runs on servers of Vercel Inc. (USA). On every visit the server receives technical connection data, such as the IP address and browser type, and keeps it briefly in logs to deliver the site and protect it from abuse (Art. 6(1)(f) GDPR). Vercel processes this data on our behalf. Transfers outside the EEA rely on the safeguards provided by the GDPR (standard contractual clauses).",
      ],
    },
    {
      title: "Booking a meeting",
      paragraphs: [
        "The “Book a meeting” button opens a Google Calendar booking page. Your browser connects to Google only after you click it. What you enter in the booking form (name, e-mail address) reaches us through Google, and Google also processes it under its own privacy policy. We use booking data to hold the meeting (Art. 6(1)(b) GDPR).",
      ],
    },
    {
      title: "E-mail and the questionnaire",
      paragraphs: [
        "Messages you e-mail us, including the implementation questionnaire, go to a mailbox run by Google (Google Workspace). We use them to reply and prepare an offer (Art. 6(1)(b) GDPR) and to keep in touch with your institution (Art. 6(1)(f) GDPR).",
        "If no contract follows, we delete the correspondence after 12 months. If it does, we keep it for the term of the contract and the period required by law, e.g. tax law.",
      ],
    },
    {
      title: "Google Scholar visibility check",
      paragraphs: [
        "We record every repository check run at /google-scholar: the repository address you typed, the IP address the request came from, your browser type (User-Agent), the time and the result of the check (whether DSpace runs at the address, its version and a summary of the problems found). Refused attempts, e.g. over the limit, are recorded too.",
        "The number of checks from one IP address is limited: up to 6 in 10 minutes, 20 a day and 10 different repositories a day.",
        "We do this to protect the tool from abuse, such as using it to send requests to other people's servers, and to know which repositories were checked so that we can offer the institution help with fixes (Art. 6(1)(f) GDPR).",
        "The check runs on our server in the DigitalOcean data centre in Frankfurt (DigitalOcean LLC, USA; the data stays in the EU, and DigitalOcean processes it on our behalf under standard contractual clauses). The site passes it the repository address, your IP address and browser type; the server sends a dozen or so ordinary HTTP requests to the repository, identifying itself as IPLWeb-ScholarCheck, and keeps the record there. We keep the records for 12 months and then delete them.",
      ],
    },
    {
      title: "Data stored in your browser",
      paragraphs: [
        "The site stores in your browser (localStorage) a draft of the implementation questionnaire (deleted after 30 days) and values typed into the model tender description. This data is not sent to us or anyone else. You can remove it with “Clear the form” or in your browser settings.",
      ],
    },
    {
      title: "Your rights",
      paragraphs: [
        "You have the right to access, rectify and erase your data, to restrict processing, to data portability, and to object to processing based on legitimate interest. You may also lodge a complaint with a supervisory authority; in Poland, the President of the Personal Data Protection Office (ul. Stawki 2, 00-193 Warszawa).",
        "Providing data is voluntary. We make no automated decisions and do not profile visitors.",
      ],
    },
  ],
}

export const PRIVACY: Record<string, PrivacyContent> = { pl, en }
