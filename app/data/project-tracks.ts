export const trackOrder = [
  "Web",
  "Móvil",
  "Datos y automatización",
  "Prácticas de curso",
] as const;

export type ProjectTrack = (typeof trackOrder)[number];

const tracks: Record<string, ProjectTrack> = {
  Invitaciones: "Web",
  Financiero: "Web",
  Portafolio: "Web",
  Nexbuild: "Web",
  "ERP-SOFTIA": "Web",
  "SnowPeak-TE": "Web",
  "UCSM-ERP": "Web",
  LibroHubReact: "Web",
  experiencias: "Web",
  DA: "Web",
  CalculadorBDHO: "Web",
  DirincriRegistros: "Web",
  VINT: "Web",

  TrueGem: "Móvil",
  DarkMusic: "Móvil",
  ProyectoFinal: "Móvil",

  "Dataset-Monedas-Peruanas": "Datos y automatización",
  botqtc: "Datos y automatización",
  MusicDownloader: "Datos y automatización",
  WebScrapingJobs: "Datos y automatización",

  "TE-F1": "Prácticas de curso",
  "TE-Lab01": "Prácticas de curso",
  "TE-Lab02": "Prácticas de curso",
  TecnologiasEmergentes: "Prácticas de curso",
  "mooc-software-testing": "Prácticas de curso",
  lab04: "Prácticas de curso",
  FSI: "Prácticas de curso",
  LP3_lab01: "Prácticas de curso",
  "LP-II": "Prácticas de curso",
  "snake-python": "Prácticas de curso",
};

export function trackFor(name: string, language: string | null): ProjectTrack {
  const known = tracks[name];
  if (known) return known;

  if (language === "Kotlin") return "Móvil";
  if (language === "Python") return "Datos y automatización";
  if (/lab|mooc|ejercicio|practica/i.test(name)) return "Prácticas de curso";

  return "Web";
}
