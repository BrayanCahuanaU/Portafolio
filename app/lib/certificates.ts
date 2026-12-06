import fallback from "../data/certificates-fallback.json";

const OWNER = "BrayanCahuanaU";
const REPO = "Certificates";
const BRANCH = "main";
const IMAGE = /\.(png|jpe?g|webp)$/i;

export type Certificate = {
  id: string;
  title: string;
  category: string;
  src: string;
  href: string;
};

const titleOverrides: Record<string, string> = {
  "Otros/InnovationChallenge.png": "Innovation Challenge · PUCP",
  "Otros/LaboratorioEmprendimiento.png": "Laboratorio de Emprendimiento",
};

const localGestion: Certificate = {
  id: "local-gestion",
  title: "Gestión de Proyectos con Metodologías Ágiles y Lean",
  category: "Gestión",
  src: "/certifications/GestiónProyectosMetodologíasÁgilesYLean.png",
  href: "/certifications/GestiónProyectosMetodologíasÁgilesYLean.png",
};

function rawUrl(path: string) {
  return `https://raw.githubusercontent.com/${OWNER}/${REPO}/${BRANCH}/${path
    .split("/")
    .map(encodeURIComponent)
    .join("/")}`;
}

function titleFromPath(path: string) {
  if (titleOverrides[path]) return titleOverrides[path];

  const name = path.split("/").pop()?.replace(IMAGE, "") ?? path;
  return name
    .replace(/([a-záéíóúñ])([A-ZÁÉÍÓÚÑ])/g, "$1 $2")
    .replace(/([A-Za-zÁÉÍÓÚÑ])(\d)/g, "$1 $2")
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function categoryFromPath(path: string) {
  const folder = path.split("/")[0] ?? "";
  if (/gesti[oó]n/i.test(folder)) return "Gestión";
  if (/jini/i.test(folder)) return "JINI";
  if (/otros/i.test(folder)) return "Otros";
  return folder || "Certificados";
}

function toCertificate(path: string): Certificate {
  const src = rawUrl(path);
  return {
    id: path,
    title: titleFromPath(path),
    category: categoryFromPath(path),
    src,
    href: src,
  };
}

export async function getCertificates(): Promise<Certificate[]> {
  let paths: string[] = [];

  try {
    const token = process.env.GITHUB_TOKEN;
    const res = await fetch(
      `https://api.github.com/repos/${OWNER}/${REPO}/git/trees/${BRANCH}?recursive=1`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        next: { revalidate: 600 },
      },
    );

    if (res.ok) {
      const data: { tree?: { path: string; type: string }[] } = await res.json();
      paths = (data.tree ?? [])
        .filter((node) => node.type === "blob" && IMAGE.test(node.path))
        .map((node) => node.path);
    }
  } catch {
    // The snapshot below keeps the section working if GitHub is unreachable.
  }

  if (paths.length === 0) {
    paths = fallback.map((entry: { path: string }) => entry.path);
  }

  const certificates = paths.map(toCertificate);
  const repoHasGestion = paths.some((path) => /^gesti[oó]n\//i.test(path));

  if (!repoHasGestion) {
    certificates.push(localGestion);
  }

  return certificates.sort(
    (a, b) => a.category.localeCompare(b.category, "es") || a.title.localeCompare(b.title, "es"),
  );
}
