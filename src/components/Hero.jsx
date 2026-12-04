import { MenuIcon, WhatsAppIcon } from "./Icons.jsx";

export default function Hero({ heroRef, waHref, total, catCount, cheapest }) {
  return (
    <header className="hero" ref={heroRef}>
      <div className="hero-top">
        <div className="brand">
          <img src="/logo.png" alt="Logo Distribuidora MAS" width="52" height="52" />
          <div>
            <small>Distribuidora</small>
            <b>MAS S. de R.L.</b>
          </div>
        </div>
        <span className="pill">
          <i />
          Entregas a domicilio
        </span>
      </div>
      <h1 className="cond">
        Más
        <br />
        <span>
          de{" "}
          <span style={{ whiteSpace: "nowrap" }}>
            todo<span className="plus">+</span>
          </span>
        </span>
      </h1>
      <p>
        Carnes de res y cerdo, pollo, embutidos, lácteos y congelados. Tocá cualquier producto para ver
        el detalle.
      </p>
      <div className="hero-cta">
        <a className="btn btn-o" href="#catalogo">
          <MenuIcon />
          Ver catálogo
        </a>
        <a className="btn btn-g" href={waHref} target="_blank" rel="noopener">
          <WhatsAppIcon />
          WhatsApp
        </a>
      </div>
      <div className="stats">
        <div>
          <b>{total}</b>productos
        </div>
        <div>
          <b>{catCount}</b>categorías
        </div>
        <div>
          <b>L {cheapest}</b>desde
        </div>
      </div>
    </header>
  );
}
