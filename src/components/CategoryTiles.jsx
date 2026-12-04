import { CATS, PRODUCTS, countByCat } from "../data.js";
import { plural } from "../utils.js";
import { ArrowRight } from "./Icons.jsx";

const fitOf = (img) => PRODUCTS.find((p) => p.img === `/${img}.webp`)?.fit ?? "c";

export default function CategoryTiles({ onPick }) {
  return (
    <section className="wrap block" aria-labelledby="cats-title">
      <div className="block-h">
        <h2 id="cats-title">
          <span className="kicker">Nuestro catálogo</span>
          ¿Qué vas a <em>cocinar</em> hoy?
        </h2>
      </div>
      <div className="tiles">
        {CATS.map((c) => (
          <button key={c.id} className={`tile ${fitOf(c.cover)}`} onClick={() => onPick(c.id)}>
            <img src={`/${c.cover}.webp`} alt="" loading="lazy" width="450" height="450" />
            <div className="tile-body">
              <small>{c.kicker}</small>
              <b>{c.name}</b>
              <div className="tile-foot">
                {plural(countByCat(c.id), "producto", "productos")}
                <ArrowRight />
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
