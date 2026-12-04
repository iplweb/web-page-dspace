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
    { title: "Oferta i umowa", time: "1–2 tygodnie", we: "Oferta z zakresem, etapami i terminami. Na życzenie wycena do szacowania wartości zamówienia.", you: "Decyzja i, jeśli trzeba, procedura zamówienia." },
    { title: "Serwer i dostępy", time: "równolegle", we: "Podajemy wymagania i sprawdzamy gotowy serwer.", you: "Serwer z Linuksem, domena, dostęp SSH, konto pocztowe SMTP." },
    { title: "Instalacja i konfiguracja", time: "4–6 tygodni", we: "DSpace z polskim interfejsem, wygląd uczelni, zbiory i kolekcje, formularz zgłoszeniowy, licencje, kopie zapasowe.", you: "Logo i kolory, struktura zbiorów, regulamin i licencja deponowania, osoba kontaktowa w bibliotece." },
    { title: "Migracja danych", time: "2–4 tygodnie", we: "Przeniesienie rekordów, plików i kolekcji z zachowaniem ograniczeń dostępu, raport z liczbami przed i po.", you: "Eksport danych ze starego systemu, decyzje o przypisaniu pól." },
    { title: "Testy i szkolenia", time: "1–2 tygodnie", we: "Szkolenie redaktorów i administratorów, dokumentacja, poprawki po testach.", you: "Testy na własnych przykładach i lista uwag." },
    { title: "Uruchomienie i odbiór", time: "1 dzień", we: "Przełączenie na docelowy adres, zgłoszenie do Google Scholar, OpenAIRE i OpenDOAR.", you: "Zmiana DNS, protokół odbioru." },
    { title: "Gwarancja i opieka", time: "3 miesiące, potem wg umowy", we: "Poprawki w ramach gwarancji, potem aktualizacje, kopie zapasowe i pomoc.", you: "Zgłaszanie uwag i potrzeb." },
  ],
  optional: "tylko przy migracji",
  total: "Bez migracji zwykle 2–3 miesiące od pierwszej rozmowy do uruchomienia. Migracja wydłuża to o 2–4 tygodnie.",
  questionnaire: "Wypełnij kwestionariusz wdrożeniowy",
}

const en: TimelineContent = {
  title: "How an implementation goes",
  intro: "A typical timeline for a new repository. Some steps run in parallel, and the clock starts once we have what we need from you.",
  weLabel: "We",
  youLabel: "You",
  steps: [
    { title: "Conversation and questionnaire", time: "week 1", we: "We learn your needs and look at your current system and a sample of the data.", you: "The completed questionnaire and, for a migration, a sample of about 100 records with files." },
    { title: "Offer and contract", time: "1–2 weeks", we: "An offer with scope, stages and dates. On request, a quote for estimating the contract value.", you: "A decision and, if needed, the procurement procedure." },
    { title: "Server and access", time: "in parallel", we: "We give you the requirements and check the server once it is ready.", you: "A Linux server, a domain, SSH access, an SMTP mail account." },
    { title: "Installation and configuration", time: "4–6 weeks", we: "DSpace with your languages, your institution's look, communities and collections, submission form, licences, backups.", you: "Logo and colours, collection structure, terms of use and deposit licence, a contact person in the library." },
    { title: "Data migration", time: "2–4 weeks", we: "Moving records, files and collections with access restrictions kept, plus a report with counts before and after.", you: "An export from the old system, decisions on field mapping." },
    { title: "Testing and training", time: "1–2 weeks", we: "Training for editors and administrators, documentation, fixes after testing.", you: "Testing with your own examples and a list of remarks." },
    { title: "Launch and acceptance", time: "1 day", we: "Switching to the final address, registration with Google Scholar, OpenAIRE and OpenDOAR.", you: "DNS change, acceptance report." },
    { title: "Warranty and care", time: "3 months, then by contract", we: "Fixes under warranty, then updates, backups and help.", you: "Reporting remarks and needs." },
  ],
  optional: "only with a migration",
  total: "Without a migration usually 2–3 months from the first conversation to launch. A migration adds 2–4 weeks.",
  questionnaire: "Fill in the implementation questionnaire",
}

