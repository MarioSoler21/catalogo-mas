import { WA } from "./data.js";

export const fmt = (n) =>
  n.toLocaleString("es-HN", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });

export const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export const waLink = (text) => `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;

export const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

export const GENERAL_WA = waLink("¡Hola Distribuidora MAS! Vi el catálogo y quiero hacer un pedido.");

// Mensaje de WhatsApp para un producto específico
export const productWa = (p) =>
  waLink(
    `¡Hola Distribuidora MAS! Me interesa: ${p.name}` +
      (p.price === null ? ". ¿Qué precio tiene?" : ` (L ${fmt(p.price)} / ${p.unit}). ¿Me ayudan con el pedido?`)
  );
