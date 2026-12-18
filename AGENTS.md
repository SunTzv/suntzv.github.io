# AGENTS.md

## Commands
- `npm run dev` / `npm run build` / `npm run preview` are the only scripts. There is no configured test, lint, format, or typecheck step; do not invent commands for them.
- CI (`.github/workflows/deploy.yml`) uses Node 22, `npm ci`, then `npm run build`, uploading `dist/` to GitHub Pages. Any change must keep `npm run build` passing.

## Architecture
- Entry flow: `index.html` -> `src/main.jsx` -> `src/App.jsx`. `App.jsx` holds the shared LiquidEther background + StaggeredMenu and routes `/`, `/projects`, `/about` via `react-router-dom` to `src/pages/*.jsx`; project copy lives in `src/data/projects.js`. `npm run build` also copies `dist/index.html` to `dist/404.html` so GitHub Pages deep links work.
- Implementations live in `src/components/*.jsx` with co-located plain CSS (`*.css`). Top-level files such as `src/LiquidEther.jsx`, `src/StaggeredMenu.jsx`, `src/FluidGlass.jsx`, and `src/CardNav.jsx` are re-export shims for compatibility. Edit the component in `src/components/`; add new components there and import via the `@/` alias (`@` -> `src/` in both `vite.config.js` and `jsconfig.json`) or the existing shim pattern.
- `TechText` / `Folder` are ReactBits components (`Folder` renders project folders on `/projects`; only the active folder uses the glass WebGL variant). Typography: `Inter Variable` for clean text, `JetBrains Mono Variable` for labels/mono, `Silkscreen` only for the `SunTzv` wordmark.
- `FluidGlass` and `CardNav` are complete components not currently rendered by `App`; keep them intact unless the task concerns them. `src/lib/utils.js` exports the shadcn-style `cn()` helper (`clsx` + `tailwind-merge`).
- Styling mixes Tailwind 3 (`tailwind.config.js`, `postcss.config.js`, `src/index.css`) with component-scoped CSS classes. `components.json` is shadcn config (`@/components/ui`, etc.).

## Gotchas
- Plain JS/JSX project, not TypeScript: `jsconfig.json` has `allowJs`, `strict: false`; do not add TS syntax or a tsconfig.
- Static assets served at the site root must go in `public/` (e.g. `public/robots.txt`, `public/google5f7db793523d4de2.html`). Root-level duplicates of those files are not bundled. Vite `base` is `/`.
- `dist/` is generated and gitignored; never edit it. GitHub Pages deploys from the workflow on pushes to `main`.
- Heavy animation/rendering dependencies are intentional: `three`, `ogl`, `matter-js`, `gsap`, `framer-motion`, `@react-spring/web`, `canvas-confetti`. The WebGL components (`LiquidEther`, `FluidGlass`) manage their own canvas/RAF lifecycle in `useEffect`; preserve cleanup when modifying them.
