import { useEffect, useRef, useState } from "react";
import { PHONES, WA, catById } from "../data.js";
import { fmt, stepFor, unitLabel, waLink } from "../utils.js";
import { Tag } from "./ProductCard.jsx";
import { ChevronLeft, ChevronRight, CloseIcon, PhoneIcon, WhatsAppIcon } from "./Icons.jsx";

const DRAG_CLOSE_PX = 110;
const SWIPE_PX = 50;
const DESKTOP_PX = 760;
const QUICK = { libra: [1, 2, 5, 10], otro: [1, 2, 3, 5] };

export default function Sheet({ product: p, open, position, total, onPrev, onNext, onClose }) {
  const sheetRef = useRef(null);
  const grabRef = useRef(null);
  const imgWrapRef = useRef(null);
  const totalRef = useRef(null);

  const [qty, setQty] = useState(1);
  const [imgSrc, setImgSrc] = useState(null);
  const [imgVisible, setImgVisible] = useState(false);

  // Cambio de producto: reiniciar cantidad y hacer fundido de la imagen
  useEffect(() => {
    if (!p) return;
    setQty(1);
    if (p.img === imgSrc) return;
    setImgVisible(false);
    const t = setTimeout(() => setImgSrc(p.img), 120);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [p]);

  // Bloquear scroll del body + teclado
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      if (sheetRef.current) sheetRef.current.style.transform = "";
    };
  }, [open, onClose, onNext, onPrev]);

  // Gestos táctiles: deslizar foto (anterior/siguiente) y arrastrar hacia abajo para cerrar
  useEffect(() => {
    const sh = sheetRef.current;
    const grab = grabRef.current;
    const wrap = imgWrapRef.current;
    let x0 = null, y0 = null, dragY0 = null, dy = 0;

    const swipeStart = (e) => {
      x0 = e.touches[0].clientX;
      y0 = e.touches[0].clientY;
    };
    const swipeEnd = (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      const dyy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) > SWIPE_PX && Math.abs(dx) > Math.abs(dyy)) (dx < 0 ? onNext : onPrev)();
      x0 = null;
    };
    const dragStart = (e) => {
      if (sh.scrollTop > 0 && e.currentTarget !== grab) return;
      dragY0 = e.touches[0].clientY;
      sh.style.transition = "none";
    };
    const dragMove = (e) => {
      if (dragY0 === null) return;
      dy = Math.max(0, e.touches[0].clientY - dragY0);
      if (dy > 0 && window.innerWidth < DESKTOP_PX) sh.style.transform = `translateY(${dy}px)`;
    };
    const dragEnd = () => {
      if (dragY0 === null) return;
      sh.style.transition = "";
      if (dy > DRAG_CLOSE_PX) onClose();
      else sh.style.transform = "";
      dragY0 = null;
      dy = 0;
    };

    const opts = { passive: true };
    wrap.addEventListener("touchstart", swipeStart, opts);
    wrap.addEventListener("touchend", swipeEnd);
    [grab, wrap].forEach((el) => {
      el.addEventListener("touchstart", dragStart, opts);
      el.addEventListener("touchmove", dragMove, opts);
      el.addEventListener("touchend", dragEnd);
    });
    return () => {
      wrap.removeEventListener("touchstart", swipeStart);
      wrap.removeEventListener("touchend", swipeEnd);
      [grab, wrap].forEach((el) => {
        el.removeEventListener("touchstart", dragStart);
        el.removeEventListener("touchmove", dragMove);
        el.removeEventListener("touchend", dragEnd);
      });
    };
  }, [onNext, onPrev, onClose]);

  const step = p ? stepFor(p) : 1;
  const changeQty = (d) => {
    setQty((q) => Math.max(step, +(q + d * step).toFixed(1)));
    totalRef.current?.animate([{ transform: "scale(1.12)" }, { transform: "scale(1)" }], {
      duration: 220,
      easing: "ease-out",
    });
    navigator.vibrate?.(8);
  };

  const pickQty = (n) => {
    setQty(n);
    navigator.vibrate?.(8);
  };
  const quick = p?.unit === "libra" ? QUICK.libra : QUICK.otro;

  const unit = p ? unitLabel(p, qty) : "";
  const amount = p?.price ? fmt(+(p.price * qty).toFixed(2)) : "";
  const waMsg = !p
    ? ""
    : `¡Hola Distribuidora MAS! Me interesa: ${p.name}` +
      (p.price ? ` — ${fmt(qty)} ${unit} (aprox. L ${amount}).` : ". ¿Qué precio tiene?");
  const note =
    p?.note ||
    (p?.price === null
      ? "Precio según disponibilidad. Escribinos y te lo damos al momento."
      : "Precio al detalle · mayoreo puede variar.");

  return (
    <>
      <div className={`scrim${open ? " on" : ""}`} onClick={onClose} />
      <section
        ref={sheetRef}
        className={`sheet${open ? " on" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="sName"
        aria-hidden={!open}
      >
        <div className="grab" ref={grabRef} />
        <div className={`s-img${p?.fit === "c" ? " cover" : ""}`} ref={imgWrapRef}>
          {imgSrc && (
            <img
              src={imgSrc}
              alt={p?.name ?? ""}
              style={{ opacity: imgVisible ? 1 : 0 }}
              onLoad={() => setImgVisible(true)}
            />
          )}
          <button className="s-x" onClick={onClose} aria-label="Cerrar">
            <CloseIcon />
          </button>
          <span className="s-count">
            {position} / {total}
          </span>
          <div className="s-nav">
            <button onClick={onPrev} aria-label="Anterior">
              <ChevronLeft />
            </button>
            <button onClick={onNext} aria-label="Siguiente">
              <ChevronRight />
            </button>
          </div>
        </div>

        {p && (
          <div className="s-body">
            <div className="s-cat">
              {catById(p.cat).name}
              {p.nuevo && <Tag p={p} />}
            </div>
            <h3 id="sName">
              {p.name}
            </h3>
            <div className="s-price">
              {p.price === null ? (
                <b className="ask">Consultar precio</b>
              ) : (
                <>
                  <b>
                    <sup>L</sup>
                    {fmt(p.price)}
                  </b>
                  <span>/ {p.unit}</span>
                </>
              )}
            </div>
            <div className="s-note">{note}</div>

            {p.price !== null && (
              <div className="calc">
                <div className="calc-top">
                  <label>
                    ¿Cuánto necesitás?<small>Cálculo aproximado al detalle</small>
                  </label>
                  <div className="stepper">
                    <button onClick={() => changeQty(-1)} aria-label="Menos">
                      −
                    </button>
                    <output>
                      {fmt(qty)} {unit}
                    </output>
                    <button onClick={() => changeQty(1)} aria-label="Más">
                      +
                    </button>
                  </div>
                </div>
                <div className="quick" role="group" aria-label="Cantidades rápidas">
                  {quick.map((n) => (
                    <button key={n} className={qty === n ? "on" : ""} onClick={() => pickQty(n)}>
                      {n} {unitLabel(p, n)}
                    </button>
                  ))}
                </div>
                <div className="calc-total">
                  <span>Total estimado</span>
                  <b ref={totalRef}>L {amount}</b>
                </div>
              </div>
            )}
          </div>
        )}

        <div className="s-cta">
          <a className="btn btn-wa" href={waLink(WA, waMsg)} target="_blank" rel="noopener">
            <WhatsAppIcon />
            Consultar por WhatsApp
          </a>
          <a className="btn btn-k" href={`tel:${PHONES[0].tel}`} aria-label="Llamar">
            <PhoneIcon />
          </a>
        </div>
      </section>
    </>
  );
}
