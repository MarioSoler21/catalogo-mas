import { PHONES } from "../data.js";
import { GENERAL_WA } from "../utils.js";
import { PhoneIcon, WhatsAppIcon } from "./Icons.jsx";

export default function Hero({ total, catCount, cheapest }) {
  return (
    <header className="hero">
      <div className="wrap">
        <div className="topbar">
          <div className="brand">
            <img src="/logo.png" alt="Distribuidora MAS" width="56" height="56" />
            <div>
              <small>Distribuidora</small>
              <b>MAS S. de R.L.</b>
            </div>
          </div>
          <a className="call" href={`tel:${PHONES[0].tel}`} aria-label={`Llamar al ${PHONES[0].label}`}>
            <PhoneIcon />
            <span>{PHONES[0].label}</span>
          </a>
        </div>

        <div className="hero-main">
          <div>
            <span className="pill">
              <i />
              Entregas a domicilio
            </span>
            <h1>
              <span>Más</span> de todo,
              <br />a tu puerta.
            </h1>
            <p>Carnes de res y cerdo, pollo, embutidos, lácteos y congelados. Tocá el producto que te interesa y pedilo directo por WhatsApp.</p>
            <div className="hero-cta">
              <a className="btn btn-o" href={GENERAL_WA} target="_blank" rel="noopener">
                <WhatsAppIcon />
                Pedir por WhatsApp
              </a>
              <a className="btn btn-w" href="#catalogo">
                Ver productos
              </a>
            </div>
            <div className="stats">
              <div>
                <b>{total}</b>productos
              </div>
              <div>
                <b>L {cheapest}</b>desde
              </div>
              <div>
                <b>{catCount}</b>categorías
              </div>
            </div>
          </div>
          <div className="hero-logo" aria-hidden="true">
            <img src="/logo.png" alt="" width="360" height="360" />
          </div>
        </div>
      </div>
    </header>
  );
}
