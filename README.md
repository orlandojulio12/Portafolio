# Portafolio de Orlando Julio López

React + Vite + Tailwind CSS.

```bash
npm install
npm run dev      # desarrollo
npm run build    # genera dist/
```

- Todo el contenido (proyectos, experiencia, habilidades, contacto) está en `src/data.js`.
- Las capturas están en `public/projects/`.
- `public/cv-orlando-julio.pdf` es la versión pública del CV, sin certificados (muestran el número de cédula).
- Despliegue: `netlify.toml` ya está configurado (ver `DEPLOYMENT_GUIDE.md`).
- `backup-original/` guarda el portafolio anterior; puedes borrarla cuando no la necesites.

## Diseño, animaciones y SEO

- Animaciones con [Animate UI](https://animate-ui.com/) y `motion`; respetan "reducir movimiento".
- Servicios, proceso y preguntas frecuentes también están en `src/data.js`.
- Tu foto: guárdala como `public/foto.jpg` y pon `photo: '/foto.jpg'` en `src/data.js`.
- `npm run build` pre-renderiza el HTML y genera datos estructurados y `robots.txt`
  (`scripts/prerender.js`). La dirección del sitio sale de la variable `URL` de Netlify;
  en otro hosting o al subir `dist` a mano, define `SITE_URL` para tener canonical,
  imagen social absoluta y `sitemap.xml`.
