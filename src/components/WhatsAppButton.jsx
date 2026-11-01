import { useEffect, useState } from "react";
import { whatsappUrl } from "../lib/whatsapp";
import { contact } from "../data/contact";
import { BookingNotice } from "./BookingNotice";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { InstagramIcon } from "./InstagramIcon";
import { BookingButton } from "./BookingButton";
import { booking } from "../data/booking";

// "Agendar" flotante: sale cuando el botón grande de la portada ya no se ve,
// para no tapar el texto de arriba.
function FloatingBooking() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const heroButton = document.querySelector(".hero-actions .btn-book");
    if (!heroButton) {
      setVisible(true);
      return undefined;
    }
    const watch = new IntersectionObserver(([entry]) => {
      setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
    watch.observe(heroButton);
    return () => watch.disconnect();
  }, []);

  if (!visible) return null;
  return (
    <BookingButton
      className="book-fab"
      label={booking.floatingButton}
      aria-label={booking.button}
    />
  );
}

export function WhatsAppButton({ showBooking = false }) {
  return (
    <div className="float-bar" data-track-zone="flotante">
      <div className="float-bar-left">
        <BookingNotice />
      </div>
      <div className="float-bar-actions">
        {showBooking && <FloatingBooking />}
        <a
          className="ig-fab"
          href={contact.instagram.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Seguir en Instagram"
        >
          <InstagramIcon size={24} />
        </a>
        <a
          className="wa-fab"
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contactar por WhatsApp"
        >
          <WhatsAppIcon size={26} />
        </a>
      </div>
    </div>
  );
}
