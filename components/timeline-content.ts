// Implementation timeline. Durations must agree with the pricing page conditions
// (app/cennik/content.ts): basic installation 4–6 weeks, migration 2–4 weeks from
// complete data, 3 months of warranty.

type Step = { title: string; time: string; we: string; you: string }

export type TimelineContent = {
  title: string
  intro: string
  weLabel: string
  youLabel: string
  // Same order as STEP_IDS in timeline-section.tsx.
  steps: Step[]
  optional: string
  total: string
  questionnaire: string
}

const pl: TimelineContent = {
  title: "Jak przebiega wdrożenie",
  intro: "Typowy harmonogram nowego repozytorium. Część kroków idzie równolegle, a terminy liczymy od chwili, gdy mamy to, czego potrzebujemy od Was.",
  weLabel: "My",
  youLabel: "Wy",
  steps: [
    { title: "Rozmowa i kwestionariusz", time: "tydzień 1", we: "Poznajemy potrzeby, oglądamy obecny system i próbkę danych.", you: "Wypełniony kwestionariusz, a przy migracji próbka ok. 100 rekordów z plikami." },
    { title: "Zamówienie i umowa", time: "1–2 tygodnie", we: "Na prośbę wycena do szacowania wartości zamówienia, a po wyborze wykonawcy umowa z zakresem, etapami i terminami.", you: "Procedura zamówienia zgodna z Waszymi zasadami i decyzja." },
    { title: "Serwer i dostępy", time: "równolegle", we: "Podajemy wymagania i sprawdzamy gotowy serwer.", you: "Serwer z Linuksem, domena, dostęp SSH, konto pocztowe SMTP." },
    { title: "Instalacja i konfiguracja", time: "4–6 tygodni", we: "DSpace z polskim interfejsem, wygląd uczelni, zbiory i kolekcje, formularz zgłoszeniowy, licencje, kopie zapasowe.", you: "Logo i kolory, struktura zbiorów, regulamin i licencja deponowania, osoba kontaktowa w bibliotece." },
    { title: "Migracja danych", time: "2–4 tygodnie", we: "Przeniesienie rekordów, plików i kolekcji z zachowaniem ograniczeń dostępu, raport z liczbami przed i po.", you: "Eksport danych ze starego systemu, decyzje o przypisaniu pól." },
    { title: "Testy i szkolenia", time: "1–2 tygodnie", we: "Szkolenie redaktorów i administratorów, dokumentacja, poprawki po testach.", you: "Testy na własnych przykładach i lista uwag." },
    { title: "Uruchomienie i odbiór", time: "1 dzień", we: "Przełączenie na docelowy adres, zgłoszenie do Google Scholar, OpenAIRE i OpenDOAR.", you: "Zmiana DNS, protokół odbioru." },
    { title: "Gwarancja i wsparcie", time: "3 miesiące, potem wg umowy", we: "Poprawki w ramach gwarancji, potem aktualizacje, kopie zapasowe i pomoc.", you: "Zgłaszanie uwag i potrzeb." },
  ],
  optional: "tylko przy migracji",
  total: "Sama instalacja trwa 4–6 tygodni od udostępnienia serwera i uzgodnienia struktury zbiorów. Od pierwszej rozmowy do uruchomienia mijają zwykle 2–3 miesiące, bo dochodzą zamówienie, testy i szkolenia. Migracja dodaje 2–4 tygodnie od otrzymania kompletu danych.",
  questionnaire: "Wypełnij kwestionariusz wdrożeniowy",
}

const en: TimelineContent = {
  title: "How an implementation goes",
  intro: "A typical timeline for a new repository. Some steps run in parallel, and the clock starts once we have what we need from you.",
  weLabel: "We",
  youLabel: "You",
  steps: [
    { title: "Conversation and questionnaire", time: "week 1", we: "We learn your needs and look at your current system and a sample of the data.", you: "The completed questionnaire and, for a migration, a sample of about 100 records with files." },
    { title: "Procurement and contract", time: "1–2 weeks", we: "On request, a quote for estimating the contract value; once a contractor is chosen, a contract with scope, stages and dates.", you: "A purchasing procedure under your own rules, and a decision." },
    { title: "Server and access", time: "in parallel", we: "We give you the requirements and check the server once it is ready.", you: "A Linux server, a domain, SSH access, an SMTP mail account." },
    { title: "Installation and configuration", time: "4–6 weeks", we: "DSpace with your languages, your institution's look, communities and collections, submission form, licences, backups.", you: "Logo and colours, collection structure, terms of use and deposit licence, a contact person in the library." },
    { title: "Data migration", time: "2–4 weeks", we: "Moving records, files and collections with access restrictions kept, plus a report with counts before and after.", you: "An export from the old system, decisions on field mapping." },
    { title: "Testing and training", time: "1–2 weeks", we: "Training for editors and administrators, documentation, fixes after testing.", you: "Testing with your own examples and a list of remarks." },
    { title: "Launch and acceptance", time: "1 day", we: "Switching to the final address, registration with Google Scholar, OpenAIRE and OpenDOAR.", you: "DNS change, acceptance report." },
    { title: "Warranty and care", time: "3 months, then by contract", we: "Fixes under warranty, then updates, backups and help.", you: "Reporting remarks and needs." },
  ],
  optional: "only with a migration",
  total: "The installation itself takes 4–6 weeks from server access and an agreed collection structure. From the first conversation to launch it is usually 2–3 months, because procurement, testing and training come on top. A migration adds 2–4 weeks from receiving complete data.",
  questionnaire: "Fill in the implementation questionnaire",
}

