# Portafolio de Brayan Cahuana

Sitio personal de **Brayan Cahuana (cawibycat)**: proyectos reales traídos desde GitHub,
perfil, certificaciones y línea de tiempo de desarrollo. Interfaz oscura, cinematográfica
y con movimiento en toda la experiencia.

## Stack

- **Next.js 16** (App Router, React Server Components) y **React 19**
- **TypeScript** estricto
- **Motion** para animaciones y transiciones
- CSS propio con tokens (sin framework de componentes)
- Fuentes: Space Grotesk, JetBrains Mono e Instrument Serif (next/font)

## Cómo correrlo

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # build de producción
npm run start   # servir el build
npm run lint    # eslint
```

## Datos de proyectos

Los proyectos se leen de la API pública de GitHub (`BrayanCahuanaU`) y se complementan con
`app/data/projects-enrichment.ts` para los casos con contenido propio (descripción, highlights,
galería y resultados).

- `app/lib/github.ts` consulta repositorios, READMEs y commits.
- `app/data/repos-fallback.json` es una instantánea local que se usa si la API responde con
  error o límite de peticiones, para que el sitio nunca se quede sin proyectos.
- Los READMEs se piden primero desde `raw.githubusercontent.com`, que no consume la cuota de
  la API.

### Token de GitHub (opcional)

Sin token, GitHub limita a 60 peticiones por hora y por IP, lo que puede vaciar la línea de
tiempo de commits durante un build. Para evitarlo, define un token:

```bash
GITHUB_TOKEN=ghp_...
```

En Vercel basta con agregarlo como variable de entorno del proyecto. El token solo necesita
permiso de lectura sobre repositorios públicos.

## Estructura

```
app/
  page.tsx              Home
  works/                Listado y detalle de proyectos
  about/                Perfil, skills, certificaciones y timeline
  components/           UI y piezas de animación
  data/                 Proyectos, enriquecimiento y snapshot de GitHub
  lib/                  Cliente de GitHub
  styles/               Tokens, layout, componentes, páginas y responsive
public/img/             Retrato del gato y assets
```

## Accesibilidad

- Navegación por teclado con skip link y foco visible.
- `prefers-reduced-motion` desactiva parallax, marquesinas y reveals.
- Contraste y tamaños de texto revisados en móvil y escritorio.
