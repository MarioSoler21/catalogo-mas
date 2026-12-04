import { useEffect, useRef } from "react";
import { CATS } from "../data.js";
import { plural } from "../utils.js";
import { CloseIcon, SearchIcon } from "./Icons.jsx";

const SORTS = [
  { id: "cat", label: "Catálogo" },
  { id: "asc", label: "Menor precio" },
];

export default function CatalogNav({
  input,
  onInput,
  onClear,
  inputRef,
  visible,
  query,
  activeChip,
  onChip,
  resultCount,
  sort,
  onSort,
}) {
  const chipsRef = useRef(null);

  const counts = Object.fromEntries(CATS.map((c) => [c.id, 0]));
  visible.forEach((p) => counts[p.cat]++);
  const cats = CATS.filter((c) => !query || counts[c.id]);

  // Mantener el chip activo visible en la barra horizontal
  useEffect(() => {
    const on = chipsRef.current?.querySelector(`.chip[data-cat="${activeChip}"]`);
    on?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }, [activeChip]);

  return (
    <nav className="nav" aria-label="Categorías">
      <div className="nav-in">
      <div className={`search${input ? " has" : ""}`}>
        <SearchIcon />
        <input
          ref={inputRef}
          type="search"
          value={input}
          onChange={(e) => onInput(e.target.value)}
          placeholder="Buscar: pollo, costilla, papas…"
          autoComplete="off"
          enterKeyHint="search"
          aria-label="Buscar productos"
        />
        <button className="clear" onClick={onClear} aria-label="Limpiar búsqueda">
          <CloseIcon size={16} />
        </button>
      </div>

      <div className="chips" ref={chipsRef}>
        <button
          className={`chip${activeChip === "all" ? " on" : ""}`}
          data-cat="all"
          onClick={() => onChip("all")}
        >
          Todo <em>{visible.length}</em>
        </button>
        {cats.map((c) => (
          <button
            key={c.id}
            className={`chip${activeChip === c.id ? " on" : ""}`}
            data-cat={c.id}
            onClick={() => onChip(c.id)}
          >
            {c.name} <em>{counts[c.id]}</em>
          </button>
        ))}
      </div>

      <div className="toolbar">
        <span>{plural(resultCount, "producto", "productos")}</span>
        <div className="seg" role="group" aria-label="Ordenar">
          {SORTS.map((s) => (
            <button key={s.id} className={sort === s.id ? "on" : ""} onClick={() => onSort(s.id)}>
              {s.label}
            </button>
          ))}
        </div>
      </div>
      </div>
    </nav>
  );
}
