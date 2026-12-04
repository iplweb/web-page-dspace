// Server requirements for DSpace 10 as we install it (Docker stack, dspace-iplweb).
// Software versions: DSpace 10.1 sources (pom.xml java.version 21, dspace-angular
// engines node >=20 <25, Solr 9). Memory: JAVA_OPTS of the stack (REST API -Xmx2g,
// CLI/cron -Xmx1g) plus Solr, PostgreSQL and the Angular SSR server.

type Pair = [label: string, value: string]
type Row = [label: string, minimum: string, recommended: string]

export type Content = {
  h1: string
  lead: string
  install: string
  head: [parameter: string, minimum: string, recommended: string]
  // CPU, RAM, system disk, file space, backups, who it is for.
  rows: Row[]
  why: string
  bigger: string
  memoryTitle: string
  memoryLead: string
  memory: Pair[]
  softwareTitle: string
  softwareLead: string
  software: Pair[]
  networkTitle: string
  network: string[]
  sharedTitle: string
  sharedText: string
  ctaTitle: string
  ctaText: string
  book: string
  close: string
}

const VERSIONS: Pair[] = [
  ["DSpace", "10.1"],
  ["Java", "21"],
  ["PostgreSQL", "17"],
  ["Apache Solr", "9"],
  ["Node.js", "22"],
]

const pl: Content = {
  h1: "Wymagania serwera dla DSpace",
  lead: "Serwer może być fizyczny albo wirtualny, w serwerowni uczelni albo w chmurze. Poniżej dwa warianty: minimalny, na którym DSpace działa, i sugerowany, na którym działa wygodnie.",
  install: "Instalację i konfigurację robimy my. Wystarczy czysty serwer z Linuksem i dostęp SSH.",
  head: ["Parametr", "Minimum", "Sugerowane"],
  rows: [
    ["Procesor", "2 vCPU", "4 vCPU"],
    ["Pamięć RAM", "8 GB", "16 GB"],
    ["Dysk systemowy (SSD)", "50 GB", "100 GB"],
    ["Miejsce na pliki", "rozmiar plików + 50%", "rozmiar plików × 2"],
    ["Kopie zapasowe", "na innym dysku lub serwerze", "codziennie, poza serwerem, 30 dni wstecz"],
    ["Dla kogo", "testy, małe repozytorium do ok. 10 tys. pozycji", "repozytorium uczelni w produkcji, do ok. 100 tys. pozycji"],
  ],
  why: "Repozytoria są masowo odwiedzane przez boty, także crawlery AI. Na 8 GB każdy większy skok ruchu albo pełna reindeksacja wyszukiwarki spowalnia stronę. Na 16 GB jest zapas.",
  bigger: "Ponad 100 tys. pozycji, kilka terabajtów plików albo duży ruch: rozdzielamy bazę danych, wyszukiwarkę i interfejs na osobne serwery. To wyceniamy indywidualnie.",
  memoryTitle: "Na co idzie pamięć",
  memoryLead: "DSpace to kilka współpracujących usług. Każda potrzebuje własnej pamięci:",
  memory: [
    ["REST API (Java)", "2 GB"],
    ["Zadania okresowe (Java, tylko w trakcie pracy)", "1 GB"],
    ["Wyszukiwarka Solr", "1–2 GB"],
    ["Baza danych PostgreSQL", "1 GB"],
    ["Interfejs Angular (renderowanie po stronie serwera)", "1–2 GB"],
    ["System i pamięć podręczna plików", "reszta"],
  ],
  softwareTitle: "Oprogramowanie",
  softwareLead: "Od Was potrzebny jest tylko 64-bitowy Linux: Ubuntu 24.04 LTS albo Debian 12 lub 13. Resztę instalujemy sami, wszystko działa w kontenerach Docker:",
  software: VERSIONS,
  networkTitle: "Sieć i dostępy",
  network: [
    "Domena lub subdomena (np. repozytorium.uczelnia.pl) z rekordem DNS wskazującym na serwer.",
    "Porty 80 i 443 otwarte z internetu. Certyfikat HTTPS (Let's Encrypt) odnawia się sam.",
    "Dostęp SSH dla nas (klucz, uprawnienia sudo), bezpośrednio albo przez VPN.",
    "Konto pocztowe SMTP do wysyłki powiadomień: rejestracja, zgłoszenia, subskrypcje.",
    "Wychodzący dostęp do internetu: aktualizacje systemu i DSpace, ORCID, Crossref.",
  ],
  sharedTitle: "Wspólny serwer?",
  sharedText: "DSpace może stać na serwerze z innymi aplikacjami, jeśli ma dla siebie wolne zasoby z tabeli powyżej. Może też działać za istniejącym serwerem proxy uczelni (np. nginx), który obsługuje certyfikat.",
  ctaTitle: "Nie wiecie, który wariant wybrać?",
  ctaText: "Napiszcie, ile macie pozycji, ile zajmują pliki i jaki jest ruch. Podpowiemy, jaki serwer zamówić.",
  book: "Umów rozmowę",
  close: "Zamknij",
}

