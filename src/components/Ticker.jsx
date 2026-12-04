const ITEMS = [
  "Entregas a domicilio",
  "Precios de distribuidora",
  "Res · Cerdo · Pollo",
  "Pedidos por WhatsApp",
  "Mayoreo y detalle",
  "Embutidos y congelados",
];

export default function Ticker() {
  // Se duplica la lista para que el desplazamiento sea continuo
  const row = [...ITEMS, ...ITEMS];
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {row.map((t, k) => (
          <span key={k}>
            {t} <i>✦</i>
          </span>
        ))}
      </div>
    </div>
  );
}