const de: TimelineContent = {
  title: "So läuft eine Einführung ab",
  intro: "Ein typischer Zeitplan für ein neues Repositorium. Einige Schritte laufen parallel, und die Fristen beginnen, sobald wir haben, was wir von Ihnen brauchen.",
  weLabel: "Wir",
  youLabel: "Sie",
  steps: [
    { title: "Gespräch und Fragebogen", time: "Woche 1", we: "Wir lernen Ihren Bedarf kennen und sehen uns das bestehende System und eine Datenprobe an.", you: "Der ausgefüllte Fragebogen und bei einer Migration eine Probe von etwa 100 Datensätzen mit Dateien." },
    { title: "Angebot und Vertrag", time: "1–2 Wochen", we: "Ein Angebot mit Umfang, Etappen und Terminen. Auf Wunsch eine Preisauskunft zur Schätzung des Auftragswerts.", you: "Entscheidung und, falls nötig, das Vergabeverfahren." },
    { title: "Server und Zugänge", time: "parallel", we: "Wir nennen die Anforderungen und prüfen den bereitgestellten Server.", you: "Ein Linux-Server, eine Domain, SSH-Zugang, ein SMTP-Konto." },
    { title: "Installation und Konfiguration", time: "4–6 Wochen", we: "DSpace in Ihren Sprachen, Design der Hochschule, Bereiche und Sammlungen, Einreichungsformular, Lizenzen, Backups.", you: "Logo und Farben, Struktur der Sammlungen, Nutzungsbedingungen und Einreichungslizenz, eine Ansprechperson in der Bibliothek." },
    { title: "Datenmigration", time: "2–4 Wochen", we: "Übernahme von Datensätzen, Dateien und Sammlungen mit Zugriffsbeschränkungen, Bericht mit Zahlen vorher und nachher.", you: "Ein Export aus dem alten System, Entscheidungen zur Feldzuordnung." },
    { title: "Tests und Schulungen", time: "1–2 Wochen", we: "Schulung für Redaktion und Administration, Dokumentation, Korrekturen nach den Tests.", you: "Tests mit eigenen Beispielen und eine Liste von Anmerkungen." },
    { title: "Start und Abnahme", time: "1 Tag", we: "Umschaltung auf die endgültige Adresse, Anmeldung bei Google Scholar, OpenAIRE und OpenDOAR.", you: "DNS-Änderung, Abnahmeprotokoll." },
    { title: "Gewährleistung und Betreuung", time: "3 Monate, dann laut Vertrag", we: "Korrekturen im Rahmen der Gewährleistung, danach Updates, Backups und Hilfe.", you: "Anmerkungen und Bedarf melden." },
  ],
  optional: "nur bei einer Migration",
  total: "Ohne Migration meist 2–3 Monate vom ersten Gespräch bis zum Start. Eine Migration verlängert das um 2–4 Wochen.",
  questionnaire: "Einführungsfragebogen ausfüllen",
}

const fr: TimelineContent = {
  title: "Déroulement d'un déploiement",
  intro: "Le calendrier type d'un nouveau dépôt. Certaines étapes se font en parallèle, et les délais courent dès que nous avons ce qu'il nous faut de votre part.",
  weLabel: "Nous",
  youLabel: "Vous",
  steps: [
    { title: "Échange et questionnaire", time: "semaine 1", we: "Nous découvrons vos besoins, votre système actuel et un échantillon de données.", you: "Le questionnaire rempli et, en cas de migration, un échantillon d'environ 100 notices avec fichiers." },
    { title: "Offre et contrat", time: "1–2 semaines", we: "Une offre avec périmètre, étapes et délais. Sur demande, un chiffrage pour estimer la valeur du marché.", you: "La décision et, si nécessaire, la procédure d'achat." },
    { title: "Serveur et accès", time: "en parallèle", we: "Nous fournissons les prérequis et vérifions le serveur une fois prêt.", you: "Un serveur Linux, un domaine, un accès SSH, un compte de messagerie SMTP." },
    { title: "Installation et configuration", time: "4–6 semaines", we: "DSpace dans vos langues, charte graphique de l'établissement, communautés et collections, formulaire de dépôt, licences, sauvegardes.", you: "Logo et couleurs, structure des collections, conditions d'utilisation et licence de dépôt, un contact à la bibliothèque." },
    { title: "Migration des données", time: "2–4 semaines", we: "Reprise des notices, fichiers et collections en conservant les restrictions d'accès, rapport avec les chiffres avant et après.", you: "Un export de l'ancien système, les décisions de correspondance des champs." },
    { title: "Tests et formations", time: "1–2 semaines", we: "Formation des rédacteurs et administrateurs, documentation, corrections après tests.", you: "Des tests sur vos propres exemples et une liste de remarques." },
    { title: "Mise en ligne et réception", time: "1 jour", we: "Bascule vers l'adresse définitive, inscription à Google Scholar, OpenAIRE et OpenDOAR.", you: "Modification DNS, procès-verbal de réception." },
    { title: "Garantie et maintenance", time: "3 mois, puis selon contrat", we: "Corrections sous garantie, puis mises à jour, sauvegardes et assistance.", you: "Signaler remarques et besoins." },
  ],
  optional: "seulement en cas de migration",
  total: "Sans migration, en général 2 à 3 mois entre le premier échange et la mise en ligne. Une migration ajoute 2 à 4 semaines.",
  questionnaire: "Remplir le questionnaire de déploiement",
}

