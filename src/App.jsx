import { useEffect, useMemo, useRef, useState } from "react";
import { CATS, CHEAPEST, PRODUCTS, catById } from "./data.js";
import { fmt, norm } from "./utils.js";
import Hero from "./components/Hero.jsx";
import CatalogNav from "./components/CatalogNav.jsx";
import Catalog from "./components/Catalog.jsx";
import Footer from "./components/Footer.jsx";
import Fab from "./components/Fab.jsx";

const SEARCH_DEBOUNCE_MS = 90;
const SPY_OFFSET_PX = 190;
const SHOW_TOP_AFTER_PX = 900;

export default function App() {
  const anchorRef = useRef(null);
  const inputRef = useRef(null);

  const [input, setInput] = useState("");
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("all");
  const [sort, setSort] = useState("cat");
  const [spy, setSpy] = useState("all");
  const [showTop, setShowTop] = useState(false);

  // Posición donde empieza el catálogo (la barra de búsqueda)
  const catalogTop = () => anchorRef.current?.offsetTop ?? 0;

  // ---------- Filtrado ----------
  const visible = useMemo(() => {
    const q = norm(query.trim());
    return PRODUCTS.filter((p) => !q || norm(`${p.name} ${catById(p.cat).name}`).includes(q));
  }, [query]);

  const list = useMemo(() => {
    const l = visible.filter((p) => cat === "all" || p.cat === cat);
    if (sort === "asc") return [...l].sort((a, b) => (a.price ?? 1e9) - (b.price ?? 1e9));
    return l;
  }, [visible, cat, sort]);

  const spyMode = sort === "cat" && cat === "all";
  const activeChip = spyMode ? spy : cat;

  // ---------- Búsqueda (con debounce) ----------
  useEffect(() => {
    const t = setTimeout(() => setQuery(input), SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(t);
  }, [input]);

  const firstQuery = useRef(true);
  useEffect(() => {
    if (firstQuery.current) {
      firstQuery.current = false;
      return;
    }
    const top = catalogTop();
    if (window.scrollY > top) window.scrollTo({ top });
  }, [query]);

  const clearSearch = () => {
    setInput("");
    setQuery("");
    inputRef.current?.focus();
  };

  // ---------- Chips de categoría ----------
  const onChip = (id) => {
    if (sort === "cat" && id !== "all" && !query) {
      // Modo scroll: saltar a la sección
      setCat("all");
      document.getElementById(`s-${id}`)?.scrollIntoView({ behavior: "smooth" });
      setSpy(id);
      return;
    }
    setCat(id);
    window.scrollTo({ top: catalogTop(), behavior: "smooth" });
  };

  // ---------- Scroll: botón "arriba" + chip activo según la sección visible ----------
  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > SHOW_TOP_AFTER_PX);
      if (!spyMode) return;
      let current = "all";
      document.querySelectorAll(".sec[data-cat]").forEach((s) => {
        if (s.getBoundingClientRect().top < SPY_OFFSET_PX) current = s.dataset.cat;
      });
      setSpy(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [spyMode]);

  return (
    <>
      <Hero total={PRODUCTS.length} catCount={CATS.length} cheapest={fmt(CHEAPEST)} />
      <div id="catalogo" ref={anchorRef} />
      <CatalogNav
        input={input}
        onInput={setInput}
        onClear={clearSearch}
        inputRef={inputRef}
        visible={visible}
        query={query}
        activeChip={activeChip}
        onChip={onChip}
        resultCount={list.length}
        sort={sort}
        onSort={setSort}
      />
      <Catalog list={list} sort={sort} query={query.trim()} />
      <Footer />
      <Fab showTop={showTop} />
    </>
  );
}
