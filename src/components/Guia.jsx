import { useRef, useState } from "react";
import { guiaSection, bodies, organInfo, pregnancy } from "../data/guia";
import { whatsappUrl } from "../lib/whatsapp";
import { BookingButton } from "./BookingButton";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { Reveal } from "./Reveal";

function BookActions({ message, label }) {
  return (
    <div className="guia-actions">
      <BookingButton className="study-btn study-btn-online" label="Agendar" iconSize={16} />
      <a
        className="study-btn study-btn-wa"
        href={whatsappUrl(message)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Agendar por WhatsApp: ${label}`}
      >
        <WhatsAppIcon size={18} />
      </a>
    </div>
  );
}

function BodyExplorer() {
  const [sex, setSex] = useState("mujer");
  const [active, setActive] = useState(null);
  const stageRef = useRef(null);
  const body = bodies[sex];
  const info = active ? organInfo(active) : null;

  // Inclina la figura según la posición del mouse (efecto 3D).
  function tilt(event) {
    const el = stageRef.current;
    if (!el || event.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const x = (event.clientX - r.left) / r.width - 0.5;
    const y = (event.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--ry", `${x * 14}deg`);
    el.style.setProperty("--rx", `${-y * 8}deg`);
  }
  function resetTilt() {
    stageRef.current?.style.setProperty("--ry", "0deg");
    stageRef.current?.style.setProperty("--rx", "0deg");
  }

  function changeSex(next) {
    setSex(next);
    setActive(null);
  }

  return (
    <div className="guia-body">
      <div className="guia-stage-col">
        <div className="guia-switch" role="group" aria-label="Elige el cuerpo">
          {["mujer", "hombre"].map((key) => (
            <button
              key={key}
              type="button"
              className={sex === key ? "is-on" : ""}
              aria-pressed={sex === key}
              onClick={() => changeSex(key)}
            >
              {key === "mujer" ? guiaSection.woman : guiaSection.man}
            </button>
          ))}
        </div>

        <div
          className="guia-stage"
          ref={stageRef}
          onPointerMove={tilt}
          onPointerLeave={resetTilt}
        >
          <div className="guia-figure">
            <img key={body.image} src={body.image} alt={body.alt} width="446" height="720" loading="lazy" />
            {body.points.map((point) => {
              const organ = organInfo(point.id);
              return (
                <button
                  key={point.id}
                  type="button"
                  className={`guia-dot${active === point.id ? " is-active" : ""}`}
                  style={{ left: `${point.x}%`, top: `${point.y}%` }}
                  onMouseEnter={() => setActive(point.id)}
                  onFocus={() => setActive(point.id)}
                  onClick={() => setActive(point.id)}
                  aria-label={organ.label}
                >
                  <span className="guia-dot-label">{organ.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="guia-panel" aria-live="polite">
        {info ? (
          <div className="guia-card" key={info.id}>
            <p className="guia-card-organ">{info.label}</p>
            <h3>{info.study}</h3>
            <p className="guia-card-detail">{info.detail}</p>
            <BookActions message={info.message} label={info.study} />
          </div>
        ) : (
          <div className="guia-card guia-card-empty">
            <p className="guia-card-organ">{guiaSection.hint}</p>
            <h3>Toca un órgano para ver tu ecografía</h3>
          </div>
        )}

        <ul className="guia-chips">
          {body.points.map((point) => (
            <li key={point.id}>
              <button
                type="button"
                className={active === point.id ? "is-on" : ""}
                onClick={() => setActive(point.id)}
              >
                {organInfo(point.id).label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function PregnancyGuide() {
  const { minWeek, maxWeek } = pregnancy;
  const [week, setWeek] = useState(pregnancy.defaultWeek);
  const span = maxWeek - minWeek;
  const pos = (w) => ((w - minWeek) / span) * 100;
  const current = pregnancy.studies.filter((s) => week >= s.from && week <= s.to);
  const trimester = pregnancy.trimesters.find((t) => week >= t.from && week <= t.to);

  return (
    <div className="guia-preg">
      <p className="guia-preg-lead">{pregnancy.lead}</p>

      <div className="guia-week">
        <span className="guia-week-num">
          {pregnancy.weekLabel} <strong>{week}</strong>
        </span>
        <span className="guia-week-tri">{trimester?.label}</span>
      </div>

      <div className="guia-track">
        <div className="guia-tri-band">
          {pregnancy.trimesters.map((t) => (
            <span
              key={t.label}
              style={{ left: `${pos(t.from)}%`, width: `${pos(t.to) - pos(t.from)}%` }}
            >
              {t.label}
            </span>
          ))}
        </div>
        <input
          type="range"
          min={minWeek}
          max={maxWeek}
          value={week}
          onChange={(e) => setWeek(Number(e.target.value))}
          aria-label="Semanas de embarazo"
          style={{ "--fill": `${pos(week)}%` }}
        />
        <div className="guia-bars">
          {pregnancy.studies.map((s) => {
            const on = week >= s.from && week <= s.to;
            return (
              <div key={s.id} className={`guia-bar${on ? " is-on" : ""}`}>
                <span className="guia-bar-name">{s.title}</span>
                <span className="guia-bar-rail">
                  <span
                    className="guia-bar-fill"
                    style={{ left: `${pos(s.from)}%`, width: `${Math.max(pos(s.to) - pos(s.from), 2.5)}%` }}
                  />
                  <span className="guia-bar-now" style={{ left: `${pos(week)}%` }} />
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="guia-preg-cards" aria-live="polite">
        {current.length ? (
          current.map((s) => (
            <div className="guia-card" key={s.id}>
              <p className="guia-card-organ">{s.weeks}</p>
              <h3>{s.title}</h3>
              <p className="guia-card-detail">{s.detail}</p>
              <BookActions message={s.message} label={s.title} />
            </div>
          ))
        ) : (
          <div className="guia-card guia-card-empty">
            <h3>Escríbenos y te orientamos</h3>
          </div>
        )}
      </div>
    </div>
  );
}

export function Guia() {
  const [tab, setTab] = useState("cuerpo");

  return (
    <Reveal as="section" className="section guia" id="guia">
      <div className="wrap">
        <header className="guia-head">
          <p className="eyebrow">{guiaSection.eyebrow}</p>
          <h2>{guiaSection.title}</h2>
          <p className="lead">{tab === "cuerpo" ? guiaSection.lead : pregnancy.title}</p>
          <div className="guia-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={tab === "cuerpo"}
              className={tab === "cuerpo" ? "is-on" : ""}
              onClick={() => setTab("cuerpo")}
            >
              {guiaSection.bodyTab}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "embarazo"}
              className={tab === "embarazo" ? "is-on" : ""}
              onClick={() => setTab("embarazo")}
            >
              {guiaSection.pregnancyTab}
            </button>
          </div>
        </header>

        {tab === "cuerpo" ? <BodyExplorer /> : <PregnancyGuide />}

        <p className="guia-note">{guiaSection.note}</p>
      </div>
    </Reveal>
  );
}