const cs: TimelineContent = {
  title: "Jak probíhá zavedení",
  intro: "Typický harmonogram nového repozitáře. Některé kroky běží souběžně a lhůty počítáme od chvíle, kdy máme od vás vše potřebné.",
  weLabel: "My",
  youLabel: "Vy",
  steps: [
    { title: "Rozhovor a dotazník", time: "1. týden", we: "Seznámíme se s vašimi potřebami, současným systémem a vzorkem dat.", you: "Vyplněný dotazník a při migraci vzorek asi 100 záznamů se soubory." },
    { title: "Nabídka a smlouva", time: "1–2 týdny", we: "Nabídka s rozsahem, etapami a termíny. Na přání cenový odhad pro stanovení hodnoty zakázky.", you: "Rozhodnutí a v případě potřeby zadávací řízení." },
    { title: "Server a přístupy", time: "souběžně", we: "Předáme požadavky a zkontrolujeme připravený server.", you: "Linuxový server, doména, přístup SSH, poštovní účet SMTP." },
    { title: "Instalace a konfigurace", time: "4–6 týdnů", we: "DSpace ve vašich jazycích, vzhled instituce, komunity a kolekce, formulář pro vkládání, licence, zálohy.", you: "Logo a barvy, struktura kolekcí, podmínky užívání a licence pro vkládání, kontaktní osoba v knihovně." },
    { title: "Migrace dat", time: "2–4 týdny", we: "Převod záznamů, souborů a kolekcí se zachováním omezení přístupu, zpráva s počty před a po.", you: "Export ze starého systému, rozhodnutí o mapování polí." },
    { title: "Testy a školení", time: "1–2 týdny", we: "Školení redaktorů a správců, dokumentace, opravy po testech.", you: "Testy na vlastních příkladech a seznam připomínek." },
    { title: "Spuštění a předání", time: "1 den", we: "Přepnutí na cílovou adresu, registrace v Google Scholar, OpenAIRE a OpenDOAR.", you: "Změna DNS, předávací protokol." },
    { title: "Záruka a péče", time: "3 měsíce, pak dle smlouvy", we: "Opravy v rámci záruky, poté aktualizace, zálohy a pomoc.", you: "Hlášení připomínek a potřeb." },
  ],
  optional: "jen při migraci",
  total: "Bez migrace obvykle 2–3 měsíce od prvního rozhovoru do spuštění. Migrace to prodlouží o 2–4 týdny.",
  questionnaire: "Vyplnit dotazník k zavedení",
}

