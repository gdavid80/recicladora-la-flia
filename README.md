# Recicladora La Flia — Web oficial

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/gdavid80/recicladora-la-flia)

Web profesional de una sola página para **Recicladora La Flia (Cerrillos, Salta)**.
Lista para abrir en el navegador y para subir a cualquier hosting (Netlify, Vercel, GitHub Pages, Hostinger, etc.).

## Cómo verla

- Doble clic en `index.html`, **o**
- Levantar un servidor local: `npx serve .` / `python -m http.server 8000`

## Cómo publicarla gratis (elegí una)

| Opción | Pasos |
|---|---|
| Netlify Drop | Entrá a app.netlify.com/drop y arrastrá la carpeta `recicladora-la-flia` |
| Vercel | `npx vercel` dentro de la carpeta |
| GitHub Pages | Subí la carpeta a un repo y activá Pages desde la rama `main` |

## Qué incluye

- **Logo real de Instagram**: foto de perfil de `@laflia.salta` (la misma marca que `@recicladoralaflia`), guardada en `assets/logo.png` y recreada en vector en `assets/logo.svg` para que se vea nítido en tamaños grandes. *Recomendación: si tienen el archivo original del logo (vector/PNG grande), reemplazar `assets/logo.svg` y `logo.png` por ese archivo.*
- Hero con el lema oficial: *“El reciclaje empieza con vos y termina en un mundo mejor”*
- Sección de materiales con filtros (papel, cartón, PET/HDPE, plásticos duros, vidrio, metales, Tetra Brik)
- **Armado de entrega por WhatsApp**: el visitante completa material + cantidad y se genera el mensaje listo para enviar al **+54 9 387 210-5761** (número público en la bio link de `@recicladoralaflia`)
- Impacto con datos reales: **+13.000 tn/año** (3.000–4.000 cartón, 2.000–2.500 plástico, ~2.000 papel) — Gobierno de Salta, 19/05/2025
- Servicios para empresas/municipios, proyecto PETSALTA+, nosotros, FAQ, contacto con mapa
- Botón flotante de WhatsApp, diseño responsive para celular, SEO básico + datos estructurados

## Datos usados (fuentes públicas)

- Instagram [@recicladoralaflia](https://www.instagram.com/recicladoralaflia/) — “Somos una empresa familiar de Salteños comprometidos con el cuidado del medio ambiente” + link de WhatsApp
- Instagram [@laflia.salta](https://www.instagram.com/laflia.salta/) — “¡Hola! Somos Recicladora La Flia ♻️ Cada acción cuenta para cuidar el planeta” + link a Maps (Av. Rodríguez Durañona, Salta)
- [Gobierno de Salta (2025)](https://salta.gob.ar/prensa/noticias/el-gobierno-recibio-a-la-recicladora-la-flia-que-recolecta-anualmente-mas-de-13000-toneladas-de-residuos-101669) — toneladas por material, PETSALTA+, integrantes Vanina Amaro / Daniela Moyano / Emanuel Arias, servicios de demolición y construcción
- Municipalidad de Salta — Reciclatón y Ecopunto Alto Noa con La Flia; 12 tn de plástico duro para juegos de plazas (2026)

## Para editar

- **Teléfono / WhatsApp**: buscar `5493872105761` en `index.html` y `script.js`
- **Horario**: “Lun a Vie 8:30 a 17:00” (publicado por La Flia para Parque Industrial, Av. Durañona Calle 9) — confirmar si atienden sábados y sumarlo
- **Dirección**: Ruta 26, Lamadrid 610, Cerrillos — según el afiche oficial de La Flia en Instagram (Potencia 2025). El mapa de contacto busca esa dirección
- **Email**: no se publicó en la web (no estaba confirmado). Sumarlo en Contacto cuando lo confirmen
- **Colores**: verde del logo `#6ea84f` / `#1e4d2e` en `styles.css` (variables `:root`)

## Estructura

```
index.html      Contenido y secciones
styles.css      Diseño responsive
script.js       Menú, filtros, contadores, formulario → WhatsApp
assets/
  logo.png      Logo de Instagram (raster)
  logo.svg      Logo recreado en vector (nítido en grande)
  logo-laflia-salta.jpg   Original descargado de Instagram
  photos/                 Fotos reales de los posts de @recicladoralaflia
                          (planta, equipo, colegio, campañas y eventos)
```
