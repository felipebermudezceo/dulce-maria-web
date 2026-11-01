// Abre la ventana de agenda en línea desde cualquier botón del sitio.
const OPEN_EVENT = "dm-open-booking";

export function openBooking() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function onOpenBooking(callback) {
  window.addEventListener(OPEN_EVENT, callback);
  return () => window.removeEventListener(OPEN_EVENT, callback);
}