const en: Content = {
  h1: "Server requirements for DSpace",
  lead: "The server can be physical or virtual, in your own server room or in the cloud. Below are two options: the minimum DSpace runs on, and the suggested setup it runs comfortably on.",
  install: "We do the installation and configuration. All you need is a clean Linux server and SSH access.",
  head: ["Item", "Minimum", "Suggested"],
  rows: [
    ["Processor", "2 vCPU", "4 vCPU"],
    ["Memory (RAM)", "8 GB", "16 GB"],
    ["System disk (SSD)", "50 GB", "100 GB"],
    ["File storage", "size of your files + 50%", "size of your files × 2"],
    ["Backups", "on another disk or server", "daily, off the server, 30 days back"],
    ["Suits", "testing, a small repository of up to ~10,000 items", "an institutional repository in production, up to ~100,000 items"],
  ],
  why: "Repositories get heavy traffic from bots, AI crawlers included. With 8 GB every traffic spike or full search reindex slows the site down. 16 GB leaves headroom.",
  bigger: "More than 100,000 items, several terabytes of files or heavy traffic: we split the database, search and user interface across separate servers. That is quoted individually.",
  memoryTitle: "Where the memory goes",
  memoryLead: "DSpace is several cooperating services, each with its own memory:",
  memory: [
    ["REST API (Java)", "2 GB"],
    ["Scheduled tasks (Java, only while running)", "1 GB"],
    ["Solr search", "1–2 GB"],
    ["PostgreSQL database", "1 GB"],
    ["Angular interface (server-side rendering)", "1–2 GB"],
    ["Operating system and file cache", "the rest"],
  ],
  softwareTitle: "Software",
  softwareLead: "All you provide is 64-bit Linux: Ubuntu 24.04 LTS or Debian 12 or 13. We install the rest; everything runs in Docker containers:",
  software: VERSIONS,
  networkTitle: "Network and access",
  network: [
    "A domain or subdomain (e.g. repository.university.edu) with a DNS record pointing to the server.",
    "Ports 80 and 443 open to the internet. The HTTPS certificate (Let's Encrypt) renews itself.",
    "SSH access for us (key, sudo rights), directly or through a VPN.",
    "An SMTP mail account for notifications: registration, submissions, subscriptions.",
    "Outbound internet access: system and DSpace updates, ORCID, Crossref.",
  ],
  sharedTitle: "A shared server?",
  sharedText: "DSpace can share a server with other applications, as long as it has the resources in the table above to itself. It can also run behind your existing proxy server (e.g. nginx) that handles the certificate.",
  ctaTitle: "Not sure which option to choose?",
  ctaText: "Tell us how many items you have, how much space the files take and how much traffic you get. We will suggest what server to order.",
  book: "Book a call",
  close: "Close",
}

