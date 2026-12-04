# Catálogo web — Distribuidora MAS

Menú web para abrir desde un QR. Cada producto abre WhatsApp con el pedido ya escrito. Hecho con React + Vite.

Colores de la marca: negro `#0b0b0b`, naranja `#f39020`, blanco. Tipografía única: Montserrat.

## Desarrollo
```
npm install
npm run dev      # http://localhost:5173
npm run build    # genera dist/
```

## Estructura
- `src/data.js` → productos, categorías, WhatsApp (`WA`, formato 504XXXXXXXX) y teléfonos
- `src/components/` → Hero, CatalogNav, Catalog, ProductCard, Footer, Fab
- `src/App.jsx` → estado: búsqueda, filtros y orden
- `src/styles.css` → estilos
- `public/` → logo, ícono y fotos `.webp`

## Editar precios o productos
En `src/data.js`, el arreglo `ITEMS`. Cada producto es un objeto:

```js
{ cat: "res-cerdo", name: "Pierna de cerdo", img: "pierna-cerdo", price: 62, unit: "libra", fit: "c", nuevo: true }
```

- `cat` → id de la categoría (`res-cerdo`, `pollo`, `embutidos`, `congelados`)
- `img` → archivo en `public/` sin `.webp` (cuadrado, 900×900)
- `price` → precio en Lempiras, o `null` para "Consultar precio"
- `unit` → `libra`, `paquete`, `caja` o `bolsa`
- `fit` → `"c"` foto a sangre · `"k"` producto sobre fondo blanco
- `note` (opcional) → texto extra en el detalle · `nuevo` (opcional) → etiqueta "Nuevo"

## Deploy
Vercel (configurado en `vercel.json`: framework Vite, salida `dist`). Cada push a `main` redeploya solo.
