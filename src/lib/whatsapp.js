import { contact } from "../data/contact";

/**
 * Todos los botones de WhatsApp pasan por aquí.
 * - Botones generales: envían el mensaje "default" de src/data/contact.js.
 * - Botones de una ecografía o precio: envían
 *   "Hola, vengo de la página web. Quiero agendar ... (Ref: WEB)"
 *   para que el mensaje diga de dónde viene y qué examen buscan.
 */
const { intro, ref } = contact.whatsapp;

export function whatsappText(message) {
  const base = contact.whatsapp.messages.default;
  if (!message || message === base) return base;
  let detail = message.trim().replace(/^hola[,!.]?\s*/i, "");
  detail = detail.charAt(0).toUpperCase() + detail.slice(1);
  if (!/[.!?]$/.test(detail)) detail += ".";
  return `${intro} ${detail} ${ref}`;
}

export function whatsappUrl(message) {
  return `https://wa.me/${contact.whatsapp.phone}?text=${encodeURIComponent(whatsappText(message))}`;
}