const sk: TimelineContent = {
  title: "Ako prebieha zavedenie",
  intro: "Typický harmonogram nového repozitára. Niektoré kroky bežia súbežne a lehoty počítame od chvíle, keď máme od vás všetko potrebné.",
  weLabel: "My",
  youLabel: "Vy",
  steps: [
    { title: "Rozhovor a dotazník", time: "1. týždeň", we: "Spoznáme vaše potreby, súčasný systém a vzorku dát.", you: "Vyplnený dotazník a pri migrácii vzorka asi 100 záznamov so súbormi." },
    { title: "Ponuka a zmluva", time: "1–2 týždne", we: "Ponuka s rozsahom, etapami a termínmi. Na želanie cenový odhad na určenie hodnoty zákazky.", you: "Rozhodnutie a v prípade potreby verejné obstarávanie." },
    { title: "Server a prístupy", time: "súbežne", we: "Odovzdáme požiadavky a skontrolujeme pripravený server.", you: "Linuxový server, doména, prístup SSH, poštový účet SMTP." },
    { title: "Inštalácia a konfigurácia", time: "4–6 týždňov", we: "DSpace vo vašich jazykoch, vzhľad inštitúcie, komunity a kolekcie, formulár na vkladanie, licencie, zálohy.", you: "Logo a farby, štruktúra kolekcií, podmienky používania a licencia na vkladanie, kontaktná osoba v knižnici." },
    { title: "Migrácia dát", time: "2–4 týždne", we: "Prevod záznamov, súborov a kolekcií so zachovaním obmedzení prístupu, správa s počtami pred a po.", you: "Export zo starého systému, rozhodnutia o mapovaní polí." },
    { title: "Testy a školenia", time: "1–2 týždne", we: "Školenie redaktorov a správcov, dokumentácia, opravy po testoch.", you: "Testy na vlastných príkladoch a zoznam pripomienok." },
    { title: "Spustenie a odovzdanie", time: "1 deň", we: "Prepnutie na cieľovú adresu, registrácia v Google Scholar, OpenAIRE a OpenDOAR.", you: "Zmena DNS, odovzdávací protokol." },
    { title: "Záruka a starostlivosť", time: "3 mesiace, potom podľa zmluvy", we: "Opravy v rámci záruky, potom aktualizácie, zálohy a pomoc.", you: "Hlásenie pripomienok a potrieb." },
  ],
  optional: "len pri migrácii",
  total: "Bez migrácie zvyčajne 2–3 mesiace od prvého rozhovoru po spustenie. Migrácia to predĺži o 2–4 týždne.",
  questionnaire: "Vyplniť dotazník k zavedeniu",
}

const uk: TimelineContent = {
  title: "Як проходить впровадження",
  intro: "Типовий графік нового репозитарію. Частина кроків іде паралельно, а строки рахуємо з моменту, коли маємо від вас усе потрібне.",
  weLabel: "Ми",
  youLabel: "Ви",
  steps: [
    { title: "Розмова й анкета", time: "1-й тиждень", we: "Знайомимося з потребами, чинною системою і вибіркою даних.", you: "Заповнена анкета, а при міграції — вибірка близько 100 записів із файлами." },
    { title: "Пропозиція й договір", time: "1–2 тижні", we: "Пропозиція з обсягом, етапами й строками. На прохання — розрахунок для оцінки вартості закупівлі.", you: "Рішення і, за потреби, процедура закупівлі." },
    { title: "Сервер і доступи", time: "паралельно", we: "Надаємо вимоги й перевіряємо підготовлений сервер.", you: "Сервер з Linux, домен, доступ SSH, поштовий обліковий запис SMTP." },
    { title: "Встановлення й налаштування", time: "4–6 тижнів", we: "DSpace вашими мовами, оформлення установи, фонди й колекції, форма подання, ліцензії, резервні копії.", you: "Логотип і кольори, структура колекцій, правила користування й ліцензія депонування, контактна особа в бібліотеці." },
    { title: "Міграція даних", time: "2–4 тижні", we: "Перенесення записів, файлів і колекцій зі збереженням обмежень доступу, звіт із кількостями до і після.", you: "Експорт зі старої системи, рішення щодо відповідності полів." },
    { title: "Тести й навчання", time: "1–2 тижні", we: "Навчання редакторів і адміністраторів, документація, виправлення після тестів.", you: "Тести на власних прикладах і список зауважень." },
    { title: "Запуск і приймання", time: "1 день", we: "Перемикання на цільову адресу, реєстрація в Google Scholar, OpenAIRE та OpenDOAR.", you: "Зміна DNS, акт приймання." },
    { title: "Гарантія й супровід", time: "3 місяці, далі за договором", we: "Виправлення в межах гарантії, далі оновлення, резервні копії й допомога.", you: "Повідомлення про зауваження й потреби." },
  ],
  optional: "лише при міграції",
  total: "Без міграції зазвичай 2–3 місяці від першої розмови до запуску. Міграція додає 2–4 тижні.",
  questionnaire: "Заповнити анкету впровадження",
}

