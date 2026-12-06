const covers = {
  web: "/generated/cover-web.jpg",
  support: "/generated/cover-support.jpg",
  network: "/generated/cover-network.jpg",
  security: "/generated/cover-security.jpg",
  java: "/generated/cover-java.jpg",
  data: "/generated/cover-data.jpg",
  circuit: "/generated/cover-circuit.jpg",
};

const fallbackOrder = ["web", "support", "network", "security", "java", "data", "circuit"];

const pools: { match: RegExp; order: string[] }[] = [
  { match: /seguridad|security|crypto|ethical/, order: ["security", "data", "circuit"] },
  { match: /red|network|infra|cisco|conmut|enrut/, order: ["network", "data", "circuit"] },
  { match: /soporte|hardware|windows|linux|mantenimiento/, order: ["support", "circuit", "web"] },
  { match: /kotlin|android/, order: ["java", "circuit", "security"] },
  { match: /\bjava\b|cobol|c\+\+/, order: ["java", "circuit", "web"] },
  {
    match: /php|html|css|javascript|typescript|react|next|web|vue/,
    order: ["web", "circuit", "java", "support"],
  },
  { match: /python|sql|mysql|postgres|oracle|datos|data/, order: ["data", "circuit", "network"] },
];

export function coverPool(category: string, technologies: string[]) {
  const haystack = `${category} ${technologies.join(" ")}`.toLowerCase();
  const order = pools.find((pool) => pool.match.test(haystack))?.order ?? fallbackOrder;
  return order.map((key) => covers[key as keyof typeof covers]);
}

/**
 * Walks the project list in display order and rotates within each category so
 * two cards next to each other never share the same cover. The result is stored
 * on the project, which keeps home, works and detail in sync.
 */
export function assignArtwork<T extends { category: string; technologies: string[] }>(
  projects: T[],
): (T & { artwork: string })[] {
  const recent: string[] = [];
  const cursors = new Map<string, number>();

  return projects.map((project) => {
    const pool = coverPool(project.category, project.technologies);
    const poolKey = pool.join("|");
    let cursor = cursors.get(poolKey) ?? 0;
    let cover = pool[cursor % pool.length];

    // Skip any cover used by the last few cards so the grid never looks like it
    // is repeating itself, then advance the category cursor past the pick.
    for (let step = 0; step < pool.length; step += 1) {
      const candidate = pool[(cursor + step) % pool.length];
      if (!recent.includes(candidate)) {
        cursor += step;
        cover = candidate;
        break;
      }
    }

    cursors.set(poolKey, cursor + 1);
    recent.push(cover);
    if (recent.length > 3) recent.shift();

    return { ...project, artwork: cover };
  });
}
