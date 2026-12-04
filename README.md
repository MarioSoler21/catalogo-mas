# Catálogo web — Distribuidora MAS

Menú web (sin carrito) para abrir desde un QR. Hecho con React + Vite.

## Desarrollo
```
npm install
npm run dev      # http://localhost:5173
npm run build    # genera dist/
```

## Estructura
- `src/data.js` → productos, categorías, WhatsApp (`WA`, formato 504XXXXXXXX) y teléfonos
- `src/components/` → Hero, CatalogNav, Catalog, ProductCard, Sheet, Fab, Footer
- `src/App.jsx` → estado: búsqueda, filtros, orden, hoja de detalle
- `src/styles.css` → estilos
- `public/` → logo, ícono y fotos `.webp`

## Editar precios o productos
En `src/data.js`, el arreglo `RAW`:
`[categoría, nombre, archivo-imagen (sin .webp), precio (null = "Consultar precio"), unidad, "c" foto a sangre | "k" producto sobre blanco, nota opcional]`

## Deploy
Vercel (configurado en `vercel.json`: framework Vite, salida `dist`). Cada push a `main` redeploya solo.
