/**
 * TEXTOS GENERALES DE LA PÁGINA
 * -----------------------------
 * Hero, navegación, confianza, promesas y llamados a la acción.
 * Las fotos están en /public/images/
 *
 * title y description también se usan como título de pestaña y meta.
 */

export const site = {
  name: "Ecografías Dra. Dulce María",
  clinicName: "Diagnóstico por Imágenes MÁS",
  logo: "/images/logo.png",
  title: "Ecografías en Bogotá | Dra. Dulce María · Diagnóstico por Imágenes MÁS",
  description:
    "Ecografías en Bogotá, norte (Calle 127, cerca de Unicentro). Obstétricas, abdominales, tiroides, mamarias, ginecológicas y doppler. Resultados el mismo día. Agenda por WhatsApp.",
};

export const navigation = [
  // "main: true" = se ve en la barra del computador; el resto va en "Más".
  { href: "#inicio", label: "Inicio" },
  { href: "#servicios", label: "Ecografías", main: true },
  { href: "#guia", label: "¿Cuál necesito?", main: true },
  { href: "#precios", label: "Precios", main: true },
  { href: "#nosotros", label: "Nosotros", main: true },
  { href: "#reseñas", label: "Reseñas" },
  { href: "#preguntas", label: "Preguntas" },
  { href: "#ubicacion", label: "Ubicación", main: true },
];

export const headerCta = "Agenda tu cita";

export const hero = {
  eyebrow: "Tecnología · Confianza · Experiencia",
  title: "Ecografías en Bogotá",
  titleAccent: "con calidez y confianza",
  lead: "Acompañamos tu bienestar en cada etapa con diagnósticos precisos y atención humana.",
  primaryCta: "Agenda tu ecografía",
  secondaryCta: "Conoce nuestras ecografías",
  instagramCta: "Ver en Instagram",
  photo: "/images/doctora.jpg",
  photoAlt: "Dra. Dulce María",
};

export const patientPhoto = {
  src: "/images/paciente.jpg",
  alt: "Paciente con su bebé en control de ecografía",
};

export const trustItems = [
  "Especialistas certificados",
  "Tecnología de última generación",
  "Resultados confiables",
  "Atención humana y cercana",
];

export const servicesSection = {
  eyebrow: "Nuestras ecografías",
  title: "Encuentra el estudio que necesitas",
  allCta: "Consultar todas las ecografías",
  bookLabel: "Agendar",
};

export const highlights = [
  {
    title: "Resultados el mismo día",
    text: "Diagnósticos precisos y rápidos",
  },
  {
    title: "Informes confiables",
    text: "Con respaldo médico",
  },
];

export const why = {
  eyebrow: "¿Por qué elegirnos?",
  title: "Calidad médica, tecnología y calidez humana",
  items: [
    "Experiencia comprobada",
    "Equipos de alta tecnología",
    "Atención rápida y sin filas",
    "Trato humano y personalizado",
    "Protocolos de bioseguridad",
  ],
};

export const locationSection = {
  eyebrow: "Ubicación",
  title: "Visítanos",
  mapsCta: "Abrir en Google Maps",
  directionsCta: "Cómo llegar",
  whatsappCta: "Agendar cita ahora",
};

export const ctaBand = {
  doubtTitle: "¿Tienes dudas?",
  doubtText: "Escríbenos por WhatsApp",
  bookTitle: "Agenda tu ecografía hoy",
  bookText: "Estamos aquí para ayudarte",
  bookButton: "Agenda tu cita",
  instagramCta: "Ver en Instagram",
};

export const mobileBar = {
  label: "¿Necesitas una ecografía?",
  action: "Agendar por WhatsApp",
};

