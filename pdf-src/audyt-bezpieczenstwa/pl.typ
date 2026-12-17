#import "szablon.typ": *

#show: raport.with(
  lang: "pl",
  title: [Audyt bezpieczeństwa\ dspace-iplweb i dspace-plain-frontend],
  subtitle: [Przegląd kodu źródłowego · grudzień 2026],
  footer: [IPLweb · Audyt bezpieczeństwa dspace-iplweb · 17 grudnia 2026],
)

#metryczka(
  ([Data], [17 grudnia 2026]),
  ([Przedmiot], [dspace-iplweb 0.5.3 (commit `25c1995`), stos Dockera wokół DSpace 10.2, \
    dspace-plain-frontend 0.1.30 (commit `4d598b5`), lekki interfejs WWW renderowany na serwerze]),
  ([Metoda], [przegląd kodu źródłowego, cztery niezależne sesje, każda dla innej części kodu]),
  ([Audyt], [*OpenAI Codex Daybreak*: model Daybreak Blue (`gpt-daybreak-blue-latest`, wersja z 17.12.2026), program dostępu `daybreak_blue` dla zastosowań obronnych, Codex CLI 0.175.0, wysoki poziom rozumowania, tryb tylko do odczytu]),
  ([Weryfikacja], [*Claude Opus 5.5* (Anthropic), w Claude Code; każde ustalenie sprawdzone ponownie w kodzie]),
  ([Wykonał], [IPLweb]),
)

#v(0.4cm)
#wynik[
  *Nie znaleziono podatności krytycznych ani wysokich w domyślnej konfiguracji.*
  Osoba z zewnątrz ani zwykły zalogowany użytkownik nie może zalogować się
  bez hasła, obejść uprawnień, pobrać zastrzeżonego pliku, przejąć cudzej
  sesji ani uruchomić kodu na serwerze. Usługi wewnętrzne (baza danych,
  wyszukiwarka, backend) nie są dostępne z internetu.
]

= Zakres i model zagrożeń

Przeglądowi poddano cały kod obu projektów, w czterech obszarach, każdy
w osobnej sesji: rdzeń serwera dspace-plain-frontend (sesje, cache,
komunikacja z REST API), jego wtyczki i skrypty przeglądarkowe,
infrastrukturę dspace-iplweb (Docker Compose, serwer proxy Caddy,
konfigurator, zadania okresowe, serwer MCP, Solr, PostgreSQL) oraz nasze
poprawki do backendu DSpace i rozszerzenia interfejsu Angular.

Za lukę uznawaliśmy wyłącznie realne naruszenie bezpieczeństwa przez
*anonimowego odwiedzającego* albo *zwykłego zalogowanego użytkownika*
(np. osobę zgłaszającą publikację): dostęp bez hasła, obejście logowania
lub uprawnień, odczyt danych, do których nie ma prawa (pliki pod embargiem,
cudze zgłoszenia, strony administracyjne, hasła i tokeny), zmianę lub
zniszczenie danych, wykonanie kodu, przekierowanie żądań serwera do sieci
wewnętrznej (SSRF), przejęcie cudzej sesji (XSS) i wyciek strony jednego
użytkownika do innych przez cache.

= Co sprawdzono

