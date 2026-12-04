import { PHONES } from "../data.js";
import { WhatsAppIcon } from "./Icons.jsx";

export default function Footer({ waHref }) {
  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <div>
            <h2>
              ¿Listo para <em>pedir?</em>
            </h2>
            <p className="lead">Escribinos o llamanos. Te confirmamos precio, disponibilidad y la hora de entrega.</p>
            <a className="btn btn-wa" href={waHref} target="_blank" rel="noopener">
              <WhatsAppIcon />
              Escribir por WhatsApp
            </a>
          </div>
          <div className="phones">
            {PHONES.map((ph) => (
              <a key={ph.tel} href={`tel:${ph.tel}`}>
                <span>{ph.label}</span>
                <small>Llamar</small>
              </a>
            ))}
          </div>
        </div>

        <div className="foot-bottom">
          <div className="foot-brand">
            <img src="/logo.png" alt="" width="52" height="52" loading="lazy" />
            <b>Distribuidora MAS S. de R.L.</b>
          </div>
          <p className="legal">
            Algunos precios al detalle varían cuando es mayoreo. Distribuidora MAS S. de R.L. se reserva el
            derecho de modificar productos o precios sin previo aviso.
          </p>
          <p className="verse">
            “Bienaventurada la nación cuyo Dios es Jehová.”<small>Salmo 33:12</small>
          </p>
        </div>
      </div>
    </footer>
  );
}