const lv: TimelineContent = {
  title: "Kā notiek ieviešana",
  intro: "Tipisks jauna repozitorija grafiks. Daži soļi notiek paralēli, un termiņus skaitām no brīža, kad no jums ir saņemts viss vajadzīgais.",
  weLabel: "Mēs",
  youLabel: "Jūs",
  steps: [
    { title: "Saruna un anketa", time: "1. nedēļa", we: "Iepazīstam vajadzības, pašreizējo sistēmu un datu paraugu.", you: "Aizpildīta anketa un migrācijas gadījumā ap 100 ierakstu paraugs ar failiem." },
    { title: "Piedāvājums un līgums", time: "1–2 nedēļas", we: "Piedāvājums ar apjomu, posmiem un termiņiem. Pēc pieprasījuma — tāme līguma vērtības noteikšanai.", you: "Lēmums un, ja vajag, iepirkuma procedūra." },
    { title: "Serveris un piekļuves", time: "paralēli", we: "Nosūtām prasības un pārbaudām sagatavoto serveri.", you: "Linux serveris, domēns, SSH piekļuve, SMTP pasta konts." },
    { title: "Instalēšana un konfigurēšana", time: "4–6 nedēļas", we: "DSpace jūsu valodās, iestādes noformējums, kopienas un kolekcijas, iesniegšanas veidlapa, licences, rezerves kopijas.", you: "Logotips un krāsas, kolekciju struktūra, lietošanas noteikumi un deponēšanas licence, kontaktpersona bibliotēkā." },
    { title: "Datu migrācija", time: "2–4 nedēļas", we: "Ierakstu, failu un kolekciju pārnešana, saglabājot piekļuves ierobežojumus, atskaite ar skaitļiem pirms un pēc.", you: "Eksports no vecās sistēmas, lēmumi par lauku atbilstību." },
    { title: "Testi un apmācības", time: "1–2 nedēļas", we: "Redaktoru un administratoru apmācība, dokumentācija, labojumi pēc testiem.", you: "Testi ar saviem piemēriem un piezīmju saraksts." },
    { title: "Palaišana un pieņemšana", time: "1 diena", we: "Pārslēgšana uz galīgo adresi, reģistrācija Google Scholar, OpenAIRE un OpenDOAR.", you: "DNS maiņa, pieņemšanas akts." },
    { title: "Garantija un uzturēšana", time: "3 mēneši, pēc tam pēc līguma", we: "Labojumi garantijas ietvaros, pēc tam atjauninājumi, rezerves kopijas un palīdzība.", you: "Piezīmju un vajadzību paziņošana." },
  ],
  optional: "tikai migrācijas gadījumā",
  total: "Bez migrācijas parasti 2–3 mēneši no pirmās sarunas līdz palaišanai. Migrācija to pagarina par 2–4 nedēļām.",
  questionnaire: "Aizpildīt ieviešanas anketu",
}

