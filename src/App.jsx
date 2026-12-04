import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CATS, CHEAPEST, PRODUCTS, WA, catById } from "./data.js";
import { fmt, norm, waLink } from "./utils.js";
import Hero from "./components/Hero.jsx";
import Ticker from "./components/Ticker.jsx";
import CategoryTiles from "./components/CategoryTiles.jsx";
import HowToOrder from "./components/HowToOrder.jsx";
import CatalogNav from "./components/CatalogNav.jsx";
import Catalog from "./components/Catalog.jsx";
import Footer from "./components/Footer.jsx";
import Fab from "./components/Fab.jsx";
import Sheet from "./components/Sheet.jsx";

const GENERAL_WA = waLink(WA, "¡Hola Distribuidora MAS! Vi el catálogo y quiero hacer una consulta.");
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
  const [cur, setCur] = useState(null);
  const [open, setOpen] = useState(false);

  // Posición donde empieza el catálogo (justo antes de la barra de búsqueda)
  const catalogTop = () => {
    const a = anchorRef.current;
    return a ? a.offsetTop + a.offsetHeight : 0;
  };

  // ---------- Filtrado ----------
  const visible = useMemo(() => {
    const q = norm(query.trim());
    return PRODUCTS.filter((p) => !q || norm(`${p.name} ${catById(p.cat).name}`).includes(q));
  }, [query]);

  const list = useMemo(() => {
    const l = visible.filter((p) => cat === "all" || p.cat === cat);
    if (sort === "asc") return [...l].sort((a, b) => (a.price ?? 1e9) - (b.price ?? 1e9));
    // Orden por categoría (igual que las secciones renderizadas)
    return CATS.flatMap((c) => l.filter((p) => p.cat === c.id));
  }, [visible, cat, sort]);

  const order = useMemo(() => list.map((p) => p.i), [list]);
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

  // ---------- Chips ----------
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

  // ---------- Scroll: botón "arriba" + scroll spy ----------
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

  // ---------- Hoja de detalle ----------
  const openSheet = (i) => {
    setCur(i);
    setOpen(true);
    window.history.pushState({ sheet: 1 }, "");
  };

  const closeSheet = useCallback(() => {
    setOpen(false);
    if (window.history.state?.sheet) window.history.back();
  }, []);

  useEffect(() => {
    const onPop = () => setOpen(false);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const go = useCallback(
    (d) => {
      setCur((c) => {
        const k = order.indexOf(c);
        return order[(k + d + order.length) % order.length];
      });
    },
    [order]
  );
  const prev = useCallback(() => go(-1), [go]);
  const next = useCallback(() => go(1), [go]);

  return (
    <>
      <Hero waHref={GENERAL_WA} total={PRODUCTS.length} catCount={CATS.length} cheapest={fmt(CHEAPEST)} />
      <Ticker />
      <CategoryTiles onPick={onChip} />
      <div className="anchor" id="catalogo" ref={anchorRef} />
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
      <Catalog list={list} sort={sort} query={query.trim()} onOpen={openSheet} />
      <HowToOrder />
      <Footer waHref={GENERAL_WA} />
      <Fab showTop={showTop} waHref={GENERAL_WA} />
      <Sheet
        product={cur === null ? null : PRODUCTS[cur]}
        open={open}
        position={order.indexOf(cur) + 1}
        total={order.length}
        onPrev={prev}
        onNext={next}
        onClose={closeSheet}
      />
    </>
  );
}
