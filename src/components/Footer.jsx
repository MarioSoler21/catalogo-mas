import { PHONES } from "../data.js";

export default function Footer() {
  return (
    <footer>
      <img src="/logo.png" alt="" width="96" height="96" loading="lazy" />
      <h2 className="cond">
        Entregas
        <br />
        <span>a domicilio</span>
      </h2>
      <div className="phones">
        {PHONES.map((ph) => (
          <a key={ph.tel} href={`tel:${ph.tel}`}>
            <span>{ph.label}</span>
            <small>Llamar</small>
          </a>
        ))}
      </div>
      <p className="legal">
        Algunos precios al detalle varían cuando es mayoreo. Distribuidora MAS S. de R.L. se reserva el
        derecho de modificar productos o precios sin previo aviso.
      </p>
      <p className="verse">
        “Bienaventurada la nación cuyo Dios es Jehová.”<small>Salmo 33:12</small>
      </p>
    </footer>
  );
}
