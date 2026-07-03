# Portafolio — Julián Silva

Portafolio personal en **React + Vite + Bootstrap** (react-bootstrap).

## Correr en local

```bash
npm install
npm run dev
```

Abre la URL que imprime Vite (normalmente http://localhost:5173).

## Estructura

```
src/
  components/
    NavBar.jsx        <- navegacion fija entre secciones
    Hero.jsx          <- INICIO: quien soy + imagen
    Projects.jsx      <- MEDIO: grid de proyectos (usa ProjectCard con .map)
    ProjectCard.jsx   <- tarjeta reutilizable de un proyecto
    Contact.jsx       <- FIN: formulario de contacto (estado controlado)
  data/
    projects.js       <- edita AQUI tus proyectos (sin tocar componentes)
  styles/
    custom.css        <- capa de tema sobre Bootstrap (colores, badges, etc.)
  App.jsx             <- une todos los componentes
  main.jsx            <- imports de Bootstrap + tu CSS
```

## Que personalizar

1. **Tu foto**: pon una imagen en `/public/perfil.jpg`. Si no hay foto, se muestra un placeholder automaticamente.
2. **Tus datos**: en `Hero.jsx` (nombre, rol, descripcion) y `Contact.jsx` (correo, LinkedIn).
3. **Tus proyectos**: solo edita `src/data/projects.js`.
4. **Colores**: cambia `--acento` y demas variables en `src/styles/custom.css`.

## Formulario de contacto

Ahora abre el cliente de correo con `mailto:`. Si quieres que envie sin salir
de la pagina, conectalo a Formspree (como en Dynamis OA): reemplaza el
`handleSubmit` de `Contact.jsx` por un `fetch` a tu endpoint de Formspree.

## Build para produccion

```bash
npm run build
```

Genera la carpeta `dist/`, lista para desplegar en GitHub Pages, Netlify o Vercel.
