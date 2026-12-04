import { GENERAL_WA } from "../utils.js";
import { ArrowUp, WhatsAppIcon } from "./Icons.jsx";

export default function Fab({ showTop }) {
  return (
    <div className="fab">
      <button
        className={`top${showTop ? " on" : ""}`}
        aria-label="Volver arriba"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <ArrowUp />
      </button>
      <a className="wa" href={GENERAL_WA} target="_blank" rel="noopener" aria-label="Escribir por WhatsApp">
        <WhatsAppIcon />
      </a>
    </div>
  );
}
