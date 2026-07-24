# Hugoweb

Página web personal de portfolio de **Hugo Vallejo García**, desarrollador web freelance. Construida con Next.js (App Router), Tailwind CSS 4 y Framer Motion.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, TypeScript)
- [Tailwind CSS 4](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/) — animaciones y scroll reveal
- [next-themes](https://github.com/pacocoursey/next-themes) — modo claro/oscuro
- [lucide-react](https://lucide.dev) — iconos

## Desarrollo

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — servidor de desarrollo
- `npm run build` — build de producción
- `npm run start` — sirve el build de producción
- `npm run lint` — linter

## Estructura

- `src/app` — rutas (home, aviso legal, privacidad, cookies)
- `src/components` — secciones y componentes de UI
- `src/lib/constants.ts` — datos del sitio (servicios, proyectos, FAQ, contacto)

## Despliegue

Listo para desplegar en [Vercel](https://vercel.com/new).
