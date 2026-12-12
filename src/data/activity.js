/**
 * CUALIDADES Y ACTIVIDAD DEL POP-UP DEL HERO
 * ------------------------------------------
 * Las cualidades rotan en la foto (desktop) y junto al botón de WhatsApp (móvil).
 */

export const POPUP_INTERVAL = 10000;
export const POPUP_TRANSITION = 600;


export const heroActivity = {
  holdMs: POPUP_INTERVAL,
  exitMs: POPUP_TRANSITION,
  notices: [
    {
      icon: "clock",
      title: "Atención rápida",
      text: "Atención rápida y sin filas",
    },
    {
      icon: "shield",
      title: "Especialistas certificados",
      text: "Diagnósticos precisos y atención humana",
    },
    {
      icon: "monitor",
      title: "Tecnología avanzada",
      text: "Tecnología de última generación",
    },
    {
      icon: "heart",
      title: "Atención personalizada",
      text: "Trato humano y personalizado",
    },
    {
      icon: "pin",
      title: "Ecografías obstétricas",
      text: "Crecimiento, detalle anatómico, translucencia nucal, doppler fetal y perfil biofísico",
    },
  ],
};

export function getHeroNotices(feed = heroActivity) {
  return feed.notices;
}