const es: TimelineContent = {
  title: "Cómo es una implantación",
  intro: "El calendario típico de un repositorio nuevo. Algunos pasos van en paralelo, y los plazos cuentan desde que tenemos lo que necesitamos de ustedes.",
  weLabel: "Nosotros",
  youLabel: "Ustedes",
  steps: [
    { title: "Conversación y cuestionario", time: "semana 1", we: "Conocemos sus necesidades, el sistema actual y una muestra de datos.", you: "El cuestionario rellenado y, si hay migración, una muestra de unos 100 registros con archivos." },
    { title: "Oferta y contrato", time: "1–2 semanas", we: "Una oferta con alcance, etapas y plazos. Si lo piden, un presupuesto para estimar el valor del contrato.", you: "La decisión y, si hace falta, el procedimiento de contratación." },
    { title: "Servidor y accesos", time: "en paralelo", we: "Les damos los requisitos y revisamos el servidor una vez listo.", you: "Un servidor Linux, un dominio, acceso SSH, una cuenta de correo SMTP." },
    { title: "Instalación y configuración", time: "4–6 semanas", we: "DSpace en sus idiomas, imagen de la institución, comunidades y colecciones, formulario de envío, licencias, copias de seguridad.", you: "Logotipo y colores, estructura de colecciones, condiciones de uso y licencia de depósito, una persona de contacto en la biblioteca." },
    { title: "Migración de datos", time: "2–4 semanas", we: "Traslado de registros, archivos y colecciones conservando las restricciones de acceso, con informe de recuentos antes y después.", you: "Una exportación del sistema antiguo, decisiones sobre la correspondencia de campos." },
    { title: "Pruebas y formación", time: "1–2 semanas", we: "Formación de editores y administradores, documentación, correcciones tras las pruebas.", you: "Pruebas con sus propios ejemplos y una lista de observaciones." },
    { title: "Puesta en marcha y recepción", time: "1 día", we: "Cambio a la dirección definitiva, registro en Google Scholar, OpenAIRE y OpenDOAR.", you: "Cambio de DNS, acta de recepción." },
    { title: "Garantía y mantenimiento", time: "3 meses, después según contrato", we: "Correcciones en garantía, después actualizaciones, copias y ayuda.", you: "Comunicar observaciones y necesidades." },
  ],
  optional: "solo con migración",
  total: "Sin migración, normalmente 2–3 meses desde la primera conversación hasta la puesta en marcha. La migración añade 2–4 semanas.",
  questionnaire: "Rellenar el cuestionario de implantación",
}

const pt: TimelineContent = {
  title: "Como decorre uma implementação",
  intro: "O calendário típico de um novo repositório. Alguns passos decorrem em paralelo, e os prazos contam a partir do momento em que temos o que precisamos da vossa parte.",
  weLabel: "Nós",
  youLabel: "Vós",
  steps: [
    { title: "Conversa e questionário", time: "semana 1", we: "Conhecemos as necessidades, o sistema atual e uma amostra dos dados.", you: "O questionário preenchido e, havendo migração, uma amostra de cerca de 100 registos com ficheiros." },
    { title: "Proposta e contrato", time: "1–2 semanas", we: "Uma proposta com âmbito, fases e prazos. A pedido, um orçamento para estimar o valor do contrato.", you: "A decisão e, se necessário, o procedimento de contratação." },
    { title: "Servidor e acessos", time: "em paralelo", we: "Indicamos os requisitos e verificamos o servidor quando estiver pronto.", you: "Um servidor Linux, um domínio, acesso SSH, uma conta de correio SMTP." },
    { title: "Instalação e configuração", time: "4–6 semanas", we: "DSpace nas vossas línguas, imagem da instituição, comunidades e coleções, formulário de submissão, licenças, cópias de segurança.", you: "Logótipo e cores, estrutura das coleções, termos de utilização e licença de depósito, uma pessoa de contacto na biblioteca." },
    { title: "Migração de dados", time: "2–4 semanas", we: "Transferência de registos, ficheiros e coleções mantendo as restrições de acesso, com relatório dos números antes e depois.", you: "Uma exportação do sistema antigo, decisões sobre a correspondência de campos." },
    { title: "Testes e formação", time: "1–2 semanas", we: "Formação de editores e administradores, documentação, correções após os testes.", you: "Testes com os vossos próprios exemplos e uma lista de observações." },
    { title: "Arranque e receção", time: "1 dia", we: "Mudança para o endereço definitivo, registo no Google Scholar, OpenAIRE e OpenDOAR.", you: "Alteração de DNS, auto de receção." },
    { title: "Garantia e manutenção", time: "3 meses, depois conforme contrato", we: "Correções em garantia, depois atualizações, cópias e apoio.", you: "Comunicar observações e necessidades." },
  ],
  optional: "só com migração",
  total: "Sem migração, normalmente 2–3 meses desde a primeira conversa até ao arranque. A migração acrescenta 2–4 semanas.",
  questionnaire: "Preencher o questionário de implementação",
}

export const TIMELINE: Record<string, TimelineContent> = { pl, en, de, fr, cs, sk, uk, lv, es, pt }
