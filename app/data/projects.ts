import { assignArtwork } from "../lib/artwork";
import { fetchGitHubRepos, fetchReadme, fetchCommits, type Commit } from "../lib/github";
import { enrichment, type GalleryItem } from "./projects-enrichment";
import { trackFor, type ProjectTrack } from "./project-tracks";

export type Project = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  period: string;
  duration: string;
  repository?: string;
  homepage?: string;
  technologies: string[];
  outcomes: string[];
  highlights: string[];
  gallery: GalleryItem[];
  commits: Commit[];
  developmentPeriod: { start: string; end: string };
  artwork?: string;
  track: ProjectTrack;
};

function formatDate(iso: string): string {
  try {
    const d = new Date(iso);
    return d.toLocaleDateString("es-PE", { year: "numeric", month: "short", day: "numeric" });
  } catch {
    return iso;
  }
}

function stripInlineMarkdown(text: string): string {
  return text
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/[`*_~]/g, "")
    .replace(/\s*>\s*/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function truncateSentence(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const stop = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("! "), cut.lastIndexOf("? "));
  if (stop > max * 0.5) return cut.slice(0, stop + 1);
  const space = cut.lastIndexOf(" ");
  return `${cut.slice(0, space > 0 ? space : max).trimEnd()}…`;
}

function leadParagraphFromReadme(readme: string): string | null {
  if (/create-next-app|create react app|bootstrapped with|this is a next\.?js project/i.test(readme)) {
    return null;
  }

  const withoutCode = readme.replace(/```[\s\S]*?```/g, "");
  const blocks = withoutCode.split(/\n\s*\n/);

  for (const block of blocks) {
    const raw = block.trim();
    if (!raw) continue;
    if (/^#{1,6}\s/.test(raw)) continue;
    if (/^(\[!\[|<img|<div|<p|<a\b|<picture|<h\d)/i.test(raw)) continue;
    if (/^[-*_]{3,}$/.test(raw)) continue;
    if (/^\|/.test(raw)) continue;
    if (/^>/.test(raw)) continue;
    if (/^(\d+[.)]\s|[-*+]\s)/.test(raw)) continue;

    const text = stripInlineMarkdown(raw);
    if (text.length < 40) continue;
    if (/→|->|=>/.test(text)) continue;
    if (/localhost|127\.0\.0\.1|https?:\/\//i.test(text)) continue;
    if (
      /^(git clone|npm |yarn |pnpm |cd |pip |python3? |docker |uvicorn|requisitos|instalaci[oó]n|runs? the app|open |to run|ejecuta )/i.test(
        text,
      )
    ) {
      continue;
    }
    if (
      /^(this is a next\.?js project|this project was bootstrapped|a next\.?js project|create-next-app|proyecto base|generado con|created with|built with|welcome to)/i.test(
        text,
      )
    ) {
      continue;
    }
    if (
      /^(you can|the page will|the easiest way to deploy|builds the app|this project uses|launches the|para (restaurar|ejecutar|iniciar|instalar)|to (run|start|install|restore|use))/i.test(
        text,
      )
    ) {
      continue;
    }
    if (/\b(build folder|production mode|vercel platform|deployment guide)\b/i.test(text)) {
      continue;
    }
    if (
      /\b(next\/font|app\/page\.tsx|webpack|test runner|pgrestore|pg_restore|psql|create database|npm run|yarn start)\b/i.test(
        text,
      )
    ) {
      continue;
    }
    if (/:\s*$/.test(text)) continue;

    return truncateSentence(text, 170);
  }

  return null;
}

function parseHighlightsFromReadme(readme: string): string[] {
  const withoutCode = readme.replace(/```[\s\S]*?```/g, "");
  const blocks = withoutCode.split(/\n\s*\n/);
  const highlights: string[] = [];

  const push = (value: string) => {
    const text = value.trim();
    if (text.length < 40 || text.length > 300) return;
    if (/^(https?:\/\/|!\[)/.test(text)) return;
    if (highlights.includes(text)) return;
    highlights.push(text);
  };

  for (const block of blocks) {
    const raw = block.trim();
    if (!raw) continue;
    if (/^#{1,6}\s/.test(raw)) continue;
    if (/^(\[!\[|<img|<div|<p|<a\b)/.test(raw)) continue;
    if (/^[-*_]{3,}$/.test(raw)) continue;
    if (/^\|/.test(raw)) continue;

    const body = stripInlineMarkdown(raw.replace(/^[>\-*+\d.\s]+/, ""));
    if (body.length < 40) continue;
    if (/^(git clone|npm |yarn |pnpm |cd |requisitos|instalaci[oó]n)/i.test(body)) continue;
    if (/^(abre la app|toca |pulsa |ejecuta |c[oó]mo (usar|utilizar)|pasos?\b)/i.test(body)) {
      continue;
    }

    const pieces = body
      .split(/\s+[-•]\s+/)
      .map((piece) => piece.trim())
      .filter(Boolean);

    for (const piece of pieces) {
      if (highlights.length >= 5) break;
      const cut = piece.slice(0, 300);
      const stop = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("! "), cut.lastIndexOf("? "));
      push(piece.length > 300 && stop > 80 ? cut.slice(0, stop + 1) : piece);
    }

    if (highlights.length >= 5) break;
  }

  return highlights;
}

function buildProject(
  repo: {
    name: string;
    description: string | null;
    html_url: string;
    topics: string[];
    language: string | null;
    homepage: string | null;
    created_at: string;
    pushed_at: string;
  },
  readme: string | null,
  commits: Commit[],
): Project {
  const enriched = enrichment[repo.name];
  const slug = repo.name.toLowerCase().replace(/[^a-z0-9-]/g, "-");
  const title = repo.name;

  const languages = enriched?.technologies ?? [
    ...repo.topics,
    ...(repo.language ? [repo.language] : []),
  ];

  const highlights =
    enriched?.highlights ??
    (readme ? parseHighlightsFromReadme(readme) : []);

  const readmeLead = readme ? leadParagraphFromReadme(readme) : null;

  const pushedYear = repo.pushed_at
    ? String(new Date(repo.pushed_at).getFullYear())
    : "Proyecto";

  return {
    slug,
    title,
    category: enriched?.category ?? repo.language ?? "Repositorio",
    summary:
      repo.description ??
      enriched?.outcomes?.[0] ??
      readmeLead ??
      "",
    description:
      repo.description ??
      enriched?.outcomes?.join(". ") ??
      readmeLead ??
      "El repo no tiene descripción. El código y los commits están en GitHub.",
    period: enriched?.period ?? pushedYear,
    duration: enriched?.duration ?? "",
    repository: repo.html_url,
    homepage: repo.homepage ?? undefined,
    technologies: languages,
    outcomes: enriched?.outcomes ?? [],
    highlights,
    gallery: enriched?.gallery ?? [],
    commits,
    developmentPeriod: {
      start: formatDate(repo.created_at),
      end: formatDate(repo.pushed_at),
    },
    track: trackFor(repo.name, repo.language),
  };
}

function buildFromEnrichmentOnly(): Project[] {
  return Object.entries(enrichment).map(([name, data]) => {
    const slug = name.toLowerCase().replace(/[^a-z0-9-]/g, "-");
    return {
      slug,
      title: name,
      category: data.category ?? "Proyecto",
      summary: data.outcomes?.[0] ?? "Repositorio en GitHub",
      description: data.outcomes?.join(". ") ?? "Repositorio en GitHub",
      period: data.period ?? "Proyecto",
      duration: data.duration ?? "",
      technologies: data.technologies ?? [],
      outcomes: data.outcomes ?? [],
      highlights: data.highlights ?? [],
      gallery: data.gallery ?? [],
      commits: [],
      developmentPeriod: { start: "", end: "" },
      track: trackFor(name, null),
    };
  });
}

export async function getProjects(): Promise<Project[]> {
  try {
    const repos = (await fetchGitHubRepos("BrayanCahuanaU")).filter(
      (repo) => repo.name !== "Certificates",
    );
    if (repos.length === 0) {
      return assignArtwork(buildFromEnrichmentOnly());
    }

    const projects: Project[] = [];
    const owner = "BrayanCahuanaU";

    for (const repo of repos) {
      let readme: string | null = null;
      if (!enrichment[repo.name]?.highlights) {
        readme = await fetchReadme(owner, repo.name).catch(() => null);
      }
      const commits = await fetchCommits(owner, repo.name);
      projects.push(buildProject(repo, readme, commits));
    }

    return assignArtwork(projects);
  } catch {
    console.warn("Failed to fetch GitHub repos. Using enrichment data only.");
    return assignArtwork(buildFromEnrichmentOnly());
  }
}

export async function getProject(slug: string): Promise<Project | null> {
  const projects = await getProjects();
  return projects.find((p) => p.slug === slug) ?? null;
}
