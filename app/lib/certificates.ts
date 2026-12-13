import fallback from "../data/certificates-fallback.json";

const OWNER = "BrayanCahuanaU";
const REPO = "Certificates";
const BRANCH = "main";
const RAW = `https://raw.githubusercontent.com/${OWNER}/${REPO}/${BRANCH}`;
const FILE = /\.(png|jpe?g|webp|pdf)$/i;
const IMAGE = /\.(png|jpe?g|webp)$/i;

export type CertificateKind = "image" | "pdf";

export type Certificate = {
  id: string;
  title: string;
  category: string;
  issuer: string;
  date: string;
  src: string;
  href: string;
  kind: CertificateKind;
};

const categoryOrder = [
  "Desarrollo",
  "Redes",
  "Ciberseguridad",
  "Cloud",
  "Gestión",
  "JINI",
  "TI",
  "Otros",
];

type KnownCertificate = {
  title: string;
  issuer: string;
  date: string;
};

/**
 * Titles, issuers and dates taken from the certificate itself. They cannot be
 * read from the file name, so they live here. New files keep working without
 * an entry: the name is cleaned up and the date is left empty.
 */
const known: Record<string, KnownCertificate> = {
  "Ciberseguridad/(SI) CAHUANAUTANIBRAYANALEXANDRO_CYBERSEGURIDADCCNA.pdf": {
    title: "Fundamentos de Ciberseguridad",
    issuer: "Cisco Networking Academy",
    date: "2026-08-03",
  },
  "Cloud/AWS_Academy_Graduate___Cloud_Foundations___Training_Badge_Badge20261211-20-uobj6c.pdf":
    {
      title: "AWS Academy Cloud Foundations",
      issuer: "AWS Academy",
      date: "2026-05-28",
    },
  "Desarrollo/IBMDesign20261211-21-99bjv3.pdf": {
    title: "COBOL Programming with VSCode",
    issuer: "IBM",
    date: "2026-02-15",
  },
  "Desarrollo/JavaScript_Essentials_1_certificate_brayan-cahuana-ucsm-edu-pe_e94d7645-1441-4fce-ba83-290181f9d7c6.pdf":
    {
      title: "JavaScript Essentials 1",
      issuer: "Cisco Networking Academy",
      date: "2023-06-27",
    },
  "Desarrollo/Python_Essentials_1_certificate_brayan-cahuana-ucsm-edu-pe_aac33135-a2f4-4730-8cfa-b9be047124e5.pdf":
    {
      title: "Fundamentos de Python 1",
      issuer: "Cisco Networking Academy",
      date: "2023-05-01",
    },
  "Desarrollo/Python_Essentials_2_certificate_brayan-cahuana-ucsm-edu-pe_4b51aa39-e395-484a-9d65-325d3d48af2b.pdf":
    {
      title: "Fundamentos de Python 2",
      issuer: "Cisco Networking Academy",
      date: "2024-02-01",
    },
  "Gestión/CAHUANA UTANI Brayan Alexandro.pdf": {
    title: "Academic Process Mining Fundamentals",
    issuer: "Celonis",
    date: "2025-06-27",
  },
  "Gestión/CertificatewithDescription20261211-20-wfijom.pdf": {
    title: "Process Intelligence Fundamentals",
    issuer: "Celonis",
    date: "2025-06-27",
  },
  "Gestión/GestiónProyectosMetodologíasÁgilesYLean.pdf": {
    title: "Gestión de Proyectos con Metodologías Ágiles y Enfoques Lean",
    issuer: "Fundación Telefónica",
    date: "2024-04-06",
  },
  "Jinis/JINI2023.pdf": {
    title: "Jornada Internacional de Ingeniería de Sistemas",
    issuer: "UCSM",
    date: "2023-10-01",
  },
  "Jinis/JINI2024.pdf": {
    title: "Jornada Internacional de Ingeniería de Sistemas",
    issuer: "UCSM",
    date: "2024-10-01",
  },
  "Jinis/JINI2025.pdf": {
    title: "Jornada Internacional de Ingeniería de Sistemas",
    issuer: "UCSM",
    date: "2025-11-01",
  },
  "Otros/60-BRAYAN ALEXANDRO CAHUANA UTANI.pdf": {
    title: "Soporte Técnico Remoto de Computadoras",
    issuer: "Perú Digital",
    date: "2024-08-01",
  },
  "Otros/InnovationChallenge.png": {
    title: "Innovation Challenge",
    issuer: "PUCP",
    date: "2023-12-11",
  },
  "Otros/LaboratorioEmprendimiento.png": {
    title: "Laboratorio de Emprendimiento",
    issuer: "PUCP",
    date: "2023-12-13",
  },
  "Otros/MicrosoftOfficeSpecialist2019.pdf": {
    title: "Word 2019 Associate",
    issuer: "Certiport",
    date: "2023-06-30",
  },
  "Otros/Professional Communication.pdf": {
    title: "Professional Communication",
    issuer: "Certiport",
    date: "2026-09-04",
  },
  "Redes/(CR1) BRAYAN ALEXANDRO CAHUANA UTANI-CCNA1.pdf": {
    title: "CCNA: Introducción a Redes",
    issuer: "Cisco Networking Academy",
    date: "2024-01-26",
  },
  "Redes/(CR2) BRAYAN ALEXANDRO_CAHUANA UTANI-CCNA1.pdf": {
    title: "CCNAv7: Switching, Routing, and Wireless Essentials",
    issuer: "Cisco Networking Academy",
    date: "2024-08-15",
  },
  "Redes/(CR3) BRAYAN ALEXANDRO_CAHUANA UTANI-CCNA1.pdf": {
    title: "CCNA: Redes Empresariales, Seguridad y Automatización",
    issuer: "Cisco Networking Academy",
    date: "2025-04-07",
  },
  "TI/BRAYAN ALEXANDROCAHUANA UTANI-FITI 2023-certificate.pdf": {
    title: "IT Essentials: PC Hardware and Software",
    issuer: "Cisco Networking Academy",
    date: "2023-06-30",
  },
};

