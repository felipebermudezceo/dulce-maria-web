import { useEffect, useState } from "react";
import { site } from "../data/content";

/**
 * Pantalla de bienvenida (splash).
 * Sale una sola vez por visita (sessionStorage) y dura ~2,4 s.
 * Se puede saltar con un toque o con cualquier tecla.
 */

const storageKey = "dm-splash-seen";
const SHOW_MS = 2400; // tiempo en pantalla antes de salir
const EXIT_MS = 700; // duración de la animación de salida

function alreadySeen() {
  try {
    return sessionStorage.getItem(storageKey) === "1";
  } catch {
    return false;
  }
}

function markSeen() {
  try {
    sessionStorage.setItem(storageKey, "1");
  } catch {
    // Sin almacenamiento: puede volver a salir al recargar.
  }
}

export function Splash() {
  const [stage, setStage] = useState(() => (alreadySeen() ? "done" : "show"));

  useEffect(() => {
    if (stage !== "show") return undefined;
    markSeen();
    document.body.classList.add("splash-open");
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => setStage("exit"), reduced ? 900 : SHOW_MS);
    const skip = () => setStage("exit");
    window.addEventListener("keydown", skip);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", skip);
    };
  }, [stage]);

  useEffect(() => {
    if (stage !== "exit") return undefined;
    const timer = window.setTimeout(() => setStage("done"), EXIT_MS);
    return () => window.clearTimeout(timer);
  }, [stage]);

  useEffect(() => {
    if (stage === "done") document.body.classList.remove("splash-open");
  }, [stage]);

  if (stage === "done") return null;

  return (
    <div
      className={`splash${stage === "exit" ? " is-leaving" : ""}`}
      onClick={() => setStage("exit")}
      role="presentation"
      aria-hidden="true"
    >
      <div className="splash-stage">
        <span className="splash-wave" />
        <span className="splash-wave" />
        <span className="splash-wave" />
        <img
          className="splash-logo"
          src={site.logo}
          alt=""
          width="300"
          height="300"
          decoding="async"
        />
      </div>
      <p className="splash-name">Dra. Dulce María</p>
      <p className="splash-tag">Ecografías en Bogotá</p>
      <span className="splash-bar" />
    </div>
  );
}
