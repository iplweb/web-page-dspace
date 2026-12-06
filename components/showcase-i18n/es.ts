import type { ShowcaseContent } from "../showcase-content"
import { KB, MS, pair, REQ, RPS } from "../turbo-bench"

export const showcase: ShowcaseContent = {
  region: "El repositorio del futuro",
  pause: "Pausar el carrusel",
  play: "Reanudar el carrusel",
  turbo: {
    label: "DSpace Turbo Frontend",
    title: "Un repositorio hasta 44 veces más rápido",
    text: "DSpace Turbo Frontend es una nueva interfaz para la parte pública de DSpace 10. En lugar de una pesada aplicación Angular, envía una página ya lista de unos pocos KB: el contenido aparece en decenas de milisegundos y los buscadores lo ven de inmediato. El inicio de sesión, el depósito y la administración siguen en la interfaz estándar.",
    cta: "Más sobre DSpace Turbo Frontend",
    badge: "experimental",
    charts: [
      {
        title: "Tiempo hasta que se ve el contenido: ítem y persona",
        unit: "ms",
        better: "lower",
        groups: [pair("Página de ítem", MS.item), pair("Persona con 190 publicaciones", MS.person)],
        note: "Caché del navegador vacía · mediana de 5 mediciones",
      },
      {
        title: "Tiempo hasta que se ve el contenido: búsqueda y navegación",
        unit: "ms",
        better: "lower",
        groups: [pair("Búsqueda (11 300 resultados)", MS.search), pair("Navegación por título, página 50", MS.browse)],
        note: "Caché del navegador vacía · mediana de 5 mediciones",
      },
      {
        title: "Peticiones por segundo que atiende el servidor",
        unit: "peticiones/s",
        better: "higher",
        groups: [pair("Sin caché", RPS.plain), pair("Con caché", RPS.cached)],
        note: "Página de ítem, 8 clientes simultáneos · la caché de Angular solo sirve a los robots de los buscadores",
      },
      {
        title: "Peticiones que hace el navegador",
        unit: "",
        better: "lower",
        groups: [pair("Página de ítem", REQ.item), pair("Búsqueda", REQ.search)],
        note: "Peticiones HTTP necesarias para mostrar una página",
      },
      {
        title: "Datos que descarga el navegador",
        unit: "KB",
        better: "lower",
        groups: [pair("Página de ítem", KB.item), pair("Búsqueda", KB.search)],
        note: "Caché del navegador vacía",
      },
    ],
    method: "DSpace 10.1, 48 700 ítems, base de datos y Solr compartidos · metodología y datos brutos",
    closing: {
      title: "Esta no es mi última palabra",
      text: [
        "Algún día DSpace Turbo Frontend podría reescribirse en algo todavía más rápido. No se trata de una tecnología concreta.",
        "Es una propuesta para corregir una sola premisa: las páginas públicas de un repositorio se preparan mejor en el servidor que ensambladas en el navegador. Todo lo demás se mantiene tal como lo diseñaron los autores de DSpace, con pleno respeto por su trabajo: la misma base de datos, el mismo Solr, el mismo DSpace por debajo.",
      ],
    },
  },
  ai: {
    label: "IA: depósito de trabajos",
    title: "La IA deposita el trabajo por usted",
    text: "Basta con dar un PDF a un asistente de IA, como Claude, y pedirle que lo incorpore al repositorio. El asistente lee el documento por sí mismo, propone el título, los autores, el resumen y las palabras clave, y deposita el trabajo como el usuario de DSpace que ha iniciado sesión, con los permisos de ese usuario y nada más. Cada cambio se muestra primero para su aprobación.",
    cta: "Conectar con IA",
    prompt: "Incorpora este PDF al repositorio",
    file: "articulo.pdf",
    reply: "He leído el documento. Descripción propuesta:",
    fields: ["Título", "Autores", "Resumen", "Palabras clave"],
    approve: "Aprobar",
  },
  reports: {
    label: "IA: informes y datos",
    title: "La IA elabora cualquier informe que necesite",
    text: "A partir de una sola instrucción, el asistente consulta todo el repositorio y elabora un informe transversal. También completa lo que falta en los registros. Cada cambio en el repositorio se muestra primero para su aprobación.",
    cta: "Ver un informe de ejemplo",
    points: [
      "informes transversales: colecciones, tendencias en el tiempo, calidad de los metadatos",
      "perfil de un investigador a partir de sus trabajos",
      "resúmenes a partir de textos completos",
      "incorporación de trabajos y datos que faltan",
    ],
    pages: ["/ai-report-en-1.png", "/ai-report-en-2.png"],
    alt: "Informe transversal elaborado por IA a partir de un repositorio DSpace",
  },
  design: {
    label: "Apariencia",
    title: "La apariencia del repositorio, sin programador",
    text: "Diseñador de apariencia: 16 estilos predefinidos (universidad, museo, revista, biblioteca digital y otros), diseño de página y colores elegidos por separado, modo claro y oscuro, vista previa en ordenador, tableta y teléfono. Se publica con un solo clic.",
    cta: "Ver el diseñador",
    shots: [
      { src: "designer-sets", caption: "Estilos predefinidos y vista previa en directo" },
      { src: "presets-collage", caption: "La página de inicio en cada uno de los 16 estilos" },
      { src: "designer-colours", caption: "Colores: 16 paletas, en modo claro y oscuro" },
      { src: "designer-mobile", caption: "Vista previa en el teléfono" },
      { src: "home-university-dark", caption: "Modo oscuro" },
    ],
  },
}