const de: Content = {
  h1: "Serveranforderungen für DSpace",
  lead: "Der Server kann physisch oder virtuell sein, im eigenen Rechenzentrum oder in der Cloud. Unten zwei Varianten: das Minimum, auf dem DSpace läuft, und die empfohlene Ausstattung, auf der es komfortabel läuft.",
  install: "Installation und Konfiguration übernehmen wir. Sie brauchen nur einen frischen Linux-Server und SSH-Zugang.",
  head: ["Komponente", "Minimum", "Empfohlen"],
  rows: [
    ["Prozessor", "2 vCPU", "4 vCPU"],
    ["Arbeitsspeicher (RAM)", "8 GB", "16 GB"],
    ["Systemplatte (SSD)", "50 GB", "100 GB"],
    ["Speicher für Dateien", "Größe Ihrer Dateien + 50 %", "Größe Ihrer Dateien × 2"],
    ["Backups", "auf einer anderen Platte oder einem anderen Server", "täglich, außerhalb des Servers, 30 Tage zurück"],
    ["Geeignet für", "Tests, kleines Repositorium bis ca. 10.000 Einträge", "Hochschulrepositorium im Betrieb, bis ca. 100.000 Einträge"],
  ],
  why: "Repositorien werden massiv von Bots besucht, auch von KI-Crawlern. Mit 8 GB verlangsamt jede Lastspitze oder vollständige Neuindizierung der Suche die Seite. 16 GB lassen Reserve.",
  bigger: "Über 100.000 Einträge, mehrere Terabyte Dateien oder viel Verkehr: Wir verteilen Datenbank, Suche und Oberfläche auf getrennte Server. Das kalkulieren wir individuell.",
  memoryTitle: "Wofür der Speicher gebraucht wird",
  memoryLead: "DSpace besteht aus mehreren zusammenarbeitenden Diensten, jeder mit eigenem Speicher:",
  memory: [
    ["REST-API (Java)", "2 GB"],
    ["Geplante Aufgaben (Java, nur während der Ausführung)", "1 GB"],
    ["Suche Solr", "1–2 GB"],
    ["Datenbank PostgreSQL", "1 GB"],
    ["Angular-Oberfläche (serverseitiges Rendering)", "1–2 GB"],
    ["Betriebssystem und Datei-Cache", "der Rest"],
  ],
  softwareTitle: "Software",
  softwareLead: "Von Ihnen brauchen wir nur ein 64-Bit-Linux: Ubuntu 24.04 LTS oder Debian 12 bzw. 13. Den Rest installieren wir; alles läuft in Docker-Containern:",
  software: VERSIONS,
  networkTitle: "Netzwerk und Zugänge",
  network: [
    "Eine Domain oder Subdomain (z. B. repositorium.hochschule.de) mit einem DNS-Eintrag auf den Server.",
    "Ports 80 und 443 aus dem Internet erreichbar. Das HTTPS-Zertifikat (Let's Encrypt) erneuert sich selbst.",
    "SSH-Zugang für uns (Schlüssel, sudo-Rechte), direkt oder über VPN.",
    "Ein SMTP-Konto für Benachrichtigungen: Registrierung, Einreichungen, Abonnements.",
    "Ausgehender Internetzugang: System- und DSpace-Updates, ORCID, Crossref.",
  ],
  sharedTitle: "Gemeinsamer Server?",
  sharedText: "DSpace kann mit anderen Anwendungen auf einem Server laufen, solange ihm die Ressourcen aus der Tabelle oben frei zur Verfügung stehen. Es kann auch hinter Ihrem vorhandenen Proxy-Server (z. B. nginx) laufen, der das Zertifikat verwaltet.",
  ctaTitle: "Unsicher, welche Variante passt?",
  ctaText: "Schreiben Sie uns, wie viele Einträge Sie haben, wie viel Platz die Dateien belegen und wie viel Verkehr Sie haben. Wir sagen Ihnen, welchen Server Sie bestellen sollten.",
  book: "Gespräch vereinbaren",
  close: "Schließen",
}

const fr: Content = {
  h1: "Prérequis serveur pour DSpace",
  lead: "Le serveur peut être physique ou virtuel, dans votre salle serveur ou dans le cloud. Voici deux options : le minimum sur lequel DSpace fonctionne, et la configuration conseillée sur laquelle il fonctionne confortablement.",
  install: "Nous nous chargeons de l'installation et de la configuration. Il vous suffit d'un serveur Linux vierge et d'un accès SSH.",
  head: ["Élément", "Minimum", "Conseillé"],
  rows: [
    ["Processeur", "2 vCPU", "4 vCPU"],
    ["Mémoire (RAM)", "8 Go", "16 Go"],
    ["Disque système (SSD)", "50 Go", "100 Go"],
    ["Stockage des fichiers", "taille de vos fichiers + 50 %", "taille de vos fichiers × 2"],
    ["Sauvegardes", "sur un autre disque ou serveur", "quotidiennes, hors du serveur, 30 jours d'historique"],
    ["Pour qui", "tests, petit dépôt jusqu'à ~10 000 notices", "dépôt institutionnel en production, jusqu'à ~100 000 notices"],
  ],
  why: "Les dépôts sont massivement visités par des robots, y compris les robots d'IA. Avec 8 Go, chaque pic de trafic ou réindexation complète de la recherche ralentit le site. 16 Go laissent de la marge.",
  bigger: "Plus de 100 000 notices, plusieurs téraoctets de fichiers ou un fort trafic : nous répartissons la base de données, la recherche et l'interface sur des serveurs distincts. Devis sur mesure.",
  memoryTitle: "À quoi sert la mémoire",
  memoryLead: "DSpace se compose de plusieurs services qui travaillent ensemble, chacun avec sa propre mémoire :",
  memory: [
    ["API REST (Java)", "2 Go"],
    ["Tâches planifiées (Java, seulement pendant l'exécution)", "1 Go"],
    ["Moteur de recherche Solr", "1–2 Go"],
    ["Base de données PostgreSQL", "1 Go"],
    ["Interface Angular (rendu côté serveur)", "1–2 Go"],
    ["Système et cache des fichiers", "le reste"],
  ],
  softwareTitle: "Logiciels",
  softwareLead: "Il vous suffit d'un Linux 64 bits : Ubuntu 24.04 LTS ou Debian 12 ou 13. Nous installons le reste ; tout tourne dans des conteneurs Docker :",
  software: VERSIONS,
  networkTitle: "Réseau et accès",
  network: [
    "Un domaine ou sous-domaine (p. ex. depot.universite.fr) avec un enregistrement DNS pointant vers le serveur.",
    "Ports 80 et 443 ouverts depuis Internet. Le certificat HTTPS (Let's Encrypt) se renouvelle tout seul.",
    "Un accès SSH pour nous (clé, droits sudo), direct ou via VPN.",
    "Un compte de messagerie SMTP pour les notifications : inscription, dépôts, abonnements.",
    "Un accès Internet sortant : mises à jour du système et de DSpace, ORCID, Crossref.",
  ],
  sharedTitle: "Un serveur partagé ?",
  sharedText: "DSpace peut partager un serveur avec d'autres applications, à condition de disposer pour lui seul des ressources du tableau ci-dessus. Il peut aussi fonctionner derrière votre serveur proxy existant (p. ex. nginx) qui gère le certificat.",
  ctaTitle: "Vous hésitez entre les deux ?",
  ctaText: "Dites-nous combien de notices vous avez, la place occupée par les fichiers et le trafic. Nous vous conseillerons sur le serveur à commander.",
  book: "Prendre rendez-vous",
  close: "Fermer",
}

