/**
 * GUÍA: ¿QUÉ ECOGRAFÍA NECESITO?
 * ------------------------------
 * 1) Cuerpo humano: al pasar el mouse (o tocar) un órgano, dice qué ecografía hacerse.
 *    x / y = posición del punto sobre la imagen, en % (0 = izquierda/arriba).
 * 2) Embarazo: qué ecografía corresponde según la semana de gestación.
 *
 * Las imágenes están en /public/images/cuerpo-mujer.jpg y cuerpo-hombre.jpg
 */

export const guiaSection = {
  eyebrow: "Guía interactiva",
  title: "¿Qué ecografía necesito?",
  lead: "Pasa el mouse o toca una zona del cuerpo y te decimos qué ecografía evalúa ese órgano.",
  bodyTab: "Por órgano",
  pregnancyTab: "Embarazo",
  woman: "Mujer",
  man: "Hombre",
  hint: "Selecciona un punto del cuerpo",
  note: "Esta guía es orientativa. Sigue siempre la orden de tu médico.",
};

const abdomen = {
  study: "Ecografía de abdomen total",
  serviceId: "abdominales",
  message: "Hola, quiero agendar una ecografía de abdomen total",
};
const renal = {
  study: "Ecografía renal y de vías urinarias",
  serviceId: "renales",
  message: "Hola, quiero agendar una ecografía renal y de vías urinarias",
};
const articular = {
  study: "Ecografía articular",
  serviceId: "articular",
  message: "Hola, quiero agendar una ecografía articular",
};

/* Órganos comunes a mujer y hombre (la posición cambia por imagen). */
const organs = {
  tiroides: {
    label: "Tiroides",
    detail: "Nódulos, tamaño y estructura de la glándula tiroides y el cuello.",
    study: "Ecografía de tiroides",
    serviceId: "tiroides",
    message: "Hola, quiero agendar una ecografía de tiroides",
  },
  mamas: {
    label: "Mamas",
    detail: "Nódulos, quistes y control de mamas y axilas.",
    study: "Ecografía mamaria",
    serviceId: "mamarias",
    message: "Hola, quiero agendar una ecografía mamaria",
  },
  higado: {
    label: "Hígado y vesícula",
    detail: "Hígado graso, cálculos en la vesícula y vías biliares.",
    ...abdomen,
  },
  pancreas: {
    label: "Páncreas y bazo",
    detail: "Tamaño y estructura del páncreas y el bazo.",
    ...abdomen,
  },
  rinones: {
    label: "Riñones",
    detail: "Cálculos, quistes y tamaño de los riñones.",
    ...renal,
  },
  vejiga: {
    label: "Vejiga",
    detail: "Pared de la vejiga, cálculos y vaciamiento.",
    ...renal,
  },
  utero: {
    label: "Útero y ovarios",
    detail: "Miomas, quistes de ovario, endometrio y dolor pélvico.",
    study: "Ecografía ginecológica (pélvica o transvaginal)",
    serviceId: "ginecologica",
    message: "Hola, quiero agendar una ecografía ginecológica",
  },
  prostata: {
    label: "Próstata",
    detail: "Tamaño y forma de la próstata. También se evalúa en la ecografía de abdomen total.",
    study: "Ecografía de próstata suprapúbica",
    serviceId: "renales",
    message: "Hola, quiero agendar una ecografía de próstata suprapúbica",
  },
  hombro: {
    label: "Hombro",
    detail: "Tendones, manguito rotador, bursitis y lesiones.",
    ...articular,
    message: "Hola, quiero agendar una ecografía de hombro",
  },
  rodilla: {
    label: "Rodilla",
    detail: "Tendones, ligamentos, quistes y derrame articular.",
    ...articular,
    message: "Hola, quiero agendar una ecografía de rodilla",
  },
  piernas: {
    label: "Venas y arterias",
    detail: "Várices, trombosis y circulación de las piernas.",
    study: "Doppler vascular",
    serviceId: "doppler",
    message: "Hola, quiero agendar un doppler vascular",
  },
};

