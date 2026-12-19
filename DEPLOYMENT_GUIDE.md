# Publicar el portafolio en Netlify

`netlify.toml` ya define el comando de build (`npm run build`) y la carpeta a publicar (`dist`).

## Opción A: sin GitHub (la más rápida)

1. Ejecuta `npm run build`.
2. Entra a https://app.netlify.com/drop y arrastra la carpeta `dist/`.

## Opción B: desde GitHub (se actualiza solo)

1. Crea un repositorio **nuevo y vacío** en GitHub, por ejemplo `portafolio`.
2. En la carpeta del proyecto:

```bash
git init
git add .
git commit -m "Portafolio"
git branch -M main
git remote add origin https://github.com/orlandojulio12/portafolio.git
git push -u origin main
```

3. En Netlify: *Add new site* → *Import an existing project* → elige el repositorio.

## Antes de compartir el enlace

- Abre el sitio publicado en el celular.
- Prueba "Descargar CV", WhatsApp y el correo.
- Pon el enlace del portafolio en LinkedIn y en tu hoja de vida.

## SEO

- Con la opción B (desde GitHub) Netlify define la dirección solo y se generan canonical y sitemap.
- Con la opción A, compila en PowerShell con tu dirección antes de subir `dist`:
  `$env:SITE_URL = 'https://tu-sitio.netlify.app'; npm run build`
- Después registra el sitio en Google Search Console y envía `sitemap.xml`.