const cs: Content = {
  h1: "Požadavky na server pro DSpace",
  lead: "Server může být fyzický nebo virtuální, ve vaší serverovně nebo v cloudu. Níže jsou dvě varianty: minimum, na kterém DSpace běží, a doporučená konfigurace, na které běží pohodlně.",
  install: "Instalaci a konfiguraci provedeme my. Stačí čistý linuxový server a přístup přes SSH.",
  head: ["Položka", "Minimum", "Doporučeno"],
  rows: [
    ["Procesor", "2 vCPU", "4 vCPU"],
    ["Paměť RAM", "8 GB", "16 GB"],
    ["Systémový disk (SSD)", "50 GB", "100 GB"],
    ["Místo pro soubory", "velikost souborů + 50 %", "velikost souborů × 2"],
    ["Zálohy", "na jiném disku nebo serveru", "denně, mimo server, 30 dní zpět"],
    ["Pro koho", "testy, malý repozitář do cca 10 000 záznamů", "univerzitní repozitář v provozu, do cca 100 000 záznamů"],
  ],
  why: "Repozitáře masově navštěvují boti, včetně crawlerů AI. S 8 GB každá špička provozu nebo úplná reindexace vyhledávání web zpomalí. 16 GB dává rezervu.",
  bigger: "Více než 100 000 záznamů, několik terabajtů souborů nebo velký provoz: databázi, vyhledávání a rozhraní rozdělíme na samostatné servery. To oceníme individuálně.",
  memoryTitle: "Na co se paměť spotřebuje",
  memoryLead: "DSpace tvoří několik spolupracujících služeb, každá s vlastní pamětí:",
  memory: [
    ["REST API (Java)", "2 GB"],
    ["Plánované úlohy (Java, jen během běhu)", "1 GB"],
    ["Vyhledávání Solr", "1–2 GB"],
    ["Databáze PostgreSQL", "1 GB"],
    ["Rozhraní Angular (vykreslování na serveru)", "1–2 GB"],
    ["Systém a mezipaměť souborů", "zbytek"],
  ],
  softwareTitle: "Software",
  softwareLead: "Od vás potřebujeme jen 64bitový Linux: Ubuntu 24.04 LTS nebo Debian 12 či 13. Zbytek nainstalujeme sami, vše běží v kontejnerech Docker:",
  software: VERSIONS,
  networkTitle: "Síť a přístupy",
  network: [
    "Doména nebo subdoména (např. repozitar.univerzita.cz) se záznamem DNS směřujícím na server.",
    "Porty 80 a 443 otevřené z internetu. Certifikát HTTPS (Let's Encrypt) se obnovuje sám.",
    "Přístup SSH pro nás (klíč, práva sudo), přímo nebo přes VPN.",
    "Poštovní účet SMTP pro odesílání oznámení: registrace, vkládání záznamů, odběry.",
    "Odchozí přístup k internetu: aktualizace systému a DSpace, ORCID, Crossref.",
  ],
  sharedTitle: "Sdílený server?",
  sharedText: "DSpace může běžet na serveru s dalšími aplikacemi, pokud má pro sebe volné prostředky z tabulky výše. Může běžet i za vaším stávajícím proxy serverem (např. nginx), který spravuje certifikát.",
  ctaTitle: "Nevíte, kterou variantu zvolit?",
  ctaText: "Napište nám, kolik máte záznamů, kolik místa zabírají soubory a jaký je provoz. Poradíme, jaký server objednat.",
  book: "Domluvit schůzku",
  close: "Zavřít",
}

