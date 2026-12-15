import { useState } from "react";
import { preciosSection, priceGroups, formatCop, nextYearPrices } from "../data/precios";
import { whatsappUrl } from "../lib/whatsapp";
import { BookingButton } from "./BookingButton";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { Reveal } from "./Reveal";

function PriceRow({ item }) {
  const [open, setOpen] = useState(false);
  const message = `Hola, quiero agendar una cita para: ${item.name} (${formatCop(item.price)})`;
  return (
    <li className="price-row">
      <div className="price-main">
        <span className="price-name">
          {item.name}
          {item.weeks && <span className="price-weeks">{item.weeks}</span>}
          {item.prep && (
            <button
              type="button"
              className="price-prep-toggle"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {preciosSection.prepLabel} {open ? "▴" : "▾"}
            </button>
          )}
        </span>
        <span className="price-values">
          <strong>{formatCop(item.price)}</strong>
          {item.twin && (
            <em>
              {preciosSection.twinLabel} {formatCop(item.twin)}
            </em>
          )}
          {nextYearPrices.show && (
            <small className="price-next">
              {nextYearPrices.year}: {formatCop(item.price + nextYearPrices.increase)}
              {item.twin && ` · ${formatCop(item.twin + nextYearPrices.increase)}`}
            </small>
          )}
        </span>
        <a
          className="price-wa"
          href={whatsappUrl(message)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Agendar por WhatsApp: ${item.name}`}
        >
          <WhatsAppIcon size={17} />
        </a>
      </div>
      {item.prep && open && (
        <ul className="price-prep">
          {item.prep.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      )}
    </li>
  );
}

export function Precios() {
  const [active, setActive] = useState(priceGroups[0].id);
  const group = priceGroups.find((g) => g.id === active);

  return (
    <Reveal as="section" className="section precios" id="precios">
      <div className="wrap">
        <header className="guia-head">
          <p className="eyebrow">{preciosSection.eyebrow}</p>
          <h2>{preciosSection.title}</h2>
          <p className="lead">{preciosSection.lead}</p>
        </header>

        <div className="precios-layout">
          <div className="precios-cats" role="tablist" aria-label="Tipo de ecografía">
            {priceGroups.map((g) => (
              <button
                key={g.id}
                type="button"
                role="tab"
                aria-selected={active === g.id}
                className={active === g.id ? "is-on" : ""}
                onClick={() => setActive(g.id)}
              >
                {g.short}
                <span>{g.items.length}</span>
              </button>
            ))}
          </div>

          <div className="precios-panel" role="tabpanel" key={group.id}>
            <h3>{group.title}</h3>
            <ul className="price-list">
              {group.items.map((item) => (
                <PriceRow key={item.name} item={item} />
              ))}
            </ul>
            <div className="precios-actions">
              <BookingButton className="study-btn study-btn-online" label="Agendar en línea" iconSize={16} />
            </div>
          </div>
        </div>

        <p className="guia-note">{preciosSection.note}</p>
      </div>
    </Reveal>
  );
}
