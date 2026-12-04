const STEPS = [
  { t: "Elegí tus productos", d: "Tocá cualquier producto para ver el detalle y calcular cuánto te sale." },
  { t: "Escribinos", d: "Te armamos el mensaje de WhatsApp con el producto y la cantidad. Solo enviás." },
  { t: "Te lo llevamos", d: "Confirmamos precio y disponibilidad, y lo entregamos a tu domicilio." },
];

export default function HowToOrder() {
  return (
    <section className="wrap block" aria-labelledby="how-title">
      <div className="block-h">
        <h2 id="how-title">
          <span className="kicker">Así de fácil</span>
          Cómo <em>pedir</em>
        </h2>
      </div>
      <div className="steps">
        {STEPS.map((s, k) => (
          <div key={s.t} className="step-card">
            <b>0{k + 1}</b>
            <h3>{s.t}</h3>
            <p>{s.d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