const sk: Content = {
  h1: "Požiadavky na server pre DSpace",
  lead: "Server môže byť fyzický alebo virtuálny, vo vašej serverovni alebo v cloude. Nižšie sú dve varianty: minimum, na ktorom DSpace beží, a odporúčaná konfigurácia, na ktorej beží pohodlne.",
  install: "Inštaláciu a konfiguráciu urobíme my. Stačí čistý linuxový server a prístup cez SSH.",
  head: ["Položka", "Minimum", "Odporúčané"],
  rows: [
    ["Procesor", "2 vCPU", "4 vCPU"],
    ["Pamäť RAM", "8 GB", "16 GB"],
    ["Systémový disk (SSD)", "50 GB", "100 GB"],
    ["Miesto na súbory", "veľkosť súborov + 50 %", "veľkosť súborov × 2"],
    ["Zálohy", "na inom disku alebo serveri", "denne, mimo servera, 30 dní dozadu"],
    ["Pre koho", "testy, malý repozitár do cca 10 000 záznamov", "univerzitný repozitár v prevádzke, do cca 100 000 záznamov"],
  ],
  why: "Repozitáre masovo navštevujú boty, vrátane crawlerov AI. S 8 GB každá špička prevádzky alebo úplná reindexácia vyhľadávania web spomalí. 16 GB dáva rezervu.",
  bigger: "Viac ako 100 000 záznamov, niekoľko terabajtov súborov alebo veľká prevádzka: databázu, vyhľadávanie a rozhranie rozdelíme na samostatné servery. To naceníme individuálne.",
  memoryTitle: "Na čo sa pamäť spotrebuje",
  memoryLead: "DSpace tvorí niekoľko spolupracujúcich služieb, každá s vlastnou pamäťou:",
  memory: [
    ["REST API (Java)", "2 GB"],
    ["Plánované úlohy (Java, len počas behu)", "1 GB"],
    ["Vyhľadávanie Solr", "1–2 GB"],
    ["Databáza PostgreSQL", "1 GB"],
    ["Rozhranie Angular (vykresľovanie na serveri)", "1–2 GB"],
    ["Systém a vyrovnávacia pamäť súborov", "zvyšok"],
  ],
  softwareTitle: "Softvér",
  softwareLead: "Od vás potrebujeme len 64-bitový Linux: Ubuntu 24.04 LTS alebo Debian 12 či 13. Zvyšok nainštalujeme sami, všetko beží v kontajneroch Docker:",
  software: VERSIONS,
  networkTitle: "Sieť a prístupy",
  network: [
    "Doména alebo subdoména (napr. repozitar.univerzita.sk) so záznamom DNS smerujúcim na server.",
    "Porty 80 a 443 otvorené z internetu. Certifikát HTTPS (Let's Encrypt) sa obnovuje sám.",
    "Prístup SSH pre nás (kľúč, práva sudo), priamo alebo cez VPN.",
    "Poštový účet SMTP na odosielanie oznámení: registrácia, vkladanie záznamov, odbery.",
    "Odchádzajúci prístup na internet: aktualizácie systému a DSpace, ORCID, Crossref.",
  ],
  sharedTitle: "Zdieľaný server?",
  sharedText: "DSpace môže bežať na serveri s inými aplikáciami, ak má pre seba voľné prostriedky z tabuľky vyššie. Môže bežať aj za vaším existujúcim proxy serverom (napr. nginx), ktorý spravuje certifikát.",
  ctaTitle: "Neviete, ktorú variantu zvoliť?",
  ctaText: "Napíšte nám, koľko máte záznamov, koľko miesta zaberajú súbory a aká je prevádzka. Poradíme, aký server objednať.",
  book: "Dohodnúť stretnutie",
  close: "Zavrieť",
}