const de: TimelineContent = {
  title: "So läuft eine Einführung ab",
  intro: "Ein typischer Zeitplan für ein neues Repositorium. Einige Schritte laufen parallel, und die Fristen beginnen, sobald wir haben, was wir von Ihnen brauchen.",
  weLabel: "Wir",
  youLabel: "Sie",
  steps: [
    { title: "Gespräch und Fragebogen", time: "Woche 1", we: "Wir lernen Ihren Bedarf kennen und sehen uns das bestehende System und eine Datenprobe an.", you: "Der ausgefüllte Fragebogen und bei einer Migration eine Probe von etwa 100 Datensätzen mit Dateien." },
    { title: "Beschaffung und Vertrag", time: "1–2 Wochen", we: "Auf Wunsch eine Preisauskunft zur Schätzung des Auftragswerts; nach der Vergabe ein Vertrag mit Umfang, Etappen und Terminen.", you: "Ein Beschaffungsverfahren nach Ihren Regeln und eine Entscheidung." },
    { title: "Server und Zugänge", time: "parallel", we: "Wir nennen die Anforderungen und prüfen den bereitgestellten Server.", you: "Ein Linux-Server, eine Domain, SSH-Zugang, ein SMTP-Konto." },
    { title: "Installation und Konfiguration", time: "4–6 Wochen", we: "DSpace in Ihren Sprachen, Design der Hochschule, Bereiche und Sammlungen, Einreichungsformular, Lizenzen, Backups.", you: "Logo und Farben, Struktur der Sammlungen, Nutzungsbedingungen und Einreichungslizenz, eine Ansprechperson in der Bibliothek." },
    { title: "Datenmigration", time: "2–4 Wochen", we: "Übernahme von Datensätzen, Dateien und Sammlungen mit Zugriffsbeschränkungen, Bericht mit Zahlen vorher und nachher.", you: "Ein Export aus dem alten System, Entscheidungen zur Feldzuordnung." },
    { title: "Tests und Schulungen", time: "1–2 Wochen", we: "Schulung für Redaktion und Administration, Dokumentation, Korrekturen nach den Tests.", you: "Tests mit eigenen Beispielen und eine Liste von Anmerkungen." },
    { title: "Start und Abnahme", time: "1 Tag", we: "Umschaltung auf die endgültige Adresse, Anmeldung bei Google Scholar, OpenAIRE und OpenDOAR.", you: "DNS-Änderung, Abnahmeprotokoll." },
    { title: "Gewährleistung und Betreuung", time: "3 Monate, dann laut Vertrag", we: "Korrekturen im Rahmen der Gewährleistung, danach Updates, Backups und Hilfe.", you: "Anmerkungen und Bedarf melden." },
  ],
  optional: "nur bei einer Migration",
  total: "Die Installation selbst dauert 4–6 Wochen ab Serverzugang und abgestimmter Sammlungsstruktur. Vom ersten Gespräch bis zum Start vergehen meist 2–3 Monate, weil Beschaffung, Tests und Schulungen hinzukommen. Eine Migration dauert zusätzlich 2–4 Wochen ab Erhalt aller Daten.",
  questionnaire: "Einführungsfragebogen ausfüllen",
}

