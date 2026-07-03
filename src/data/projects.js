// Tus proyectos. Edita SOLO este archivo para cambiar el contenido de la sección.
// - repo: nombre exacto del repositorio en GitHub
// - demo: URL en producción (déjalo null si no hay demo desplegado)
// - stack: se renderiza como badges
// - destacado: true => aparece con borde de acento

export const GITHUB_USER = "JulianSilva735";

export const projects = [
  {
    titulo: "Dynamis OA",
    repo: "Dynamis-OA",
    demo: "https://dynamis-oa.com",
    descripcion:
      "Sitio corporativo para un negocio de instalación de cargadores para vehículos eléctricos. Formulario de contacto, chatbot con integración a WhatsApp y animaciones al hacer scroll.",
    stack: ["React", "TypeScript", "Vite", "IntersectionObserver"],
    destacado: true,
  },
  {
    titulo: "News Explorer",
    repo: "news-explorer-frontend",
    demo: null,
    descripcion:
      "Proyecto full-stack del bootcamp: busca noticias por tema y guarda las favoritas. API propia en el repo news-explorer-backend con autenticación de usuarios.",
    stack: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    destacado: true,
  },
  {
    titulo: "Prueba API",
    repo: "Prueba-API",
    demo: null,
    descripcion:
      "Experimento de autenticación con Google OAuth para entender el flujo de login con proveedores externos.",
    stack: ["React", "OAuth", "Google API"],
    destacado: false,
  },
  {
    titulo: "Expense Tracker",
    repo: "expense-tracker-app",
    demo: null,
    descripcion:
      "App para registrar y categorizar gastos, con manejo de estado y visualización de totales.",
    stack: ["React", "JavaScript", "CSS"],
    destacado: false,
  },
  {
    titulo: "Social Gallery",
    repo: "social-gallery-app",
    demo: null,
    descripcion:
      "Galería de imágenes tipo red social con interacción de usuario y layout responsivo.",
    stack: ["React", "JavaScript", "CSS"],
    destacado: false,
  },
  {
    titulo: "Coffeeshop",
    repo: "web_project_coffeeshop",
    demo: null,
    descripcion:
      "Landing responsiva construida con HTML y CSS aplicando metodología BEM y flexbox/grid.",
    stack: ["HTML", "CSS", "BEM"],
    destacado: false,
  },
];