const uk: Content = {
  h1: "Вимоги до сервера для DSpace",
  lead: "Сервер може бути фізичним або віртуальним, у вашій серверній або в хмарі. Нижче два варіанти: мінімум, на якому DSpace працює, і рекомендована конфігурація, на якій він працює комфортно.",
  install: "Встановлення й налаштування робимо ми. Потрібен лише чистий сервер з Linux і доступ SSH.",
  head: ["Параметр", "Мінімум", "Рекомендовано"],
  rows: [
    ["Процесор", "2 vCPU", "4 vCPU"],
    ["Оперативна пам'ять", "8 ГБ", "16 ГБ"],
    ["Системний диск (SSD)", "50 ГБ", "100 ГБ"],
    ["Місце для файлів", "обсяг файлів + 50%", "обсяг файлів × 2"],
    ["Резервні копії", "на іншому диску або сервері", "щодня, поза сервером, 30 днів назад"],
    ["Для кого", "тестування, невеликий репозитарій до ~10 000 записів", "університетський репозитарій у роботі, до ~100 000 записів"],
  ],
  why: "Репозитарії масово відвідують боти, зокрема краулери ШІ. На 8 ГБ кожен сплеск трафіку або повна переіндексація пошуку сповільнює сайт. 16 ГБ дають запас.",
  bigger: "Понад 100 000 записів, кілька терабайтів файлів або великий трафік: розносимо базу даних, пошук та інтерфейс на окремі сервери. Це оцінюємо індивідуально.",
  memoryTitle: "На що йде пам'ять",
  memoryLead: "DSpace складається з кількох служб, що працюють разом, і кожна має власну пам'ять:",
  memory: [
    ["REST API (Java)", "2 ГБ"],
    ["Планові завдання (Java, лише під час виконання)", "1 ГБ"],
    ["Пошук Solr", "1–2 ГБ"],
    ["База даних PostgreSQL", "1 ГБ"],
    ["Інтерфейс Angular (рендеринг на сервері)", "1–2 ГБ"],
    ["Система й кеш файлів", "решта"],
  ],
  softwareTitle: "Програмне забезпечення",
  softwareLead: "Від вас потрібен лише 64-бітний Linux: Ubuntu 24.04 LTS або Debian 12 чи 13. Решту встановлюємо ми, усе працює в контейнерах Docker:",
  software: VERSIONS,
  networkTitle: "Мережа й доступи",
  network: [
    "Домен або піддомен (напр. repository.university.ua) із записом DNS, що вказує на сервер.",
    "Порти 80 і 443 відкриті з інтернету. Сертифікат HTTPS (Let's Encrypt) оновлюється сам.",
    "Доступ SSH для нас (ключ, права sudo), напряму або через VPN.",
    "Поштовий обліковий запис SMTP для сповіщень: реєстрація, подання, підписки.",
    "Вихідний доступ до інтернету: оновлення системи й DSpace, ORCID, Crossref.",
  ],
  sharedTitle: "Спільний сервер?",
  sharedText: "DSpace може працювати на сервері разом з іншими застосунками, якщо має для себе вільні ресурси з таблиці вище. Він також може працювати за вашим наявним проксі-сервером (напр. nginx), який обслуговує сертифікат.",
  ctaTitle: "Не знаєте, який варіант обрати?",
  ctaText: "Напишіть, скільки у вас записів, скільки місця займають файли і який трафік. Підкажемо, який сервер замовити.",
  book: "Домовитися про зустріч",
  close: "Закрити",
}

