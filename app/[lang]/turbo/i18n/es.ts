import type { Content } from "../content"

export const meta = {
  title: "DSpace Turbo Frontend: una interfaz rápida para DSpace 10",
  description:
    "DSpace Turbo Frontend: la parte pública de DSpace 10 generada en el servidor (Django, HTMX): solo lectura, caché, compatibilidad y mediciones frente a Angular.",
}

export const content: Content = {
  label: "Descripción técnica",
  h1: "DSpace Turbo Frontend",
  lead: "Una interfaz rápida para la parte pública de DSpace 10, generada íntegramente en el servidor. Lee directamente la base de datos PostgreSQL y el Solr de DSpace y muestra lo que puede ver un lector anónimo: páginas de ítems y entidades, búsqueda, navegación, descarga de archivos, handles y direcciones antiguas. Todo lo demás sigue en la interfaz Angular estándar, a la que Turbo llama panel.",
  status:
    "Versión experimental. Desarrollada y probada con DSpace 10.1 y los datos de demostración oficiales; todavía no funciona en producción en ningún sitio.",
  github: "Código en GitHub",
  book: "Programar una reunión",
  close: "Cerrar",
  why: {
    title: "Por qué existe",
    angular: {
      title: "dspace-angular",
      items: [
        "Al abrir la página de un ítem, el navegador descarga entre 1 y 1,6 MB aproximadamente en 55–90 peticiones.",
        "El contenido aparece al cabo de un segundo, más o menos, cuando la aplicación ha arrancado.",
        "Las páginas de búsqueda y navegación llegan del servidor como un armazón vacío (alrededor de 1 KB). Los buscadores no ven ningún resultado hasta que ejecutan JavaScript.",
      ],
    },
    turbo: {
      title: "DSpace Turbo Frontend",
      items: [
        "Una página HTML de unos pocos KB por cada vista.",
        "No hay ningún framework que arrancar en el navegador; el contenido ya está en el HTML.",
        "Los buscadores y los recolectores reciben el contenido de inmediato, y el sitio funciona también sin JavaScript.",
      ],
    },
  },
  arch: {
    title: "Arquitectura",
    lead: "Turbo se sitúa delante del mismo DSpace que Angular y utiliza los mismos datos. No hay que modificar ni copiar nada en DSpace.",
    browser: "Lector",
    turbo: "DSpace Turbo Frontend",
    turboNote: "Django · páginas públicas",
    panel: "Panel (dspace-angular)",
    panelNote: "inicio de sesión, depósito, administración",
    stores: [
      { name: "PostgreSQL", note: "rol de solo lectura" },
      { name: "Solr", note: "núcleo search, la misma configuración de discovery" },
      { name: "REST API", note: "archivos, estadísticas de visitas, Signposting" },
    ],
  },
  sections: [
    {
      title: "Tecnologías",
      items: [
        "Python 3.14, Django 5.2, gunicorn y psycopg 3.",
        "HTMX (unos 14 KB comprimido) es el único script: al cambiar una faceta o una página de resultados solo se sustituyen los resultados, y la misma URL sin HTMX devuelve la página completa.",
        "Una única hoja de estilos propia, sin Bootstrap. Sin bundler y sin Node en tiempo de ejecución.",
        "Unas 3700 líneas de Python. Un solo módulo (widocznosc.py) decide lo que puede ver un lector anónimo, de modo que puede auditarse por completo.",
      ],
    },
    {
      title: "Acceso a los datos",
      items: [
        "Turbo se conecta a PostgreSQL con un rol de solo lectura y, además, la sesión se fuerza en modo de solo lectura. En el entorno Docker se conecta únicamente a través de un socket Unix.",
        "No tiene migraciones de ORM y nunca escribe en la base de datos de DSpace.",
        "La búsqueda y la navegación consultan el núcleo search de Solr con la misma configuración de discovery que DSpace.",
        "La REST API de DSpace se usa solo para la descarga de archivos, las estadísticas de visitas y las cabeceras Signposting, nunca para generar una página.",
      ],
    },
    {
      title: "Una caché que sabe cuándo ha caducado",
      text: "Turbo no tiene usuarios con sesión iniciada, así que cada página es igual para todos los lectores (solo cambia el idioma). Es el caso ideal para guardar en caché la respuesta HTTP completa. Sin embargo, la caché integrada de Django solo caduca por tiempo, por lo que Turbo construye claves que quedan obsoletas por sí solas:",
      items: [
        "Página de ítem: ruta, idioma, fecha de la última modificación del ítem y fecha del día (un embargo termina a medianoche). Comprobarlo es una sola consulta por clave primaria, de unos 0,1 ms.",
        "Búsqueda, navegación, página de inicio: ruta, cadena de consulta completa, idioma y una «generación», es decir, la fecha del cambio más reciente en todo el repositorio, recalculada en segundo plano cada 30–60 s. Cualquier cambio en el repositorio actualiza las listas en menos de un minuto, sin ningún hook en DSpace.",
        "Redis compartido por todos los procesos de gunicorn. Los fragmentos HTMX se guardan en caché por separado (Vary: HX-Request).",
        "ETag y Last-Modified, de modo que volver a una página es una respuesta 304 sin cuerpo.",
        "Las visitas se notifican a las estadísticas de DSpace incluso cuando la página procede de la caché.",
      ],
    },
    {
      title: "Compatibilidad con el DSpace estándar",
      items: [
        "Las mismas URL públicas que dspace-angular: /items/…, /entities/…, /search, /browse/…, /handle/…, /bitstreams/…/download y los enlaces antiguos /bitstream/handle/…. De 59 URL tomadas de las rutas de Angular, 56 terminan igual; 3 difieren a propósito: por ejemplo, Turbo devuelve un auténtico 404 donde Angular devuelve 200 con un mensaje de error.",
        "Las pruebas comparan Turbo con la REST API de DSpace: metadatos de cada ítem público, sus archivos, comunidades y colecciones; resultados de búsqueda, su orden y sus facetas; índices de navegación; visibilidad de ítems embargados, de acceso restringido, retirados y no visibles en búsquedas.",
        "Las visitas llegan a las estadísticas de DSpace igual que desde Angular, con la IP real del lector, de modo que DSpace sigue filtrando los robots.",
        "Metaetiquetas de Google Scholar asignadas como en Angular, y cabeceras Signposting.",
        "Un servidor de handles opcional cuyas respuestas coinciden byte a byte con las del servidor de CNRI.",
        "Apariencia a partir de la misma configuración que Angular: 16 estilos predefinidos, modo oscuro, fuentes alojadas localmente, diseños de cabecera, de página de inicio y de página de ítem. El CSS personalizado escrito para el marcado de Angular no se aplica.",
        "Inglés y polaco, elegidos igual que en dspace-angular; las etiquetas de facetas y de ordenación coinciden con las de Angular.",
      ],
    },
    {
      title: "Lo que sigue en Angular",
      text: "Todo lo que modifica datos: inicio de sesión, depósito y edición de ítems, flujo de trabajo y administración, solicitud de copia y formulario de comentarios. Turbo responde a esas URL con una redirección a la misma ruta en el panel (panel.<dominio>). Los editores siguen trabajando en Angular como hasta ahora; los lectores solo notan que las páginas públicas cargan más rápido. Este reparto es como funciona hoy y puede cambiar.",
    },
  ],
  bench: {
    title: "Mediciones",
    lead: "Datos de demostración de DSpace 10.1 multiplicados por 100: 48 700 ítems, 712 000 valores de metadatos, 74 100 relaciones. Ambas interfaces sobre el mismo backend, Solr y PostgreSQL 17, en una sola máquina.",
    head: ["Página", "Turbo", "Angular", "Turbo: peticiones / KB", "Angular: peticiones / KB"],
    rows: [
      ["Página de inicio", 27, 443, "42 / 94", "56 / 1426"],
      ["Página de ítem", 23, 436, "4 / 62", "57 / 1278"],
      ["Persona con 190 publicaciones", 24, 392, "2 / 57", "86 / 1204"],
      ["Búsqueda «dengue» (11 300 resultados)", 26, 1144, "2 / 56", "85 / 1227"],
      ["Búsqueda, página 40", 24, 992, "8 / 59", "86 / 1420"],
      ["Búsqueda con faceta de materia", 27, 1001, "22 / 64", "84 / 1359"],
      ["Navegación por título, página 50", 22, 938, "2 / 56", "55 / 1167"],
    ],
    tpTitle: "Rendimiento del servidor, página de ítem (8 clientes simultáneos)",
    tpHead: ["", "peticiones/s", "mediana"],
    tpRows: [
      ["Turbo con caché de páginas", "2444", "3 ms"],
      ["Turbo sin caché", "294", "27 ms"],
      ["Angular SSR, lector habitual (sin caché por defecto)", "7", "1217 ms"],
      ["Angular SSR, Googlebot (caché para robots)", "739", "10 ms"],
    ],
    tpNote: "Angular genera las páginas de búsqueda y navegación solo en el navegador (el servidor envía un armazón vacío de 1 KB), por lo que no figuran en la tabla de rendimiento.",
    method:
      "Tiempo hasta el contenido: Chromium con la caché del navegador vacía en cada carga, mediana de 5 mediciones; el cronómetro se detiene cuando se ve el título del ítem, el primer resultado o la primera entrada. Rendimiento: ApacheBench con gzip. Los scripts, el SQL que multiplica los datos y los resultados brutos están en el repositorio, para que cualquiera pueda repetir la medición.",
  },
  run: {
    title: "Puesta en marcha",
    text: "Necesita un DSpace 10 en funcionamiento cuya base de datos, Solr y REST API sean accesibles desde donde se ejecuta Turbo.",
    code: `uv sync
make web-configure   # configuración en el navegador, escribe .env
make rola            # rol de PostgreSQL de solo lectura
make serwer          # gunicorn, 4 procesos`,
    docker:
      "En el entorno dspace-iplweb, Turbo se añade como un servicio más de Docker Compose: comparte el socket de PostgreSQL y endurece pg_hba.conf. El dominio principal va a Turbo y panel.<dominio>, a Angular.",
  },
  closing: {
    title: "Esta no es mi última palabra",
    text: [
      "Algún día DSpace Turbo Frontend podría reescribirse en algo todavía más rápido. No se trata de una tecnología concreta.",
      "Es una propuesta para corregir una sola premisa: las páginas públicas de un repositorio se preparan mejor en el servidor que ensambladas en el navegador. Todo lo demás se mantiene tal como lo diseñaron los autores de DSpace, con pleno respeto por su trabajo: la misma base de datos, el mismo Solr, el mismo DSpace por debajo.",
    ],
  },
}
