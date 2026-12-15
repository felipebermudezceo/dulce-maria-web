/**
 * LISTA DE PRECIOS (pesos colombianos)
 * ------------------------------------
 * Para cambiar un precio, edita "price" (y "twin" si es gemelar).
 * "weeks" = semanas de gestación recomendadas (opcional).
 * "prep"  = indicaciones antes del examen (opcional, se muestran al abrir).
 */

export const preciosSection = {
  eyebrow: "Precios",
  title: "Lista de precios",
  lead: "Valores en pesos colombianos. Agenda en línea o escríbenos por WhatsApp.",
  twinLabel: "Gemelar",
  prepLabel: "Preparación",
  note: "Precios sujetos a cambios. Confirma el valor al agendar.",
};

/**
 * PRECIOS DEL PRÓXIMO AÑO
 * Se muestran en letra pequeña debajo de cada precio.
 * show: false para ocultarlos. increase: cuánto se suma a cada precio.
 */
export const nextYearPrices = {
  show: true,
  year: 2027,
  increase: 20000,
};

export const priceGroups = [
  {
    id: "general",
    short: "General y abdominal",
    title: "Ecografía general y abdominal",
    items: [
      { name: "Ecografía abdominal total (incluye próstata)", price: 100000 },
      { name: "Ecografía abdominal superior", price: 100000 },
      { name: "Ecografía renal y de vías urinarias", price: 100000 },
      { name: "Ecografía de próstata suprapúbica", price: 100000 },
    ],
  },
  {
    id: "gineco",
    short: "Ginecológica",
    title: "Ecografía ginecológica",
    items: [
      { name: "Ecografía ginecológica transabdominal", price: 100000 },
      { name: "Ecografía ginecológica transvaginal", price: 100000 },
      {
        name: "Histerosonografía",
        price: 300000,
        prep: [
          "Realizar el estudio entre los días 6 y 12 del ciclo menstrual (después de terminar el periodo y antes de la ovulación).",
          "Acudir con la vejiga vacía.",
          "No tener relaciones sexuales 48 horas antes del examen.",
          "Informar si tienes alergias o antecedentes de infecciones pélvicas.",
        ],
      },
    ],
  },
  {
    id: "embarazo",
    short: "Embarazo",
    title: "Ecografía de embarazo",
    items: [
      { name: "Ecografía obstétrica transvaginal", price: 100000, weeks: "De la semana 5 a la 10" },
      { name: "Ecografía obstétrica de control", price: 100000, twin: 180000, weeks: "Desde la semana 11" },
      { name: "Translucencia nucal", price: 180000, twin: 300000, weeks: "Semana 11 a 13.6" },
      { name: "Ecografía de detalle anatómico fetal", price: 180000, twin: 300000, weeks: "Semana 20 a 24" },
      { name: "Ecografía obstétrica Doppler", price: 180000, twin: 300000, weeks: "Desde la semana 24" },
      { name: "Perfil biofísico fetal", price: 180000, twin: 300000, weeks: "Desde la semana 28" },
      { name: "Cervicometría", price: 120000, weeks: "Semana 16 a 24" },
    ],
  },
  {
    id: "mama",
    short: "Mamaria",
    title: "Ecografía mamaria",
    items: [{ name: "Ecografía mamaria bilateral", price: 120000 }],
  },
  {
    id: "cuello",
    short: "Tiroides y cuello",
    title: "Ecografía de tiroides y cuello",
    items: [
      { name: "Ecografía de tiroides", price: 100000 },
      { name: "Ecografía de glándulas salivales", price: 100000 },
      { name: "Ecografía de cuello (partes blandas)", price: 180000 },
    ],
  },
  {
    id: "uro",
    short: "Urológica y andrológica",
    title: "Ecografía urológica y andrológica",
    items: [
      { name: "Ecografía testicular", price: 120000 },
      { name: "Ecografía escrotal con Doppler", price: 150000 },
      {
        name: "Ecografía prostática transrectal",
        price: 180000,
        prep: [
          "El día anterior: dieta blanda.",
          "A las 6:00 p. m. del día anterior, tomar Travad oral (laxante).",
          "El día de la cita: acudir en ayunas.",
          "Se realiza antes de las 10:00 a. m.",
        ],
      },
    ],
  },
  {
    id: "musculo",
    short: "Musculoesquelética",
    title: "Ecografía musculoesquelética",
    items: [
      { name: "Ecografía de hombro", price: 110000 },
      { name: "Ecografía de codo", price: 180000 },
      { name: "Ecografía de muñeca y mano", price: 180000 },
      { name: "Ecografía de rodilla", price: 110000 },
      { name: "Ecografía de tobillo", price: 180000 },
    ],
  },
  {
    id: "doppler",
    short: "Doppler",
    title: "Ecografía Doppler",
    items: [
      { name: "Doppler venoso de miembros inferiores y superiores", price: 400000 },
      { name: "Doppler arterial periférico", price: 240000 },
      { name: "Doppler carotídeo y vertebral", price: 180000 },
      { name: "Doppler renal", price: 200000 },
      { name: "Doppler hepático", price: 200000 },
      { name: "Doppler portal", price: 200000 },
      { name: "Doppler obstétrico", price: 180000 },
    ],
  },
  {
    id: "pediatrica",
    short: "Pediátrica y neonatal",
    title: "Ecografía pediátrica y neonatal",
    items: [
      { name: "Ecografía transfontanelar", price: 280000 },
      { name: "Ecografía abdominal pediátrica", price: 160000 },
      { name: "Ecografía renal pediátrica", price: 140000 },
      { name: "Ecografía de cadera pediátrica", price: 200000 },
      { name: "Ecografía de partes blandas pediátricas", price: 150000 },
    ],
  },
  {
    id: "blandas",
    short: "Partes blandas",
    title: "Ecografía de partes blandas",
    items: [
      { name: "Evaluación de masas, quistes y lipomas", price: 100000 },
      { name: "Evaluación de hernias (inguinales, umbilicales, incisionales)", price: 100000 },
      { name: "Ecografía de pared abdominal", price: 100000 },
      { name: "Ecografía de región cervical, axilar e inguinal", price: 100000 },
    ],
  },
];

export function formatCop(value) {
  return `$${new Intl.NumberFormat("es-CO", { maximumFractionDigits: 0 }).format(value)}`;
}
