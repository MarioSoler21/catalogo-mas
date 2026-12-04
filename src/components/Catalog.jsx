import { CATS } from "../data.js";
import { plural } from "../utils.js";
import ProductCard from "./ProductCard.jsx";

function Section({ id, catId, kicker, title, items, query }) {
  return (
    <section className="sec" id={id} data-cat={catId}>
      <div className="sec-h">
        <h2>
          <small>{kicker}</small>
          {title}
        </h2>
        <span>{plural(items.length, "producto", "productos")}</span>
      </div>
      <div className="grid">
        {items.map((p) => (
          <ProductCard key={p.i} p={p} query={query} />
        ))}
      </div>
    </section>
  );
}

export default function Catalog({ list, sort, query }) {
  if (!list.length) {
    return (
      <main>
        <div className="empty">
          <b>Nada por aquí</b>Probá con otra palabra o escribinos por WhatsApp.
        </div>
      </main>
    );
  }

  if (sort === "asc") {
    return (
      <main>
        <Section kicker="Ordenado" title="Menor precio" items={list} query={query} />
      </main>
    );
  }

  return (
    <main>
      {CATS.map((c) => {
        const items = list.filter((p) => p.cat === c.id);
        if (!items.length) return null;
        return (
          <Section key={c.id} id={`s-${c.id}`} catId={c.id} kicker={c.kicker} title={c.name} items={items} query={query} />
        );
      })}
    </main>
  );
}
