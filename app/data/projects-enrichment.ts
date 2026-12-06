import type { Project } from "./projects";

export type GalleryItem = {
  src: string;
  alt: string;
};

export type ProjectEnrichment = Partial<Omit<Project, "slug" | "title" | "summary" | "description" | "repository">>;

export const enrichment: Record<string, ProjectEnrichment> = {
  VINT: {
    category: "Startup web",
    technologies: ["HTML", "CSS", "PHP", "Git", "GitHub"],
    outcomes: [
      "Sitio web con páginas en HTML y CSS.",
      "La lógica está escrita en PHP.",
      "El código y los avances quedaron en GitHub.",
    ],
  },
  FSI: {
    category: "Seguridad informática",
    technologies: ["PHP", "HTML", "CSS", "Documentación técnica", "GitHub"],
    outcomes: [
      "Ejercicios y laboratorios del curso, ordenados por carpetas.",
      "Prácticas de seguridad aplicadas a ejemplos web.",
      "Evidencias y documentación de cada práctica.",
    ],
  },
  "LP-II": {
    category: "Programación en Java",
    technologies: ["Java", "Programación orientada a objetos", "Git", "GitHub"],
    outcomes: [
      "Ejercicios de programación en Java, por laboratorio.",
      "Clases, estructuras y lógica aplicada.",
      "Repositorio público para seguir el avance del curso.",
    ],
  },
};