const lv: Content = {
  h1: "Servera prasības DSpace",
  lead: "Serveris var būt fizisks vai virtuāls, jūsu serveru telpā vai mākonī. Zemāk ir divi varianti: minimums, uz kura DSpace darbojas, un ieteicamā konfigurācija, uz kuras tas darbojas ērti.",
  install: "Instalēšanu un konfigurēšanu veicam mēs. Pietiek ar tīru Linux serveri un SSH piekļuvi.",
  head: ["Parametrs", "Minimums", "Ieteicams"],
  rows: [
    ["Procesors", "2 vCPU", "4 vCPU"],
    ["Operatīvā atmiņa (RAM)", "8 GB", "16 GB"],
    ["Sistēmas disks (SSD)", "50 GB", "100 GB"],
    ["Vieta failiem", "failu apjoms + 50%", "failu apjoms × 2"],
    ["Rezerves kopijas", "citā diskā vai serverī", "katru dienu, ārpus servera, 30 dienas atpakaļ"],
    ["Kam piemērots", "testi, neliels repozitorijs līdz ~10 000 ierakstu", "augstskolas repozitorijs ražošanā, līdz ~100 000 ierakstu"],
  ],
  why: "Repozitorijus masveidā apmeklē boti, arī MI rāpuļprogrammas. Ar 8 GB katrs trafika kāpums vai pilna meklēšanas pārindeksācija palēnina vietni. 16 GB dod rezervi.",
  bigger: "Vairāk nekā 100 000 ierakstu, vairāki terabaiti failu vai liels trafiks: datubāzi, meklēšanu un saskarni sadalām pa atsevišķiem serveriem. To novērtējam individuāli.",
  memoryTitle: "Kam tiek izmantota atmiņa",
  memoryLead: "DSpace sastāv no vairākiem sadarbīgiem servisiem, katram sava atmiņa:",
  memory: [
    ["REST API (Java)", "2 GB"],
    ["Plānotie uzdevumi (Java, tikai darbības laikā)", "1 GB"],
    ["Meklēšana Solr", "1–2 GB"],
    ["Datubāze PostgreSQL", "1 GB"],
    ["Angular saskarne (renderēšana serverī)", "1–2 GB"],
    ["Sistēma un failu kešatmiņa", "pārējais"],
  ],
  softwareTitle: "Programmatūra",
  softwareLead: "No jums vajag tikai 64 bitu Linux: Ubuntu 24.04 LTS vai Debian 12 vai 13. Pārējo instalējam paši, viss darbojas Docker konteineros:",
  software: VERSIONS,
  networkTitle: "Tīkls un piekļuves",
  network: [
    "Domēns vai apakšdomēns (piem. repozitorijs.universitate.lv) ar DNS ierakstu, kas norāda uz serveri.",
    "Porti 80 un 443 atvērti no interneta. HTTPS sertifikāts (Let's Encrypt) atjaunojas pats.",
    "SSH piekļuve mums (atslēga, sudo tiesības), tieši vai caur VPN.",
    "SMTP pasta konts paziņojumu sūtīšanai: reģistrācija, iesniegumi, abonementi.",
    "Izejošā piekļuve internetam: sistēmas un DSpace atjauninājumi, ORCID, Crossref.",
  ],
  sharedTitle: "Kopīgs serveris?",
  sharedText: "DSpace var darboties serverī kopā ar citām lietotnēm, ja tam pieejami brīvi resursi no tabulas augstāk. Tas var darboties arī aiz jūsu esošā starpniekservera (piem. nginx), kas apkalpo sertifikātu.",
  ctaTitle: "Nezināt, kuru variantu izvēlēties?",
  ctaText: "Uzrakstiet, cik jums ir ierakstu, cik vietas aizņem faili un kāds ir trafiks. Ieteiksim, kādu serveri pasūtīt.",
  book: "Pieteikt sarunu",
  close: "Aizvērt",
}

const es: Content = {
  h1: "Requisitos del servidor para DSpace",
  lead: "El servidor puede ser físico o virtual, en su propia sala de servidores o en la nube. A continuación, dos opciones: el mínimo con el que DSpace funciona y la configuración recomendada con la que funciona con holgura.",
  install: "La instalación y la configuración las hacemos nosotros. Basta con un servidor Linux limpio y acceso SSH.",
  head: ["Elemento", "Mínimo", "Recomendado"],
  rows: [
    ["Procesador", "2 vCPU", "4 vCPU"],
    ["Memoria (RAM)", "8 GB", "16 GB"],
    ["Disco del sistema (SSD)", "50 GB", "100 GB"],
    ["Espacio para archivos", "tamaño de sus archivos + 50 %", "tamaño de sus archivos × 2"],
    ["Copias de seguridad", "en otro disco o servidor", "diarias, fuera del servidor, 30 días atrás"],
    ["Para quién", "pruebas, repositorio pequeño de hasta ~10 000 ítems", "repositorio institucional en producción, hasta ~100 000 ítems"],
  ],
  why: "Los repositorios reciben visitas masivas de bots, también de rastreadores de IA. Con 8 GB, cada pico de tráfico o reindexación completa de la búsqueda ralentiza el sitio. 16 GB dejan margen.",
  bigger: "Más de 100 000 ítems, varios terabytes de archivos o mucho tráfico: repartimos la base de datos, la búsqueda y la interfaz en servidores separados. Se presupuesta de forma individual.",
  memoryTitle: "En qué se usa la memoria",
  memoryLead: "DSpace se compone de varios servicios que trabajan juntos, cada uno con su propia memoria:",
  memory: [
    ["API REST (Java)", "2 GB"],
    ["Tareas programadas (Java, solo mientras se ejecutan)", "1 GB"],
    ["Buscador Solr", "1–2 GB"],
    ["Base de datos PostgreSQL", "1 GB"],
    ["Interfaz Angular (renderizado en el servidor)", "1–2 GB"],
    ["Sistema y caché de archivos", "el resto"],
  ],
  softwareTitle: "Software",
  softwareLead: "Solo necesitamos de ustedes un Linux de 64 bits: Ubuntu 24.04 LTS o Debian 12 o 13. El resto lo instalamos nosotros; todo funciona en contenedores Docker:",
  software: VERSIONS,
  networkTitle: "Red y accesos",
  network: [
    "Un dominio o subdominio (p. ej. repositorio.universidad.es) con un registro DNS que apunte al servidor.",
    "Puertos 80 y 443 abiertos desde Internet. El certificado HTTPS (Let's Encrypt) se renueva solo.",
    "Acceso SSH para nosotros (clave, permisos sudo), directo o a través de VPN.",
    "Una cuenta de correo SMTP para las notificaciones: registro, envíos, suscripciones.",
    "Acceso saliente a Internet: actualizaciones del sistema y de DSpace, ORCID, Crossref.",
  ],
  sharedTitle: "¿Un servidor compartido?",
  sharedText: "DSpace puede compartir servidor con otras aplicaciones, siempre que disponga para sí de los recursos de la tabla anterior. También puede funcionar detrás de su servidor proxy existente (p. ej. nginx), que gestiona el certificado.",
  ctaTitle: "¿No saben qué opción elegir?",
  ctaText: "Cuéntennos cuántos ítems tienen, cuánto ocupan los archivos y cuánto tráfico reciben. Les recomendaremos qué servidor contratar.",
  book: "Reservar una llamada",
  close: "Cerrar",
}

