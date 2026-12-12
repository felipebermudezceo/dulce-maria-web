/**
 * PROMOCIÓN EN VENTANA (página de Inicio)
 * ----------------------------------------
 * Ventana que aparece al entrar a Inicio. La persona la cierra con la X,
 * con "Ahora no", con Esc o tocando fuera. Una vez cerrada no vuelve a
 * salir hasta que abra la página en otra visita.
 *
 * Para apagarla: enabled: false
 * Para cambiar la imagen: guárdala en public/images/ y cambia "image".
 */

export const promo = {
  enabled: true,
  id: "abdomen-total",
  image: "/images/abdomen-total.jpg",
  imageWidth: 1280,
  imageHeight: 720,
  imageAlt:
    "Ecografía de abdomen total por $100.000. Evaluamos hígado, vesícula y vías biliares, páncreas, bazo, riñones, aorta abdominal y vejiga. Agenda al 310 567 6841.",
  // Versión para celular: imagen sin texto + textos en la página (se leen grandes).
  mobile: {
    image: "/images/abdomen-total-organos.jpg",
    eyebrow: "Diagnóstico por Imágenes MÁS",
    title: "Ecografía de Abdomen Total",
    price: "$100.000",
    listTitle: "Evaluamos:",
    items: [
      "Hígado",
      "Vesícula y vías biliares",
      "Páncreas",
      "Bazo",
      "Riñones",
      "Aorta abdominal",
      "Vejiga",
    ],
    note: "Calle 127 · Norte de Bogotá · Resultados el mismo día",
  },
  whatsappMessage: "Hola, quiero agendar una ecografía de abdomen total de $100.000",
  button: "Agendar por WhatsApp",
  dismiss: "Ahora no",
  delayMs: 5000, // aparece 5 segundos después de entrar
};
