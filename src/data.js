// Número de WhatsApp (formato 504XXXXXXXX)
export const WA = "50431706334";

export const PHONES = [
  { tel: "+50431706334", label: "3170-6334" },
  { tel: "+50489215787", label: "8921-5787" },
];

// cover: imagen que representa la categoría en las tarjetas grandes
export const CATS = [
  { id: "res-cerdo", name: "Res y cerdo", kicker: "Carnes", cover: "costilla-ibp" },
  { id: "pollo", name: "Pollo", kicker: "Aves", cover: "pollo-fresco" },
  { id: "embutidos", name: "Embutidos y lácteos", kicker: "Charcutería", cover: "longaniza-picante" },
  { id: "congelados", name: "Congelados y empacados", kicker: "Listos para cocinar", cover: "pechuguitas-pollo-rey" },
];

/*
  Cada producto:
    cat    → id de la categoría (ver CATS)
    name   → nombre visible
    img    → archivo en public/ sin ".webp"
    price  → precio en Lempiras, o null para "Consultar precio"
    unit   → "libra" | "paquete" | "caja" | "bolsa"
    fit    → "c" foto a sangre | "k" producto sobre fondo blanco
    note   → (opcional) texto extra en el detalle
    nuevo  → (opcional) true para mostrar la etiqueta "Nuevo"
*/
const ITEMS = [
  { cat: "res-cerdo", name: "Carne molida", img: "carne-molida", price: 50, unit: "libra", fit: "c" },
  { cat: "res-cerdo", name: "Lomo de cerdo", img: "lomo-cerdo", price: 56, unit: "libra", fit: "k" },
  { cat: "res-cerdo", name: "Pierna de cerdo", img: "pierna-cerdo", price: 62, unit: "libra", fit: "c", nuevo: true },
  { cat: "res-cerdo", name: "Costilla IBP", img: "costilla-ibp", price: 60, unit: "libra", fit: "c" },
  { cat: "res-cerdo", name: "Chuleta molde", img: "chuleta-molde", price: 44, unit: "libra", fit: "c" },
  { cat: "res-cerdo", name: "Costilla C/ Cheff", img: "costilla-cheff", price: 70, unit: "libra", fit: "k" },
  { cat: "res-cerdo", name: "Costilla cubo uni", img: "costilla-cubo", price: 44, unit: "libra", fit: "c" },
  { cat: "res-cerdo", name: "Carne para bistec o asar", img: "carne-bistec", price: null, unit: "libra", fit: "c" },

  { cat: "pollo", name: "Pollo entero norteño congelado", img: "pollo-entero-norteno", price: 34.5, unit: "libra", fit: "k" },
  { cat: "pollo", name: "Pollo fresco", img: "pollo-fresco", price: 38, unit: "libra", fit: "c" },
  { cat: "pollo", name: "Alitas", img: "alitas", price: 66, unit: "libra", fit: "c" },
  { cat: "pollo", name: "Pollo pierna muslo", img: "pierna-muslo", price: null, unit: "libra", fit: "k" },
  { cat: "pollo", name: "Pechuga deshuesada fresca", img: "pechuga-deshuesada", price: 70, unit: "libra", fit: "k" },
  { cat: "pollo", name: "Pechuga ala fresca", img: "pechuga-ala", price: 41, unit: "libra", fit: "k" },
  { cat: "pollo", name: "Pollo norteño rojo", img: "pollo-norteno-rojo", price: 35, unit: "libra", fit: "c" },

  { cat: "embutidos", name: "Longaniza picante Paladini", img: "longaniza-picante", price: 120, unit: "paquete", fit: "c", note: "Paquete de 28 unidades" },
  { cat: "embutidos", name: "Copetín granel Paladini", img: "copetin-granel", price: 120, unit: "paquete", fit: "c" },
  { cat: "embutidos", name: "Mortadela ¼", img: "mortadela", price: 190, unit: "paquete", fit: "c" },
  { cat: "embutidos", name: "Big Dog granel Delicia", img: "big-dog", price: null, unit: "libra", fit: "c" },
  { cat: "embutidos", name: "Jamón Bavaria Paladini", img: "jamon-bavaria", price: 29, unit: "paquete", fit: "k" },
  { cat: "embutidos", name: "Queso Kraft Premium", img: "queso-kraft", price: 38, unit: "paquete", fit: "k" },

  { cat: "congelados", name: "Caja de pechuguitas Pollo Rey", img: "pechuguitas-pollo-rey", price: 90, unit: "caja", fit: "k" },
  { cat: "congelados", name: "Caja de medallones Pollo Rey", img: "medallones-pollo-rey", price: 80, unit: "caja", fit: "k" },
  { cat: "congelados", name: "Caja de alitas Pollo Rey", img: "caja-alitas-pollo-rey", price: 85, unit: "caja", fit: "k" },
  { cat: "congelados", name: "Pollo a la naranja Pollo Rey", img: "pollo-naranja", price: null, unit: "libra", fit: "k" },
  { cat: "congelados", name: "Pollo teriyaki Pollo Rey", img: "pollo-teriyaki", price: null, unit: "libra", fit: "k" },
  { cat: "congelados", name: "Bolsa de papas Golden Paps", img: "bolsa-golden-paps", price: 120, unit: "libra", fit: "k" },
  { cat: "congelados", name: "Caja de papa Euro", img: "caja-papa-euro", price: 580, unit: "caja", fit: "k", note: "4 bolsas de 5.5 lb" },
  { cat: "congelados", name: "Caja de papa Golden", img: "caja-papa-golden", price: 580, unit: "caja", fit: "k", note: "4 bolsas de 5.5 lb" },
  { cat: "congelados", name: "Bolsa de papa Euro", img: "bolsa-papa-euro", price: 120, unit: "bolsa", fit: "k" },
  { cat: "congelados", name: "Papa en bolsa de 1 libra", img: "papa-1-libra", price: 30, unit: "paquete", fit: "k" },
];

export const PRODUCTS = ITEMS.map((p, i) => ({
  ...p,
  i,
  img: `/${p.img}.webp`,
  note: p.note || "",
  nuevo: !!p.nuevo,
}));

export const CHEAPEST = Math.min(...PRODUCTS.filter((p) => p.price).map((p) => p.price));
export const catById = (id) => CATS.find((c) => c.id === id);
export const countByCat = (id) => PRODUCTS.filter((p) => p.cat === id).length;
