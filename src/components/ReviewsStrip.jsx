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

export function ReviewsStrip() {
  const items = reviews.items;
  return (
    <section className="rstrip" aria-label="Opiniones de pacientes en Google">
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
      <div className="rstrip-viewport">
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
