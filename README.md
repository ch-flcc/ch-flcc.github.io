# ch-flcc.github.io

Mi portafolio personal: **https://ch-flcc.github.io**

Sitio estático hecho con [Astro](https://astro.build), responsive y optimizado para buscadores (meta etiquetas, Open Graph, datos estructurados, sitemap y robots.txt). Se despliega solo en GitHub Pages con GitHub Actions cada vez que hago `push` a `main`.

## Estructura

| Ruta | Qué contiene |
|---|---|
| `src/data/perfil.ts` | Todo el contenido: perfil, experiencia, proyectos y habilidades |
| `src/pages/index.astro` | La página principal y sus estilos |
| `src/layouts/Base.astro` | `<head>` con SEO, Open Graph y JSON-LD |
| `src/styles/global.css` | Variables de color y estilos comunes |
| `.github/workflows/deploy.yml` | Compilación y despliegue en GitHub Pages |

## Uso local

```bash
npm install
npm run dev      # servidor de desarrollo en http://localhost:4321
npm run build    # genera el sitio en dist/
```