export const bodies = {
  mujer: {
    image: "/images/cuerpo-mujer.jpg",
    alt: "Cuerpo de mujer en 3D con los órganos que se evalúan por ecografía",
    points: [
      { id: "tiroides", x: 50, y: 18 },
      { id: "mamas", x: 41, y: 31 },
      { id: "higado", x: 43, y: 37 },
      { id: "pancreas", x: 52, y: 40 },
      { id: "rinones", x: 58, y: 43.5 },
      { id: "utero", x: 50, y: 50.5 },
      { id: "vejiga", x: 50, y: 56.5 },
      { id: "hombro", x: 35, y: 23 },
      { id: "rodilla", x: 42, y: 74 },
      { id: "piernas", x: 58.5, y: 84 },
    ],
  },
  hombre: {
    image: "/images/cuerpo-hombre.jpg",
    alt: "Cuerpo de hombre en 3D con los órganos que se evalúan por ecografía",
    points: [
      { id: "tiroides", x: 51, y: 17.5 },
      { id: "mamas", x: 41, y: 27 },
      { id: "higado", x: 43, y: 33.5 },
      { id: "pancreas", x: 52, y: 37.5 },
      { id: "rinones", x: 57, y: 41.5 },
      { id: "vejiga", x: 49, y: 49.5 },
      { id: "prostata", x: 51, y: 54 },
      { id: "hombro", x: 32, y: 23 },
      { id: "rodilla", x: 39, y: 69 },
      { id: "piernas", x: 59, y: 80 },
    ],
  },
};

export function organInfo(id) {
  return { id, ...organs[id] };
}

/**
 * EMBARAZO POR SEMANAS
 * from / to = semanas de gestación en que se recomienda.
 */
export const pregnancy = {
  title: "Tu embarazo, semana a semana",
  lead: "Mueve la barra hasta tus semanas de embarazo y mira qué ecografía te corresponde.",
  weekLabel: "Semana",
  minWeek: 5,
  maxWeek: 40,
  defaultWeek: 12,
  trimesters: [
    { label: "1.er trimestre", from: 5, to: 13 },
    { label: "2.º trimestre", from: 14, to: 27 },
    { label: "3.er trimestre", from: 28, to: 40 },
  ],
  studies: [
    {
      id: "captacion",
      title: "Captación transvaginal",
      weeks: "Semana 5 a 10",
      from: 5,
      to: 10,
      detail:
        "Confirma el embarazo dentro del útero, ve el latido del corazón y calcula la fecha probable de parto.",
      message: "Hola, quiero agendar una ecografía de captación transvaginal",
    },
    {
      id: "translucencia",
      title: "Translucencia nucal",
      weeks: "Semana 11 a 13.6",
      from: 11,
      to: 13,
      detail:
        "Tamizaje del primer trimestre: mide el pliegue de la nuca y revisa marcadores de alteraciones cromosómicas.",
      message: "Hola, quiero agendar una translucencia nucal",
    },
    {
      id: "transabdominal",
      title: "Obstétrica de control",
      weeks: "Desde la semana 11",
      from: 11,
      to: 40,
      detail:
        "Control del crecimiento y desarrollo del bebé, líquido amniótico, placenta y posición.",
      message: "Hola, quiero agendar una ecografía obstétrica de control",
    },
    {
      id: "anatomico",
      title: "Detalle anatómico",
      weeks: "Semana 20 a 24",
      from: 20,
      to: 24,
      detail:
        "Revisión detallada de los órganos del bebé: cerebro, corazón, columna, riñones, extremidades y más.",
      message: "Hola, quiero agendar un detalle anatómico",
    },
    {
      id: "doppler",
      title: "Doppler obstétrico",
      weeks: "Desde la semana 24",
      from: 24,
      to: 40,
      detail:
        "Evalúa el flujo de sangre de la placenta y el bebé. Lo indica tu médico, sobre todo en el tercer trimestre.",
      message: "Hola, quiero agendar un doppler obstétrico",
    },
    {
      id: "biofisico",
      title: "Perfil biofísico",
      weeks: "Desde la semana 28",
      from: 28,
      to: 40,
      detail:
        "Valora el bienestar del bebé: movimientos, tono, respiración y líquido amniótico.",
      message: "Hola, quiero agendar un perfil biofísico",
    },
    {
      id: "cervicometria",
      title: "Cervicometría",
      weeks: "Semana 16 a 24",
      from: 16,
      to: 24,
      detail:
        "Mide la longitud del cuello del útero para valorar el riesgo de parto prematuro.",
      message: "Hola, quiero agendar una cervicometría",
    },
  ],
};
