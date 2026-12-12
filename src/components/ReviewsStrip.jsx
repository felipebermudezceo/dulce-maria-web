import { useEffect, useRef } from "react";
import { reviews } from "../data/reviews";

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.2-2.1 3.5-5.1 3.5-8.8Z" />
      <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3a7.2 7.2 0 0 1-10.8-3.8h-4v3.1A12 12 0 0 0 12 24Z" />
      <path fill="#FBBC05" d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.6h-4a12 12 0 0 0 0 10.8l4-3.1Z" />
      <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.3 6.6l4 3.1A7.2 7.2 0 0 1 12 4.8Z" />
    </svg>
  );
}

function StripCard({ review, hidden }) {
  const stars = review.stars ?? reviews.defaultStars ?? 5;
  const url = review.url ?? reviews.googleReviewsUrl;
  return (
    <a
      className="rstrip-card"
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
      data-track-zone="reviews-strip"
    >
      <span className="rstrip-top">
        <span className="rstrip-stars" aria-label={`${stars} de 5 estrellas`}>
          {"★".repeat(stars)}
        </span>
        <GoogleMark />
      </span>
      <span className="rstrip-quote">“{review.quote}”</span>
      <span className="rstrip-foot">
        <span className="rstrip-avatar" aria-hidden="true">
          {review.initials}
        </span>
        <strong>{review.name}</strong>
        <em>Ver en Google ↗</em>
      </span>
    </a>
  );
}

// Avanza sola; con el dedo (o el trackpad) se puede deslizar libremente.
// Al soltar, espera unos segundos y sigue avanzando.
const SPEED = 0.35; // píxeles por cuadro
const RESUME_MS = 2500;

function useAutoScroll(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let pausedUntil = 0;
    let holding = false;
    let pos = el.scrollLeft;

    const loop = (now) => {
      const half = el.scrollWidth / 2;
      if (!reduced && !holding && now > pausedUntil && half > el.clientWidth) {
        pos += SPEED;
        if (pos >= half) pos -= half;
        el.scrollLeft = pos;
      } else {
        // Si la persona deslizó, seguir desde donde la dejó (y dar la vuelta).
        if (el.scrollLeft >= half) el.scrollLeft -= half;
        else if (el.scrollLeft <= 0 && half > el.clientWidth) el.scrollLeft += half;
        pos = el.scrollLeft;
      }
      frame = requestAnimationFrame(loop);
    };

    const hold = () => { holding = true; };
    const release = () => { holding = false; pausedUntil = performance.now() + RESUME_MS; };
    const nudge = () => { pausedUntil = performance.now() + RESUME_MS; };

    el.addEventListener("pointerdown", hold);
    el.addEventListener("touchstart", hold, { passive: true });
    el.addEventListener("mouseenter", hold);
    window.addEventListener("pointerup", release);
    el.addEventListener("touchend", release);
    el.addEventListener("mouseleave", release);
    el.addEventListener("wheel", nudge, { passive: true });
    el.addEventListener("focusin", hold);
    el.addEventListener("focusout", release);
    frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointerdown", hold);
      el.removeEventListener("touchstart", hold);
      el.removeEventListener("mouseenter", hold);
      window.removeEventListener("pointerup", release);
      el.removeEventListener("touchend", release);
      el.removeEventListener("mouseleave", release);
      el.removeEventListener("wheel", nudge);
      el.removeEventListener("focusin", hold);
      el.removeEventListener("focusout", release);
    };
  }, [ref]);
}

export function ReviewsStrip() {
  const items = reviews.items;
  const viewportRef = useRef(null);
  useAutoScroll(viewportRef);
  return (
    <section className="rstrip" id="reseñas" aria-label="Opiniones de pacientes en Google">
      <a
        className="rstrip-head"
        href={reviews.googleReviewsUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        <GoogleMark />
        <strong>{reviews.rating}</strong>
        <span className="rstrip-stars" aria-hidden="true">★★★★★</span>
        <span>
          {reviews.totalReviews} {reviews.sourceLabel}
        </span>
        <em>Ver todas ↗</em>
      </a>
      <div className="rstrip-viewport" ref={viewportRef}>
        <div className="rstrip-track">
          {items.map((review) => (
            <StripCard key={review.name} review={review} />
          ))}
          {items.map((review) => (
            <StripCard key={`${review.name}-copia`} review={review} hidden />
          ))}
        </div>
      </div>
    </section>
  );
}
