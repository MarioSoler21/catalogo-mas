import { CHEAPEST } from "../data.js";
import { fmt, norm, productWa } from "../utils.js";
import { WhatsAppIcon } from "./Icons.jsx";

function Highlight({ text, query }) {
  if (!query) return text;
  const k = norm(text).indexOf(norm(query));
  if (k < 0) return text;
  return (
    <>
      {text.slice(0, k)}
      <mark>{text.slice(k, k + query.length)}</mark>
      {text.slice(k + query.length)}
    </>
  );
}

function Tag({ p }) {
  if (p.nuevo) return <span className="tag o">Nuevo</span>;
  if (p.price === null) return null;
  if (p.price === CHEAPEST) return <span className="tag o">Más barato</span>;
  if (p.unit !== "libra") return <span className="tag">Por {p.unit}</span>;
  return null;
}

// Toda la tarjeta abre WhatsApp con el mensaje del producto
export default function ProductCard({ p, query }) {
  return (
    <a className="card" href={productWa(p)} target="_blank" rel="noopener" aria-label={`Pedir ${p.name} por WhatsApp`}>
      <div className={`ph ${p.fit}`}>
        <Tag p={p} />
        <img src={p.img} alt="" loading="lazy" decoding="async" width="450" height="450" />
      </div>
      <div className="info">
        <h3>
          <Highlight text={p.name} query={query} />
        </h3>
        {p.price === null ? (
          <div className="price ask">Consultar precio</div>
        ) : (
          <div className="price">
            <b>L {fmt(p.price)}</b>
            <span>/ {p.unit}</span>
          </div>
        )}
        <span className="order">
          <WhatsAppIcon />
          Pedir
        </span>
      </div>
    </a>
  );
}
