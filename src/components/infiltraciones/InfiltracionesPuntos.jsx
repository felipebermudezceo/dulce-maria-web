import { useEffect, useRef, useState } from "react";
import { infiltracionesPuntos, infiltracionesPuntosSection } from "../../data/infiltraciones";
import { Reveal } from "../Reveal";

const LOCK_PX = 22; // distancia para "encontrar" el punto
const HEAT_PX = 150; // a partir de aquí el punto empieza a brillar

function Syringe() {
  // La punta de la aguja está en (0, 0) del SVG.
  return (
    <svg viewBox="-4 -4 150 46" width="150" height="46" aria-hidden="true">
      <line x1="0" y1="21" x2="38" y2="21" stroke="#8aa3ab" strokeWidth="1.6" strokeLinecap="round" />
      <rect x="38" y="17" width="8" height="8" rx="1.5" fill="#1bb4c4" />
      <rect x="46" y="11" width="66" height="20" rx="4" fill="rgba(255,255,255,0.92)" stroke="#0f3a48" strokeWidth="1.6" />
      <rect className="syr-liquid" x="48" y="13" width="44" height="16" rx="2.5" fill="#e9f7f9" />
      <g stroke="#0f3a48" strokeWidth="1" opacity="0.5">
        <line x1="58" y1="11" x2="58" y2="17" /><line x1="68" y1="11" x2="68" y2="17" />
        <line x1="78" y1="11" x2="78" y2="17" /><line x1="88" y1="11" x2="88" y2="17" />
      </g>
      <rect className="syr-plunger" x="92" y="14" width="4" height="14" rx="1" fill="#0f3a48" />
      <rect className="syr-plunger" x="96" y="19.5" width="30" height="3" fill="#0f3a48" />
      <rect className="syr-plunger" x="126" y="10" width="5" height="22" rx="1.5" fill="#0f3a48" />
      <rect x="112" y="8" width="4" height="26" rx="1.5" fill="#0f3a48" />
    </svg>
  );
}

export function InfiltracionesPuntos() {
  const stageRef = useRef(null);
  const [pos, setPos] = useState(null); // {x, y} en px dentro del escenario
  const [heat, setHeat] = useState({}); // id -> 0..1
  const [found, setFound] = useState([]);
  const [active, setActive] = useState(null);
  const [injecting, setInjecting] = useState(false);
  const [coarse, setCoarse] = useState(false);

  useEffect(() => {
    setCoarse(window.matchMedia("(hover: none), (pointer: coarse)").matches);
  }, []);

  const measure = (clientX, clientY) => {
    const rect = stageRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const next = {};
    let hit = null;
    for (const p of infiltracionesPuntos) {
      const d = Math.hypot(x - (p.x / 100) * rect.width, y - (p.y / 100) * rect.height);
      next[p.id] = Math.max(0, 1 - d / HEAT_PX);
      if (d < LOCK_PX && (!hit || d < hit.d)) hit = { p, d };
    }
    return { x, y, next, hit, rect };
  };

  const lock = (p, rect) => {
    setPos({ x: (p.x / 100) * rect.width, y: (p.y / 100) * rect.height });
    if (active !== p.id) {
      setActive(p.id);
      setInjecting(false);
      requestAnimationFrame(() => setInjecting(true));
    }
    setFound((f) => (f.includes(p.id) ? f : [...f, p.id]));
  };

  const onMove = (e) => {
    if (!stageRef.current) return;
    const { x, y, next, hit, rect } = measure(e.clientX, e.clientY);
    setHeat(next);
    if (hit) lock(hit.p, rect);
    else {
      setPos({ x, y });
      if (e.pointerType === "mouse") setActive(null);
    }
  };

  const onLeave = (e) => {
    if (e.pointerType !== "mouse") return;
    setPos(null);
    setHeat({});
    setActive(null);
  };

  const choose = (p) => {
    const rect = stageRef.current.getBoundingClientRect();
    setHeat(Object.fromEntries(infiltracionesPuntos.map((q) => [q.id, q.id === p.id ? 1 : 0])));
    lock(p, rect);
  };

  const current = infiltracionesPuntos.find((p) => p.id === active);
  const maxHeat = Math.max(0, ...Object.values(heat));
  const hint = current
    ? "¡Punto correcto!"
    : maxHeat > 0.75
    ? "Muy cerca…"
    : maxHeat > 0.4
    ? "Te estás acercando"
    : pos
    ? "Busca alrededor de la rótula"
    : coarse
    ? "Toca la rodilla"
    : "Pasa el mouse por la rodilla";
  const flip = pos && stageRef.current ? pos.x > stageRef.current.clientWidth / 2 : false;

  return (
    <Reveal as="section" className="section infil-puntos" id="puntos">
      <div className="wrap">
        <header className="course-section-head">
          <p className="eyebrow">{infiltracionesPuntosSection.eyebrow}</p>
          <h2>{infiltracionesPuntosSection.title}</h2>
          <p className="lead">
            {coarse ? infiltracionesPuntosSection.touchLead : infiltracionesPuntosSection.lead}
          </p>
        </header>

        <div className="puntos-layout">
          <div className={`puntos-stage${pos ? " has-cursor" : ""}`}>
          <div
            ref={stageRef}
            className="puntos-canvas"
            onPointerMove={onMove}
            onPointerDown={onMove}
            onPointerLeave={onLeave}
          >
            <img src={infiltracionesPuntosSection.image} alt="Rodilla vista de frente" draggable="false" />
            {infiltracionesPuntos.map((p) => {
              const h = heat[p.id] ?? 0;
              const isFound = found.includes(p.id);
              return (
                <button
                  key={p.id}
                  type="button"
                  className={`puntos-target${active === p.id ? " is-active" : ""}${isFound ? " is-found" : ""}`}
                  style={{ left: `${p.x}%`, top: `${p.y}%`, "--heat": h }}
                  aria-label={p.name}
                  onClick={() => choose(p)}
                >
                  <span />
                </button>
              );
            })}
            {pos && (
              <div
                className={`puntos-syringe${flip ? " is-flip" : ""}${current && injecting ? " is-injecting" : ""}`}
                style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}
              >
                <div className="puntos-syringe-rot">
                  <Syringe />
                </div>
              </div>
            )}
          </div>
            <p className={`puntos-hint${current ? " is-ok" : ""}`} aria-live="polite">
              {hint}
            </p>
          </div>

          <aside className="puntos-panel">
            <p className="puntos-count">
              <strong>{found.length}</strong> de {infiltracionesPuntos.length} puntos encontrados
            </p>
            <ul className="puntos-list">
              {infiltracionesPuntos.map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    className={`${active === p.id ? "is-active" : ""}${found.includes(p.id) ? " is-found" : ""}`}
                    onClick={() => choose(p)}
                  >
                    <i aria-hidden="true">{found.includes(p.id) ? "✓" : ""}</i>
                    {found.includes(p.id) ? p.name : "Punto oculto"}
                  </button>
                </li>
              ))}
            </ul>
            <div className="puntos-info" key={current?.id ?? "none"}>
              {current ? (
                <>
                  <h3>{current.name}</h3>
                  <p>{current.text}</p>
                </>
              ) : (
                <p className="puntos-empty">
                  Encuentra un punto para ver cómo se realiza la infiltración en esa zona.
                </p>
              )}
            </div>
            <p className="puntos-note">{infiltracionesPuntosSection.note}</p>
          </aside>
        </div>
      </div>
    </Reveal>
  );
}
