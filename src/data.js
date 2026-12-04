// Número de WhatsApp (formato 504XXXXXXXX)
export const WA = "50431706334";

export const PHONES = [
  { tel: "+50431706334", label: "3170-6334" },
  { tel: "+50489215787", label: "8921-5787" },
];

export const CATS = [
  { id: "res-cerdo", name: "Res y cerdo", kicker: "Carnes" },
  { id: "pollo", name: "Pollo", kicker: "Aves" },
  { id: "embutidos", name: "Embutidos y lácteos", kicker: "Charcutería" },
  { id: "congelados", name: "Congelados y empacados", kicker: "Listos para cocinar" },
];

// [categoría, nombre, imagen, precio (null = "Consultar precio"), unidad,
//  fit: "c" = foto a sangre | "k" = producto sobre blanco, nota opcional]
const RAW = [
  ["res-cerdo", "Carne molida", "carne-molida", 50, "libra", "c"],
  ["res-cerdo", "Lomo de cerdo", "lomo-cerdo", 55, "libra", "k"],
  ["res-cerdo", "Costilla IBP", "costilla-ibp", 60, "libra", "c"],
  ["res-cerdo", "Chuleta molde", "chuleta-molde", 44, "libra", "c"],
  ["res-cerdo", "Costilla C/ Cheff", "costilla-cheff", 70, "libra", "k"],
  ["res-cerdo", "Costilla cubo uni", "costilla-cubo", 44, "libra", "c"],
  ["res-cerdo", "Carne para bistec o asar", "carne-bistec", null, "libra", "c"],
  ["pollo", "Pollo entero norteño congelado", "pollo-entero-norteno", 34.5, "libra", "k"],
  ["pollo", "Pollo fresco", "pollo-fresco", 38, "libra", "c"],
  ["pollo", "Alitas", "alitas", 66, "libra", "c"],
  ["pollo", "Pollo pierna muslo", "pierna-muslo", null, "libra", "k"],
  ["pollo", "Pechuga deshuesada fresca", "pechuga-deshuesada", 70, "libra", "k"],
  ["pollo", "Pechuga ala fresca", "pechuga-ala", 41, "libra", "k"],
  ["pollo", "Pollo norteño rojo", "pollo-norteno-rojo", 35, "libra", "c"],
  ["embutidos", "Longaniza picante Paladini", "longaniza-picante", 120, "paquete", "c", "Paquete de 28 unidades"],
  ["embutidos", "Copetín granel Paladini", "copetin-granel", 120, "paquete", "c"],
  ["embutidos", "Mortadela ¼", "mortadela", 190, "paquete", "c"],
  ["embutidos", "Big Dog granel Delicia", "big-dog", null, "libra", "c"],
  ["embutidos", "Jamón Bavaria Paladini", "jamon-bavaria", 29, "paquete", "k"],
  ["embutidos", "Queso Kraft Premium", "queso-kraft", 38, "paquete", "k"],
  ["congelados", "Caja de pechuguitas Pollo Rey", "pechuguitas-pollo-rey", 90, "caja", "k"],
  ["congelados", "Caja de medallones Pollo Rey", "medallones-pollo-rey", 80, "caja", "k"],
  ["congelados", "Caja de alitas Pollo Rey", "caja-alitas-pollo-rey", 85, "caja", "k"],
  ["congelados", "Pollo a la naranja Pollo Rey", "pollo-naranja", null, "libra", "k"],
  ["congelados", "Pollo teriyaki Pollo Rey", "pollo-teriyaki", null, "libra", "k"],
  ["congelados", "Bolsa de papas Golden Paps", "bolsa-golden-paps", 120, "libra", "k"],
  ["congelados", "Caja de papa Euro", "caja-papa-euro", 580, "caja", "k", "4 bolsas de 5.5 lb"],
  ["congelados", "Caja de papa Golden", "caja-papa-golden", 580, "caja", "k", "4 bolsas de 5.5 lb"],
  ["congelados", "Bolsa de papa Euro", "bolsa-papa-euro", 120, "bolsa", "k"],
  ["congelados", "Papa en bolsa de 1 libra", "papa-1-libra", 30, "paquete", "k"],
];

export const PRODUCTS = RAW.map((r, i) => ({
  i,
  cat: r[0],
  name: r[1],
  img: `/${r[2]}.webp`,
  price: r[3],
  unit: r[4],
  fit: r[5],
  note: r[6] || "",
}));

export const CHEAPEST = Math.min(...PRODUCTS.filter((p) => p.price).map((p) => p.price));
export const catById = (id) => CATS.find((c) => c.id === id);
