/**
 * AGENDA EN LÍNEA (calendario de reservas)
 * -----------------------------------------
 * Botón "Agendar ecografía en línea": abre el calendario de reservas en una
 * ventana dentro del sitio. Aparece en Inicio (portada, botón flotante y menú
 * del celular).
 *
 * Para cambiar el calendario: reemplaza "url" e "iframeId" por los del nuevo
 * código de inserción.
 */

export const booking = {
  url: "https://api.leadconnectorhq.com/widget/booking/h21LcHUoT9qzJqifGRpE",
  iframeId: "h21LcHUoT9qzJqifGRpE_1793574320722",
  // Script del proveedor que ajusta la altura del calendario.
  scriptUrl: "https://link.msgsndr.com/js/form_embed.js",
  title: "Agenda tu ecografía",
  button: "Agendar ecografía en línea",
  floatingButton: "Agendar",
  close: "Cerrar calendario",
};
