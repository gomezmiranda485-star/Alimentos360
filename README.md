# ALIMENTA360 · Prototipo funcional

Sitio estático (HTML + CSS + JS). No necesita build.

## Estructura
- `index.html` — entrada
- `css/styles.css` — estilos
- `js/app.js` — lógica del prototipo, modo prueba y exportación CSV
- `js/hero3d.js` — escena 3D del login (Three.js local en `js/vendor`)
- `assets/` — favicon

## Subir a Vercel
1. Sube esta carpeta a un repositorio de GitHub (sin `node_modules`).
2. En vercel.com → Add New → Project → importa el repo.
3. Framework Preset: **Other**. Build command: vacío. Output directory: vacío (raíz).
4. Deploy.

Alternativa: `npx vercel` dentro de la carpeta.

## Modo prueba
Botón "Modo prueba" (en el login o en la barra superior): elige perfil, ingresa el código del participante y sigue las 9 tareas. Al final copia el CSV.
