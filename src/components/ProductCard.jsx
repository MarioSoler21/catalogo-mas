import { useEffect, useRef, useState } from "react";
import { CHEAPEST } from "../data.js";
import { fmt, norm } from "../utils.js";

function Highlight({ text, query }) {
  if (!query) return text;
  const k = norm(text).indexOf(norm(query));
  if (k < 0) return text;
  return (
    <>
      {text.slice(0, k)}
      <span className="hl">{text.slice(k, k + query.length)}</span>
      {text.slice(k + query.length)}
    </>
  );
}

function Tag({ p }) {
  if (p.price === null) return null;
  if (p.price === CHEAPEST) return <span className="tag o">Más barato</span>;
  if (p.unit !== "libra") return <span className="tag">Por {p.unit}</span>;
  return null;
}

export default function ProductCard({ p, index, query, onOpen }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  // Animación de entrada al aparecer en pantalla
  useEffect(() => {
    const el = ref.current;
    let timer;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        timer = setTimeout(() => setShown(true), (index % 2) * 70);
        io.disconnect();
      },
      { rootMargin: "0px 0px -6% 0px" }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(timer);
    };
  }, [index]);

  return (
    <button ref={ref} className={`card${shown ? " in" : ""}`} aria-label={p.name} onClick={() => onOpen(p.i)}>
      <Tag p={p} />
      <div className="ph">
        <img src={p.img} alt={p.name} loading="lazy" decoding="async" width="450" height="450" />
      </div>
      <div className="info">
        <h3>
          <Highlight text={p.name} query={query} />
        </h3>
        {p.price === null ? (
          <div className="price ask">
            <b>Consultar precio</b>
          </div>
        ) : (
          <div className="price">
            <b>
              <sup>L</sup>
              {fmt(p.price)}
            </b>
            <span>/ {p.unit}</span>
          </div>
        )}
      </div>
    </button>
  );
}
