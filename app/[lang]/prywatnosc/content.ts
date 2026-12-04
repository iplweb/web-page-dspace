// Privacy policy. Polish is the binding version; English serves every other
// site language. Keep it in step with what the site really loads (app/layout.tsx,
// components/booking-link.tsx) and with the notice in app/kwestionariusz/content.ts.

export type PrivacyContent = {
  title: string
  updated: string
  sections: { title: string; paragraphs: string[] }[]
}

const CONTROLLER = "IPL Michał Pasternak, 20-388 Dominów 115M-2, NIP 946-228-27-76, m+dspace@iplweb.pl"

const pl: PrivacyContent = {
  title: "Polityka prywatności",
  updated: "Stan na 5 grudnia 2026 r.",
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
        "Liczymy odwiedziny narzędziem Plausible Analytics (Plausible Insights OÜ, Estonia, serwery w UE) oraz Vercel Web Analytics (Vercel Inc., USA). Oba działają bez ciasteczek i pokazują nam tylko zbiorcze dane: które strony są czytane, skąd przychodzą odwiedzający, z jakiego kraju i urządzenia. Nie łączymy tych danych z osobami.",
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
  updated: "As of 5 December 2026. The Polish version is binding.",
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
        "We count visits with Plausible Analytics (Plausible Insights OÜ, Estonia, servers in the EU) and Vercel Web Analytics (Vercel Inc., USA). Both work without cookies and show us aggregate data only: which pages are read, where visitors come from, their country and device. We do not link this data to individuals.",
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
