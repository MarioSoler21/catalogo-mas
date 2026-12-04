export const fmt = (n) =>
  n.toLocaleString("es-HN", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });

export const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export const waLink = (wa, text) => `https://wa.me/${wa}?text=${encodeURIComponent(text)}`;

export const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

export const stepFor = (p) => (p.unit === "libra" ? 0.5 : 1);

export const unitLabel = (p, qty) => {
  if (p.unit === "libra") return "lb";
  if (qty === 1) return p.unit;
  return p.unit + (/[ae]$/.test(p.unit) ? "s" : "es");
};