const fr: TimelineContent = {
  title: "Déroulement d'un déploiement",
  intro: "Le calendrier type d'un nouveau dépôt. Certaines étapes se font en parallèle, et les délais courent dès que nous avons ce qu'il nous faut de votre part.",
  weLabel: "Nous",
  youLabel: "Vous",
  steps: [
    { title: "Échange et questionnaire", time: "semaine 1", we: "Nous découvrons vos besoins, votre système actuel et un échantillon de données.", you: "Le questionnaire rempli et, en cas de migration, un échantillon d'environ 100 notices avec fichiers." },
    { title: "Achat et contrat", time: "1–2 semaines", we: "Sur demande, un chiffrage pour estimer la valeur du marché ; une fois le prestataire choisi, un contrat avec périmètre, étapes et délais.", you: "Une procédure d'achat selon vos règles, et la décision." },
    { title: "Serveur et accès", time: "en parallèle", we: "Nous fournissons les prérequis et vérifions le serveur une fois prêt.", you: "Un serveur Linux, un domaine, un accès SSH, un compte de messagerie SMTP." },
    { title: "Installation et configuration", time: "4–6 semaines", we: "DSpace dans vos langues, charte graphique de l'établissement, communautés et collections, formulaire de dépôt, licences, sauvegardes.", you: "Logo et couleurs, structure des collections, conditions d'utilisation et licence de dépôt, un contact à la bibliothèque." },
    { title: "Migration des données", time: "2–4 semaines", we: "Reprise des notices, fichiers et collections en conservant les restrictions d'accès, rapport avec les chiffres avant et après.", you: "Un export de l'ancien système, les décisions de correspondance des champs." },
    { title: "Tests et formations", time: "1–2 semaines", we: "Formation des rédacteurs et administrateurs, documentation, corrections après tests.", you: "Des tests sur vos propres exemples et une liste de remarques." },
    { title: "Mise en ligne et réception", time: "1 jour", we: "Bascule vers l'adresse définitive, inscription à Google Scholar, OpenAIRE et OpenDOAR.", you: "Modification DNS, procès-verbal de réception." },
    { title: "Garantie et maintenance", time: "3 mois, puis selon contrat", we: "Corrections sous garantie, puis mises à jour, sauvegardes et assistance.", you: "Signaler remarques et besoins." },
  ],
  optional: "seulement en cas de migration",
  total: "L'installation elle-même prend 4 à 6 semaines à partir de l'accès au serveur et de l'accord sur la structure des collections. Entre le premier échange et la mise en ligne, il faut en général 2 à 3 mois, car s'y ajoutent l'achat, les tests et les formations. Une migration ajoute 2 à 4 semaines à partir de la réception de toutes les données.",
  questionnaire: "Remplir le questionnaire de déploiement",
}

const uk: TimelineContent = {
  title: "Як проходить впровадження",
  intro: "Типовий графік нового репозитарію. Частина кроків іде паралельно, а строки рахуємо з моменту, коли маємо від вас усе потрібне.",
  weLabel: "Ми",
  youLabel: "Ви",
  steps: [
    { title: "Розмова й анкета", time: "1-й тиждень", we: "Знайомимося з потребами, чинною системою і вибіркою даних.", you: "Заповнена анкета, а при міграції — вибірка близько 100 записів із файлами." },
    { title: "Закупівля й договір", time: "1–2 тижні", we: "На прохання — розрахунок для оцінки вартості закупівлі; після вибору виконавця — договір з обсягом, етапами й строками.", you: "Процедура закупівлі за вашими правилами й рішення." },
    { title: "Сервер і доступи", time: "паралельно", we: "Надаємо вимоги й перевіряємо підготовлений сервер.", you: "Сервер з Linux, домен, доступ SSH, поштовий обліковий запис SMTP." },
    { title: "Встановлення й налаштування", time: "4–6 тижнів", we: "DSpace вашими мовами, оформлення установи, фонди й колекції, форма подання, ліцензії, резервні копії.", you: "Логотип і кольори, структура колекцій, правила користування й ліцензія депонування, контактна особа в бібліотеці." },
    { title: "Міграція даних", time: "2–4 тижні", we: "Перенесення записів, файлів і колекцій зі збереженням обмежень доступу, звіт із кількостями до і після.", you: "Експорт зі старої системи, рішення щодо відповідності полів." },
    { title: "Тести й навчання", time: "1–2 тижні", we: "Навчання редакторів і адміністраторів, документація, виправлення після тестів.", you: "Тести на власних прикладах і список зауважень." },
    { title: "Запуск і приймання", time: "1 день", we: "Перемикання на цільову адресу, реєстрація в Google Scholar, OpenAIRE та OpenDOAR.", you: "Зміна DNS, акт приймання." },
    { title: "Гарантія й супровід", time: "3 місяці, далі за договором", we: "Виправлення в межах гарантії, далі оновлення, резервні копії й допомога.", you: "Повідомлення про зауваження й потреби." },
  ],
  optional: "лише при міграції",
  total: "Саме встановлення триває 4–6 тижнів від надання доступу до сервера й узгодження структури колекцій. Від першої розмови до запуску зазвичай минає 2–3 місяці, бо додаються закупівля, тести й навчання. Міграція додає 2–4 тижні від отримання повних даних.",
  questionnaire: "Заповнити анкету впровадження",
}

export const TIMELINE: Record<string, TimelineContent> = { pl, en, de, fr, uk }