const pt: Content = {
  h1: "Requisitos do servidor para o DSpace",
  lead: "O servidor pode ser físico ou virtual, na vossa sala de servidores ou na nuvem. Abaixo estão duas opções: o mínimo com que o DSpace funciona e a configuração recomendada com que funciona com folga.",
  install: "A instalação e a configuração ficam a nosso cargo. Basta um servidor Linux limpo e acesso SSH.",
  head: ["Item", "Mínimo", "Recomendado"],
  rows: [
    ["Processador", "2 vCPU", "4 vCPU"],
    ["Memória (RAM)", "8 GB", "16 GB"],
    ["Disco do sistema (SSD)", "50 GB", "100 GB"],
    ["Espaço para ficheiros", "tamanho dos ficheiros + 50%", "tamanho dos ficheiros × 2"],
    ["Cópias de segurança", "noutro disco ou servidor", "diárias, fora do servidor, 30 dias para trás"],
    ["Para quem", "testes, repositório pequeno até ~10 000 itens", "repositório institucional em produção, até ~100 000 itens"],
  ],
  why: "Os repositórios recebem visitas massivas de bots, incluindo crawlers de IA. Com 8 GB, cada pico de tráfego ou reindexação completa da pesquisa torna o site mais lento. 16 GB deixam margem.",
  bigger: "Mais de 100 000 itens, vários terabytes de ficheiros ou muito tráfego: separamos a base de dados, a pesquisa e a interface em servidores distintos. Orçamentado individualmente.",
  memoryTitle: "Para que serve a memória",
  memoryLead: "O DSpace é composto por vários serviços que trabalham em conjunto, cada um com a sua própria memória:",
  memory: [
    ["API REST (Java)", "2 GB"],
    ["Tarefas agendadas (Java, só durante a execução)", "1 GB"],
    ["Pesquisa Solr", "1–2 GB"],
    ["Base de dados PostgreSQL", "1 GB"],
    ["Interface Angular (renderização no servidor)", "1–2 GB"],
    ["Sistema e cache de ficheiros", "o resto"],
  ],
  softwareTitle: "Software",
  softwareLead: "Da vossa parte basta um Linux de 64 bits: Ubuntu 24.04 LTS ou Debian 12 ou 13. O resto instalamos nós; tudo corre em contentores Docker:",
  software: VERSIONS,
  networkTitle: "Rede e acessos",
  network: [
    "Um domínio ou subdomínio (p. ex. repositorio.universidade.pt) com um registo DNS a apontar para o servidor.",
    "Portas 80 e 443 abertas a partir da Internet. O certificado HTTPS (Let's Encrypt) renova-se sozinho.",
    "Acesso SSH para nós (chave, permissões sudo), direto ou através de VPN.",
    "Uma conta de correio SMTP para as notificações: registo, submissões, subscrições.",
    "Acesso de saída à Internet: atualizações do sistema e do DSpace, ORCID, Crossref.",
  ],
  sharedTitle: "Um servidor partilhado?",
  sharedText: "O DSpace pode partilhar o servidor com outras aplicações, desde que tenha para si os recursos da tabela acima. Também pode funcionar atrás do vosso servidor proxy existente (p. ex. nginx), que trata do certificado.",
  ctaTitle: "Não sabem que opção escolher?",
  ctaText: "Digam-nos quantos itens têm, quanto espaço ocupam os ficheiros e quanto tráfego recebem. Recomendamos o servidor a encomendar.",
  book: "Marcar uma conversa",
  close: "Fechar",
}

export const CONTENT: Record<string, Content> = { pl, en, de, fr, cs, sk, uk, lv, es, pt }
