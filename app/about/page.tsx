import Link from "next/link";
import Image from "next/image";
import { getProjects } from "../data/projects";
import { certificateYear, getCertificates, groupCertificates } from "../lib/certificates";
import { Expandable } from "../components/expandable";
import { CertificatePreview } from "../components/certificate-preview";
import { Reveal } from "../components/reveal";
import { SkillBar } from "../components/skill-bar";
import { ArrowUpRight, CertificateIcon } from "../components/icons";

const timeline = [
  {
    year: "2022-2026",
    title: "Universidad Católica de Santa María",
    subtitle: "Ingeniería de Sistemas · Egresado 2026-II",
    description:
      "Egresé en 2026-II. Programación, matemática y lógica, con los primeros proyectos en C++ y Java. Ahí me di cuenta de que quería pasar más tiempo escribiendo código que resolviendo ejercicios a mano.",
    image: "/timeline/ucsm.jpg",
  },
  {
    year: "2023-2025",
    title: "Freelance TI",
    subtitle: "Soporte técnico",
    description:
      "Clientes particulares y negocios pequeños. Instalaba sistemas operativos y aplicaciones, hacía mantenimiento y reparaciones, y cambiaba componentes de hardware. Aprendí a diagnosticar rápido y a explicar lo que había pasado sin usar palabras que el cliente no entendiera.",
    image: "/timeline/freelance.png",
  },
  {
    year: "2025-2026",
    title: "Rematazo.pe",
    subtitle: "Auxiliar logístico de equipos de TI",
    description:
      "Recepción, clasificación y registro de laptops, PCs, switches y routers para su evaluación y venta. Revisaba el estado físico y funcional de cada equipo, instalaba sistemas y drivers, y mantenía el inventario al día.",
    image: "/timeline/rematazo.jpg",
  },
  {
    year: "2026",
    title: "Poder Judicial",
    subtitle: "Voluntariado de soporte TI",
    description:
      "Soporte presencial y remoto a usuarios internos: hardware, software y conectividad. Mantenimiento preventivo y correctivo, instalación de aplicaciones institucionales y actualización de inventarios.",
    image: "/timeline/poderjudicial.png",
  },
];

const skills = [
  { name: "HTML", icon: "/tech/html.svg", percent: 32 },
  { name: "PHP", icon: "/tech/php.svg", percent: 24 },
  { name: "CSS", icon: "/tech/css.svg", percent: 18 },
  { name: "Java", icon: "/tech/java.svg", percent: 14 },
  { name: "JavaScript", icon: "/tech/javascript.svg", percent: 5 },
  { name: "React JS", icon: "/tech/react.svg", percent: 3 },
  { name: "Next.js", icon: "/tech/nextjs.svg", percent: 2 },
  { name: "Python", icon: "/tech/python.svg", percent: 1 },
  { name: "C/C++", icon: "/tech/cpp.svg", percent: 1 },
  { name: "COBOL", icon: "/tech/cobol.svg", percent: 1 },
  { name: "MySQL", icon: "/tech/mysql.svg", percent: 1 },
  { name: "PostgreSQL", icon: "/tech/postgresql.svg", percent: 1 },
  { name: "Oracle SQL", icon: "/tech/oracle.svg", percent: 1 },
  { name: "Windows", icon: "/tech/windows.svg", percent: 1 },
  { name: "Linux", icon: "/tech/linux.svg", percent: 1 },
];

const toolGroups = [
  { label: "Web y backend", items: ["FastAPI", "JWT", "Git", "GitHub"] },
  { label: "Gestión", items: ["TOGAF", "ITIL"] },
  { label: "Datos y herramientas", items: ["Power BI", "Microsoft Office", "Agentes de IA"] },
  { label: "Idiomas", items: ["Inglés básico"] },
];

const socials = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/brayan-alexandro-cahuana-utani",
    icon: "/social-media/linkedin.svg",
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/51997767502",
    icon: "/social-media/whatsapp.svg",
  },
  {
    name: "Telegram",
    href: "https://t.me/brayancahuana",
    icon: "/social-media/telegram.svg",
  },
  {
    name: "GitHub",
    href: "https://github.com/BrayanCahuanaU",
    icon: "/social-media/github.svg",
  },
];

