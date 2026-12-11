import { whatsappUrl } from "../lib/whatsapp";
import { Icon } from "./Icon";
import { BookingButton } from "./BookingButton";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function UltrasoundCard({ service, icon }) {
  return (
    <article id={service.id} className="study-card" data-track-detail={service.id}>
      <span className="study-card-icon">
        <Icon name={icon} size={18} />
      </span>
      <strong>{service.title}</strong>
      <span className="study-card-desc">{service.description}</span>
      <div className="study-card-actions">
        <BookingButton
          className="study-btn study-btn-online"
          label="Agendar en línea"
          iconSize={16}
          aria-label={`Agendar en línea: ${service.title}`}
        />
        <a
          className="study-btn study-btn-wa"
          href={whatsappUrl(service.whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Agendar por WhatsApp: ${service.title}`}
        >
          <WhatsAppIcon />
          WhatsApp
        </a>
      </div>
    </article>
  );
}
