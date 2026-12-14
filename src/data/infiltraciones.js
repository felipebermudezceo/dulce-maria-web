/**
 * INFILTRACIONES ARTICULARES
 * ----------------------------------
 * Textos y estructura de la subpágina /infiltraciones.
 * Procedimiento realizado por el Dr. Manuel Silva (Medicina Interna).
 * Solo se infiltra rodilla y hombro, con corticoide, PRP o ácido hialurónico.
 * También se ofrece artrocentesis de rodilla.
 *
 * No agregar precios ni otras afirmaciones clínicas que no hayan sido
 * confirmadas por la clínica.
 */

export const infiltracionesLink = {
  label: "Infiltraciones",
  url: "/infiltraciones",
  opensInNewTab: false,
  visible: true,
};

export const infiltraciones = {
  name: "Infiltraciones Articulares",
  eyebrow: "Rodilla y hombro",
  title: "Infiltraciones",
  titleAccent: "Articulares",
  lead: "Alivio del dolor articular con un procedimiento rápido y ambulatorio, a cargo del Dr. Manuel Silva.",
  primaryCta: "Agendar cita",
  secondaryCta: "Conocer el procedimiento",
  whatsappMessage:
    "Hola, quiero agendar una cita para una infiltración articular",
};

export const infiltracionesAboutSection = {
  eyebrow: "¿Qué son?",
  title: "Un procedimiento rápido y ambulatorio",
  lead:
    "La infiltración articular consiste en aplicar medicamento directamente en la articulación afectada para disminuir la inflamación y el dolor. El especialista valora cada caso y realiza el procedimiento en consulta.",
};

export const infiltracionesBenefits = [
  {
    icon: "check",
    title: "Acción directa",
    text: "El medicamento se aplica dentro de la articulación, justo donde está la inflamación.",
  },
  {
    icon: "clock",
    title: "Procedimiento ambulatorio",
    text: "Se realiza en consulta, sin necesidad de hospitalización ni reposo prolongado.",
  },
  {
    icon: "shield",
    title: "Mínimamente invasivo",
    text: "Un procedimiento seguro, con mínima molestia durante y después de la aplicación.",
  },
  {
    icon: "heart",
    title: "Alivio del dolor",
    text: "Busca reducir el dolor y mejorar la movilidad de la articulación tratada.",
  },
];

export const infiltracionesJointsSection = {
  eyebrow: "Articulaciones",
  title: "¿Qué articulaciones se pueden tratar?",
  lead: "Realizamos infiltraciones en rodilla y hombro. El Dr. Manuel Silva evalúa cada caso para definir el tratamiento adecuado.",
};

export const infiltracionesJoints = [
  { id: "rodilla", title: "Rodilla" },
  { id: "hombro", title: "Hombro" },
];

export const infiltracionesTypesSection = {
  eyebrow: "Tipos de infiltración",
  title: "¿Qué sustancias utilizamos?",
  lead: "El Dr. Manuel Silva define cuál es la más adecuada según tu diagnóstico y objetivo del tratamiento.",
};

export const infiltracionesTypes = [
  {
    id: "corticoide",
    icon: "shield",
    title: "Corticoide",
    text: "Un antiinflamatorio que se aplica directamente en la articulación para reducir la inflamación y aliviar el dolor de forma rápida.",
    indication:
      "Indicado para pacientes con dolor e inflamación articular moderada a severa, como brotes de artrosis o bursitis, que buscan un alivio rápido.",
  },
  {
    id: "prp",
    icon: "heart",
    title: "Plasma Rico en Plaquetas (PRP)",
    text: "Se obtiene a partir de una muestra de sangre del propio paciente, concentrando factores de crecimiento que favorecen la reparación del tejido articular.",
    indication:
      "Indicado para pacientes con desgaste articular leve a moderado que buscan una alternativa regenerativa con su propio material biológico.",
  },
  {
    id: "acido-hialuronico",
    icon: "drop",
    title: "Ácido Hialurónico",
    text: "Actúa como lubricante y amortiguador dentro de la articulación, mejorando el deslizamiento entre las superficies articulares.",
    indication:
      "Indicado para pacientes con artrosis que buscan mejorar la movilidad y reducir la fricción articular, especialmente en la rodilla.",
  },
];

export const infiltracionesArtrocentesis = {
  eyebrow: "Otro procedimiento",
  title: "Artrocentesis de rodilla",
  text: "Es la punción de la rodilla para extraer el líquido articular acumulado (derrame), ya sea con fines diagnósticos o para aliviar la presión y el dolor que genera.",
  cta: "Consultar por WhatsApp",
  whatsappMessage: "Hola, quiero agendar una cita para una artrocentesis de rodilla",
};

export const infiltracionesSpecialist = {
  eyebrow: "Especialista",
  title: "¿Quién realiza el procedimiento?",
  name: "Dr. Manuel Silva",
  specialty: "Medicina Interna",
  description:
    "El Dr. Manuel Silva realiza las infiltraciones articulares en nuestra sede, evaluando cada caso y acompañando al paciente durante todo el procedimiento.",
};

export const infiltracionesCtaSection = {
  eyebrow: "¿Tienes dolor articular?",
  title: "Consulta si una infiltración es para ti",
  text: "Escríbenos por WhatsApp y te ayudamos a agendar tu valoración con el Dr. Manuel Silva.",
  button: "Consultar por WhatsApp",
};

/**
 * SIMULADOR "ENCUENTRA EL PUNTO DE INFILTRACIÓN" (rodilla)
 * x / y = posición del punto sobre la imagen, en % (0 = izquierda/arriba).
 * La imagen es una rodilla derecha vista de frente: el lado externo
 * (lateral) queda a la izquierda de la pantalla.
 */
export const infiltracionesPuntosSection = {
  eyebrow: "Interactivo",
  title: "Encuentra el punto de infiltración",
  lead: "Mueve la jeringa sobre la rodilla. Mientras más cerca estés de un punto correcto, más se ilumina.",
  touchLead: "Toca la rodilla para buscar los puntos correctos de infiltración.",
  note: "Ilustración educativa. El punto exacto lo define el especialista después de valorar cada caso.",
  image: "/images/rodilla-frente.jpg",
};

export const infiltracionesPuntos = [
  {
    id: "superolateral",
    name: "Superolateral (suprapatelar)",
    x: 44,
    y: 28.5,
    text: "Por encima y por fuera de la rótula, con la rodilla extendida. Es el acceso más usado: la aguja llega al receso que está sobre la rótula, donde se acumula el líquido.",
  },
  {
    id: "anterolateral",
    name: "Anterolateral (infrapatelar externo)",
    x: 46,
    y: 48.5,
    text: "Por fuera del tendón rotuliano, justo debajo de la rótula, con la rodilla doblada. Se usa cuando la rodilla no se puede extender por completo.",
  },
  {
    id: "anteromedial",
    name: "Anteromedial (infrapatelar interno)",
    x: 54.3,
    y: 48.5,
    text: "Por dentro del tendón rotuliano, a la misma altura que el anterolateral. Es una alternativa según la anatomía y la molestia del paciente.",
  },
];
