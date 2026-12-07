import type { ShowcaseContent } from "../showcase-content"

export const showcase: ShowcaseContent = {
  region: "El repositorio del futuro",
  pause: "Pausar el carrusel",
  play: "Reanudar el carrusel",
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
