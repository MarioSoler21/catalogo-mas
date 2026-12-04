import { PHONES } from "../data.js";
import { ArrowRight, PhoneIcon, WhatsAppIcon } from "./Icons.jsx";

const COLLAGE = [
  { cls: "c1", img: "carne-molida", alt: "Carne molida" },
  { cls: "c2", img: "alitas", alt: "Alitas de pollo" },
  { cls: "c3", img: "costilla-cubo", alt: "Costilla de cerdo" },
];

export default function Hero({ waHref, total, catCount, cheapest }) {
  return (
    <div className="wrap">
      <div className="topbar">
        <a className="brand" href="#" aria-label="Distribuidora MAS, inicio">
          <img src="/logo.png" alt="" width="44" height="44" />
          <div>
            <b>MAS</b>
            <small>Distribuidora</small>
          </div>
        </a>
        <a className="call" href={`tel:${PHONES[0].tel}`}>
          <PhoneIcon />
          {PHONES[0].label}
        </a>
      </div>

      <header className="hero">
        <div>
          <span className="eyebrow">
            <i />
            Entregas a domicilio
          </span>
          <h1>
            Carne fresca, <em>directo</em> a tu puerta<span className="dot">.</span>
          </h1>
          <p>
            Res, cerdo, pollo, embutidos y congelados a precio de distribuidora. Elegí, escribinos por
            WhatsApp y te lo llevamos.
          </p>
          <div className="hero-cta">
            <a className="btn btn-green" href="#catalogo">
              Ver productos
              <ArrowRight />
            </a>
            <a className="btn btn-line" href={waHref} target="_blank" rel="noopener">
              <WhatsAppIcon />
              Pedir por WhatsApp
            </a>
          </div>
          <div className="facts">
            <div>
              <b>{total}</b>productos
            </div>
            <div>
              <b>{catCount}</b>categorías
            </div>
            <div>
              <b>Mayoreo</b>y detalle
            </div>
          </div>
        </div>

        <div className="collage" aria-hidden="true">
          {COLLAGE.map((c) => (
            <figure key={c.cls} className={c.cls}>
              <img src={`/${c.img}.webp`} alt={c.alt} width="450" height="450" />
            </figure>
          ))}
          <div className="sticker">
            <div>
              <span>Desde</span>
              <b>L{cheapest}</b>
              <span>precio bajo</span>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
}
