#import "szablon.typ": *

#show: raport.with(
  lang: "en",
  title: [Security audit\ dspace-iplweb and dspace-plain-frontend],
  subtitle: [Source code review · December 2026],
  footer: [IPLweb · Security audit of dspace-iplweb · 17 December 2026],
)

#metryczka(
  ([Date], [17 December 2026]),
  ([Subject], [dspace-iplweb 0.5.3 (commit `25c1995`), the Docker stack around DSpace 10.2, \
    dspace-plain-frontend 0.1.30 (commit `4d598b5`), a lightweight server-rendered web interface]),
  ([Method], [source code review in four independent sessions, each on a different part of the code]),
  ([Audit], [*OpenAI Codex Daybreak*: the Daybreak Blue model (`gpt-daybreak-blue-latest`, as served on 17 Dec 2026), the `daybreak_blue` access programme for defensive use, Codex CLI 0.175.0, high reasoning effort, read-only mode]),
  ([Verification], [*Claude Opus 5.5* (Anthropic), in Claude Code; every finding checked again in the code]),
  ([Performed by], [IPLweb]),
)

#v(0.4cm)
#wynik[
  *No critical or high-severity vulnerabilities were found in the default configuration.*
  Neither an outsider nor an ordinary logged-in user can log in without a
  password, bypass permissions, download a restricted file, take over
  someone else's session or run code on the server. Internal services
  (database, search engine, backend) are not reachable from the internet.
]

= Scope and threat model

The whole code of both projects was reviewed in four areas, each in a
separate session: the dspace-plain-frontend server core (sessions,
caching, communication with the REST API), its plugins and browser
scripts, the dspace-iplweb infrastructure (Docker Compose, the Caddy
proxy, the configurator, scheduled tasks, the MCP server, Solr,
PostgreSQL), and our patches to the DSpace backend and extensions of the
Angular interface.

Only a real compromise by an *anonymous visitor* or an *ordinary
logged-in user* (such as a submitter) counted as a vulnerability: access
without a password, bypassing authentication or permissions, reading data
they are not entitled to (embargoed files, other users' submissions,
administrative pages, passwords and tokens), changing or destroying data,
running code, making the server send requests into the internal network
(SSRF), taking over another user's session (XSS) and one user's page
leaking to others through a cache.

= What was checked

#kontrole(
  ([Area], [What was checked], [Result]),
  ([Login and sessions], [The DSpace token never reaches the browser; the session cookie has 256 bits of randomness, `HttpOnly` and `SameSite=Lax`. Every login creates a new session. Forms check their origin and a random token; writes to the REST API carry DSpace's XSRF token pair.], [no issues]),
  ([Caching], [Pages of logged-in users are sent `private, no-store` and never stored in the shared cache; requests with a token always bypass it.], [no issues]),
  ([XSS], [Text and attributes are escaped by default. HTML and Markdown (metadata, citations, news, site texts) pass through an allow-list sanitizer. The interface sends a Content-Security-Policy without `unsafe-inline` for scripts, and `nosniff`.], [no issues]),
  ([Restricted files], [Embargoed and restricted files are fetched with the visitor's own rights, and DSpace checks read permission. HTML, XML and JavaScript are always sent as attachments, also when the MIME type uses unusual letter case.], [no issues]),
  ([Permissions], [The interface uses no service or administrator token. Editing requires rights to the object, and substituting someone else's identifier in a form gains nothing, because the DSpace REST API checks permissions on every operation (access policies, relationships, submissions, workflow, scripts).], [no issues]),
  ([Redirects], [Only local paths are accepted after login. External login (SSO) is bound to a one-time code and never puts the token in a URL.], [no issues]),
  ([File uploads], [The upload parser limits the number of parts and their sizes, and encodes names, so headers cannot be injected. Static assets are served from a closed list, with no access to arbitrary paths on disk.], [no issues]),
  ([SSRF], [No input available to a visitor decides where the server sends requests. The MCP server and the appearance designer reject non-public addresses and check every redirect.], [no issues]),
  ([Services and ports], [Only the proxy (HTTPS) and, optionally, the Handle server are reachable from the internet. PostgreSQL, Solr, the backend and MCP publish no host ports. The configurator runs only on demand, without a network, on `localhost` and with a random token. The Actuator exposes only `health` and `info`, details for administrators only.], [no issues]),
  ([Subscriptions, sharing], [Subscriptions belong to the account and check read permission. Sharing sends no mail from the server, so it cannot be used to send messages to others.], [no issues]),
)

= Findings and fixes

The review found three medium-severity weaknesses. All three are fixed in the code of both projects (17 December 2026) and go into the next dspace-iplweb release:

== Scheduled-tasks panel with a non-standard configuration
When an installation was set up by hand without a password for the
scheduled-tasks panel (Cronicle) and its port was exposed beyond
`localhost`, the panel would have been reachable with its default
password. A standard installation (`make init`) generates a password and
binds the port to `localhost`, so it was not exposed. *Fix:* the panel
does not start without a password when its port is reachable beyond
`localhost`, and the password from the environment is applied at every
start.

== Hidden news items
News items marked as hidden were left off the pages, but could be read
through the REST API. *Fix:* hidden items are stored in a field that
DSpace shows to administrators only.

== Text of restricted files in search
As in standard DSpace, the text extracted from files for search came
from every file of a public record, restricted and embargoed ones
included. Such a file could not be downloaded, but one could check
whether it contained given words. *Fix:* by default search indexes only
the text of files an anonymous visitor may download; when an editor
hides a file, its text is removed from the index within minutes.
Standard DSpace behaviour can be turned on deliberately in the
configuration.

== Earlier review (9 December 2026)
An earlier review, with tests on a running installation, found a few
places that needed hardening. All of them are fixed, which this audit
checked again: matching a file's MIME type regardless of letter case, an
HTML editor that processes content outside the page's document, and
security headers (Content-Security-Policy) across the whole interface.

= Limitations

This audit is a source code review assisted by AI tools (OpenAI Codex Daybreak, the
Daybreak Blue model; findings verified by Claude Opus 5.5, Anthropic). It is not a penetration test or a certification. It applies
to the versions listed. DSpace 10.2 itself was not audited as a whole:
the review covered the places where both projects rely on it. The
security of a given installation also depends on the server's
configuration, its passwords and regular updates.

Please report security concerns to
#link("mailto:dspace@iplweb.pl")[dspace\@iplweb.pl].