function rawUrl(path: string) {
  return `${RAW}/${path
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/")}`;
}

function displayCategory(folder: string) {
  if (/^jinis$/i.test(folder)) return "JINI";
  return folder || "Otros";
}

function cleanTitle(path: string) {
  const base = path
    .split("/")
    .pop()
    ?.replace(FILE, "") ?? path;

  return base
    .replace(/\([^)]*\)/g, " ")
    .replace(/brayan[-_ ]?cahuana[-_ ]?ucsm[-_ ]?edu[-_ ]?pe/gi, " ")
    .replace(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi, " ")
    .replace(/20\d{6}-\d+-[a-z0-9]+/gi, " ")
    .replace(/certificate|withdescription/gi, " ")
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function toCertificate(path: string): Certificate {
  const knownEntry = known[path];
  const category = displayCategory(path.split("/")[0] ?? "");
  const src = rawUrl(path);

  return {
    id: path,
    title: knownEntry?.title ?? cleanTitle(path),
    category,
    issuer: knownEntry?.issuer ?? "",
    date: knownEntry?.date ?? "",
    src,
    href: src,
    kind: IMAGE.test(path) ? "image" : "pdf",
  };
}

function categoryRank(category: string) {
  const index = categoryOrder.indexOf(category);
  return index === -1 ? categoryOrder.length : index;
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
        .filter((node) => node.type === "blob" && FILE.test(node.path))
        .map((node) => node.path);
    }
  } catch {
    // The snapshot keeps the section working when GitHub is unreachable.
  }

  if (paths.length === 0) {
    paths = fallback.map((entry: { path: string }) => entry.path);
  }

  return paths.map(toCertificate).sort((a, b) => {
    const category = categoryRank(a.category) - categoryRank(b.category);
    if (category !== 0) return category;
    if (a.date !== b.date) return a.date < b.date ? 1 : -1;
    return a.title.localeCompare(b.title, "es");
  });
}

export function groupCertificates(certificates: Certificate[]) {
  const groups = new Map<string, Certificate[]>();

  for (const certificate of certificates) {
    const list = groups.get(certificate.category) ?? [];
    list.push(certificate);
    groups.set(certificate.category, list);
  }

  return [...groups.entries()]
    .map(([category, items]) => ({ category, items }))
    .sort((a, b) => categoryRank(a.category) - categoryRank(b.category));
}

export function certificateYear(certificate: Certificate) {
  return certificate.date.slice(0, 4);
}