#kontrole(
  ([Obszar], [Co sprawdzono], [Wynik]),
  ([Logowanie i sesje], [Token DSpace nigdy nie trafia do przeglądarki; ciasteczko sesji ma 256 bitów losowości, `HttpOnly` i `SameSite=Lax`. Każde logowanie tworzy nową sesję. Formularze sprawdzają pochodzenie i losowy token; zapisy do REST API idą z parą tokenów XSRF DSpace.], [bez zastrzeżeń]),
  ([Cache], [Strony zalogowanych użytkowników mają `private, no-store` i nie trafiają do wspólnego cache; zapytania z tokenem zawsze go omijają.], [bez zastrzeżeń]),
  ([XSS], [Tekst i atrybuty są escapowane domyślnie. HTML i Markdown (metadane, cytowania, aktualności, teksty strony) przechodzą przez sanitizer oparty na liście dozwolonych elementów. Interfejs ma Content-Security-Policy bez `unsafe-inline` dla skryptów oraz `nosniff`.], [bez zastrzeżeń]),
  ([Zastrzeżone pliki], [Pliki pod embargiem lub ograniczone pobiera się z uprawnieniami odwiedzającego, a DSpace sprawdza prawo odczytu. HTML, XML i JavaScript są zawsze wysyłane jako załącznik, także przy nietypowej wielkości liter w typie MIME.], [bez zastrzeżeń]),
  ([Uprawnienia], [Interfejs nie używa tokenu usługowego ani administracyjnego. Edycja wymaga uprawnień do obiektu, a podstawienie cudzego identyfikatora w formularzu nic nie daje, bo REST API DSpace sprawdza uprawnienia przy każdej operacji (polityki dostępu, relacje, zgłoszenia, obieg redakcyjny, skrypty).], [bez zastrzeżeń]),
  ([Przekierowania], [Po zalogowaniu dozwolone są tylko ścieżki lokalne. Logowanie zewnętrzne (SSO) jest związane z jednorazowym kodem i nie przekazuje tokenu w adresie.], [bez zastrzeżeń]),
  ([Przesyłanie plików], [Parser przesyłanych plików ogranicza liczbę części i rozmiary, nazwy są kodowane, więc nie da się wstrzyknąć nagłówków. Zasoby statyczne są wybierane z zamkniętej listy, bez dostępu do dowolnych ścieżek na dysku.], [bez zastrzeżeń]),
  ([SSRF], [Żadne wejście dostępne dla odwiedzającego nie decyduje, dokąd serwer wysyła żądania. Serwer MCP i projektant wyglądu odrzucają adresy niepubliczne i sprawdzają każde przekierowanie.], [bez zastrzeżeń]),
  ([Usługi i porty], [Z internetu dostępny jest tylko serwer proxy (HTTPS) i opcjonalnie serwer Handle. PostgreSQL, Solr, backend i MCP nie mają portów na hoście. Konfigurator działa tylko na żądanie, bez sieci, na `localhost` i z losowym tokenem. Actuator udostępnia jedynie `health` i `info`, szczegóły tylko administratorowi.], [bez zastrzeżeń]),
  ([Subskrypcje, udostępnianie], [Subskrypcje są przypisane do konta i sprawdzają prawo odczytu. Udostępnianie nie wysyła poczty z serwera, więc nie da się go użyć do rozsyłania wiadomości.], [bez zastrzeżeń]),
)

= Ustalenia i poprawki

Przegląd wykazał trzy słabości o średniej wadze. Wszystkie trzy są poprawione w kodzie obu projektów (17 grudnia 2026) i trafią do najbliższego wydania dspace-iplweb:

== Panel zadań okresowych przy niestandardowej konfiguracji
Gdy instalację skonfigurowano ręcznie bez hasła panelu zadań okresowych
(Cronicle), a jego port wystawiono poza `localhost`, panel byłby dostępny
z domyślnym hasłem. Standardowa instalacja (`make init`) generuje hasło
i wiąże port z `localhost`, więc nie była narażona. *Poprawka:* panel
nie uruchomi się bez hasła, jeśli jego port jest dostępny poza
`localhost`, a hasło ze zmiennej środowiskowej jest stosowane przy każdym
starcie.

== Ukryte aktualności
Aktualności oznaczone jako ukryte nie były pokazywane na stronach, ale
dało się je odczytać przez REST API. *Poprawka:* ukryte aktualności są
przechowywane w polu, które DSpace pokazuje wyłącznie administratorom.

== Tekst zastrzeżonych plików w wyszukiwarce
Jak w standardowym DSpace, tekst wyodrębniany z plików na potrzeby
wyszukiwania pochodził ze wszystkich plików publicznego rekordu, także
ograniczonych lub objętych embargiem. Pliku nie dało się pobrać, ale
dało się sprawdzić, czy zawiera dane słowa. *Poprawka:* domyślnie
wyszukiwarka indeksuje tylko tekst plików, które może pobrać anonimowy
odwiedzający; gdy redaktor ukryje plik, jego tekst jest usuwany
z indeksu w ciągu kilku minut. Dotychczasowe zachowanie DSpace można
włączyć świadomie w konfiguracji.

== Wcześniejszy przegląd (9 grudnia 2026)
Wcześniejszy przegląd, z testami na uruchomionej instalacji, wykazał
kilka miejsc wymagających utwardzenia. Wszystkie są poprawione, co
sprawdzono ponownie w tym audycie: porównywanie typu MIME pliku bez
względu na wielkość liter, edytor HTML przetwarzający treść poza
dokumentem strony oraz nagłówki bezpieczeństwa (Content-Security-Policy)
na całym interfejsie.

= Ograniczenia

Audyt jest przeglądem kodu źródłowego wspomaganym narzędziami AI
(OpenAI Codex Daybreak, model Daybreak Blue; ustalenia weryfikował
Claude Opus 5.5, Anthropic). Nie jest testem penetracyjnym ani
certyfikacją. Dotyczy wymienionych wersji. Samego DSpace 10.2 nie
audytowano w całości: sprawdzano miejsca, w których oba projekty na nim
polegają. Bezpieczeństwo konkretnej instalacji zależy też od
konfiguracji serwera, haseł i regularnych aktualizacji.

Uwagi dotyczące bezpieczeństwa prosimy zgłaszać na
#link("mailto:dspace@iplweb.pl")[dspace\@iplweb.pl].