export default async function AboutPage() {
  const [projects, certificates] = await Promise.all([getProjects(), getCertificates()]);
  const certificateGroups = groupCertificates(certificates);

  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="container about-hero__grid">
          <Reveal className="profile-card" y={30}>
            <div className="profile-card__media">
              <Image
                src="/generated/about-desk.jpg"
                alt="Gato negro con collar lima sentado en el escritorio, identidad cawibycat"
                fill
                sizes="(max-width: 900px) 92vw, 360px"
                className="profile-card__image"
              />
              <span className="profile-card__tag mono">cawibycat</span>
            </div>
            <div className="profile-card__body">
              <h1>Brayan Cahuana</h1>
              <p className="profile-card__role">
                Egresado de Ingeniería de Sistemas · desarrollo web y soporte TI
              </p>

              <div className="profile-card__actions">
                <a className="button primary" href="mailto:cahuanabrayan123@gmail.com">
                  Email
                  <ArrowUpRight width={16} height={16} />
                </a>
                <Link className="button secondary" href="/works">
                  Proyectos
                </Link>
              </div>

              <div className="profile-card__socials" aria-label="Redes de contacto">
                {socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="profile-card__social"
                  >
                    <Image src={social.icon} alt="" width={17} height={17} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="about-hero__copy">
            <Reveal>
              <h2>
                Ingeniería de sistemas,{" "}
                <span className="serif">con las manos en la máquina.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="lead">
                Egresé de Ingeniería de Sistemas en la UCSM (2026-II). En estos años hice de todo:
                páginas web, instalación de redes, recuperación de datos y mantenimiento de equipos
                que nadie más quería tocar. Lo que más me gusta es cuando un problema que parecía
                grave termina siendo una tontería.
              </p>
            </Reveal>

            <Reveal delay={0.16}>
              <dl className="about-facts">
                <div className="about-facts__item">
                  <dt>Formación</dt>
                  <dd>Egresado 2026-II · Ingeniería de Sistemas, UCSM</dd>
                </div>
                <div className="about-facts__item">
                  <dt>Repositorios</dt>
                  <dd>{projects.length} proyectos públicos en GitHub</dd>
                </div>
                <div className="about-facts__item">
                  <dt>Experiencia</dt>
                  <dd>Freelance TI, Rematazo.pe y Poder Judicial</dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section about-section">
        <div className="container about-grid-2">
          <Reveal>
            <h2>Quién soy</h2>
            <p>
              Antes de usar una herramienta quiero saber qué hace por dentro. Por eso termino
              leyendo la documentación, mirando el código o desarmando el equipo. Cuando algo no me
              cierra, me quedo con el problema hasta entenderlo.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2>Qué hago</h2>
            <p>
              Hago páginas y sistemas con PHP, JavaScript y React, y programas sueltos en Java y
              Python. En soporte me toca instalar, mantener y armar redes. Todo lo que hago queda
              documentado.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section skills-section">
        <div className="container">
          <div className="section-head">
            <h2>Lo que uso</h2>
            <p>
              Los porcentajes salen de los lenguajes de mis repos en GitHub, no de una
              autoevaluación. Hay cosas con 1% que uso igual.
            </p>
          </div>

          <div className="skills-grid">
            {skills.map((skill) => (
              <SkillBar
                key={skill.name}
                name={skill.name}
                icon={skill.icon}
                percent={skill.percent}
              />
            ))}
          </div>

          <div className="toolset">
            {toolGroups.map((group) => (
              <div className="toolset__group" key={group.label}>
                <h3 className="mono">{group.label}</h3>
                <ul className="toolset__list">
                  {group.items.map((item) => (
                    <li className="tag" key={item}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section certifications-section">
        <div className="container">
          <div className="section-head">
            <h2>Certificados</h2>
            <p>
              {certificates.length} en total, agrupados por tema. Haz clic para abrir el
              original.
            </p>
          </div>

          <div className="cert-groups">
            {certificateGroups.map((group) => (
              <div className="cert-group" key={group.category}>
                <div className="cert-group__head">
                  <span className="cert-group__icon" aria-hidden="true">
                    <CertificateIcon category={group.category} width={18} height={18} />
                  </span>
                  <h3>{group.category}</h3>
                  <span className="cert-group__count mono">
                    {String(group.items.length).padStart(2, "0")}
                  </span>
                </div>

                <div className="cert-grid">
                  {group.items.map((certificate) => (
                    <Reveal key={certificate.id} y={18}>
                      <a
                        className="cert-card"
                        href={certificate.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span className="cert-card__frame">
                          <span className="cert-card__surface">
                            {certificate.kind === "image" ? (
                              <Image
                                src={certificate.src}
                                alt={`Certificado: ${certificate.title}`}
                                fill
                                sizes="(max-width: 560px) 92vw, (max-width: 960px) 46vw, 30vw"
                                className="cert-card__media"
                              />
                            ) : (
                              <CertificatePreview
                                src={certificate.src}
                                label={`Certificado: ${certificate.title}`}
                              />
                            )}
                          </span>
                          {certificate.kind === "pdf" ? (
                            <span className="cert-card__kind mono">PDF</span>
                          ) : null}
                        </span>
                        <span className="cert-card__body">
                          <span className="cert-card__title">{certificate.title}</span>
                          <span className="cert-card__meta mono">
                            {[certificate.issuer, certificateYear(certificate)]
                              .filter(Boolean)
                              .join(" · ")}
                          </span>
                        </span>
                      </a>
                    </Reveal>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <a
            className="text-link cert-more"
            href="https://github.com/BrayanCahuanaU/Certificates"
            target="_blank"
            rel="noopener noreferrer"
          >
            Ver el repositorio completo
            <ArrowUpRight width={15} height={15} />
          </a>
        </div>
      </section>

      <section className="section timeline-section">
        <div className="container">
          <div className="section-head">
            <h2>Cómo llegué aquí</h2>
            <p>Universidad, trabajos y un voluntariado, en orden.</p>
          </div>

          <div className="timeline">
            {timeline.map((item) => (
              <Reveal key={item.year}>
                <article className="timeline-item">
                  <div className="timeline-item__side">
                    <span className="timeline-year mono">{item.year}</span>
                    <div className="timeline-marker">
                      <Image
                        src={item.image}
                        alt={item.title}
                        width={56}
                        height={56}
                        className="timeline-logo"
                      />
                    </div>
                  </div>

                  <div className="timeline-item__content">
                    <h3>{item.title}</h3>
                    <span className="timeline-role">{item.subtitle}</span>
                    <Expandable maxHeight={84} fade="base">
                      <p>{item.description}</p>
                    </Expandable>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
