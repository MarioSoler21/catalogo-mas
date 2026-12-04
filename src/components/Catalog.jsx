import { CATS } from "../data.js";
import { plural } from "../utils.js";
import ProductCard from "./ProductCard.jsx";

function Section({ id, catId, num, kicker, title, items, startIndex, query, onOpen }) {
  return (
    <section className="sec" id={id} data-cat={catId}>
      <div className="sec-h">
        <h2>
          <span className="kicker">{kicker}</span>
          {num && <span className="num">{num}</span>}
          {title}
        </h2>
        <span>{plural(items.length, "producto", "productos")}</span>
      </div>
      <div className="grid">
        {items.map((p, k) => (
          <ProductCard key={p.i} p={p} index={startIndex + k} query={query} onOpen={onOpen} />
        ))}
      </div>
    </section>
  );
}

export default function Catalog({ list, sort, query, onOpen }) {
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
        <Section kicker="Ordenado" title="Menor precio" items={list} startIndex={0} query={query} onOpen={onOpen} />
      </main>
    );
  }

  let offset = 0;
  return (
    <main>
      {CATS.map((c, n) => {
        const items = list.filter((p) => p.cat === c.id);
        if (!items.length) return null;
        const start = offset;
        offset += items.length;
        return (
          <Section
            key={c.id}
            id={`s-${c.id}`}
            catId={c.id}
            num={`0${n + 1}`}
            kicker={c.kicker}
            title={c.name}
            items={items}
            startIndex={start}
            query={query}
            onOpen={onOpen}
          />
        );
      })}
    </main>
  );
}
