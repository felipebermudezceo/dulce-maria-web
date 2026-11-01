import { useEffect, useRef, useState } from "react";
import { booking } from "../data/booking";
import { onOpenBooking } from "../lib/booking";

let scriptAdded = false;
function addEmbedScript() {
  if (scriptAdded) return;
  scriptAdded = true;
  const script = document.createElement("script");
  script.src = booking.scriptUrl;
  script.async = true;
  document.body.appendChild(script);
}

export function BookingModal() {
  // "mounted": el calendario se carga la primera vez que se abre y luego se
  // conserva oculto, para no recargarlo cada vez.
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const closeRef = useRef(null);

  useEffect(
    () =>
      onOpenBooking(() => {
        setMounted(true);
        setOpen(true);
      }),
    [],
  );

  useEffect(() => {
    if (mounted) addEmbedScript();
  }, [mounted]);

  useEffect(() => {
    if (!open) return undefined;
    const previous = document.activeElement;
    closeRef.current?.focus();
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.classList.add("booking-open");
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("booking-open");
      previous?.focus?.();
    };
  }, [open]);

  if (!mounted) return null;

  return (
    <div
      className="book-backdrop"
      hidden={!open}
      onClick={(event) => {
        if (event.target === event.currentTarget) setOpen(false);
      }}
    >
      <div
        className="book-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="book-title"
        data-track-zone="agenda"
      >
        <div className="book-head">
          <h2 id="book-title">{booking.title}</h2>
          <button
            ref={closeRef}
            type="button"
            className="promo-close book-close"
            onClick={() => setOpen(false)}
            aria-label={booking.close}
          >
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
        <div className="book-body">
          <iframe
            src={booking.url}
            id={booking.iframeId}
            title={booking.title}
            allow="payment"
            scrolling="no"
            style={{ width: "100%", border: "none", overflow: "hidden" }}
          />
        </div>
      </div>
    </div>
  );
}
