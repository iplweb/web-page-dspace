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

export const CONTENT: Record<string, Content> = { pl, en, de, fr, uk }
