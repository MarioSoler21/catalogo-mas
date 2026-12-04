import { PHONES } from "../data.js";
import { GENERAL_WA } from "../utils.js";
import { WhatsAppIcon } from "./Icons.jsx";

export default function Footer() {
  return (
    <footer>
      <div className="wrap foot">
        <img src="/logo.png" alt="Distribuidora MAS" width="110" height="110" loading="lazy" />
        <h2>
          Entregas <span>a domicilio</span>
        </h2>
        <a className="btn btn-o" href={GENERAL_WA} target="_blank" rel="noopener">
          <WhatsAppIcon />
          Escribir por WhatsApp
        </a>
        <div className="phones">
          {PHONES.map((ph) => (
            <a key={ph.tel} href={`tel:${ph.tel}`}>
              <span>{ph.label}</span>
              <small>Llamar</small>
            </a>
          ))}
        </div>
        <p className="legal">
          Algunos precios al detalle varían cuando es mayoreo. Distribuidora MAS S. de R.L. se reserva el derecho
          de modificar productos o precios sin previo aviso.
        </p>
        <p className="verse">
          “Bienaventurada la nación cuyo Dios es Jehová.”<small>Salmo 33:12</small>
        </p>
      </div>
    </footer>
  );
}
