import Link from "next/link";
import Image from "next/image";
import { getProjects } from "../data/projects";
import { getCertificates } from "../lib/certificates";
import { Expandable } from "../components/expandable";
import { Reveal } from "../components/reveal";
import { SkillBar } from "../components/skill-bar";
import { ArrowUpRight } from "../components/icons";

const timeline = [
  {
    year: "2022",
    title: "Universidad Católica de Santa María",
    subtitle: "Ingeniería de Sistemas",
    description:
      "Empecé la carrera. Programación, matemática y lógica, con los primeros proyectos en C++ y Java. Ahí me di cuenta de que quería pasar más tiempo escribiendo código que resolviendo ejercicios a mano.",
    image: "/timeline/ucsm.jpg",
  },
  {
    year: "2023-2025",
    title: "Freelance TI",
    subtitle: "Soporte técnico",
    description:
      "Clientes particulares y negocios pequeños. Instalaba sistemas operativos, armaba redes domésticas, recuperaba datos y hacía mantenimiento. Aprendí a diagnosticar rápido y a explicar lo que había pasado sin usar palabras que el cliente no entendiera.",
    image: "/timeline/freelance.png",
  },
  {
    year: "2025-2026",
    title: "Rematazo.pe",
    subtitle: "Auxiliar administrador TI",
    description:
      "Auxiliar de TI en una empresa de subastas online. Llevaba el inventario, configuraba y daba soporte a los equipos, y mantenía la red interna. También participé en la migración de equipos y en ordenar los procesos de soporte.",
    image: "/timeline/rematazo.jpg",
  },
  {
    year: "2026",
    title: "Poder Judicial",
    subtitle: "Voluntariado TI",
    description:
      "Voluntariado en la Corte Superior de Justicia de Arequipa. Daba soporte a los usuarios internos: instalaba equipos, resolvía problemas de conexión y ayudaba con el inventario.",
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
                Estudiante de Ingeniería de Sistemas · desarrollo web y soporte TI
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
                Estoy en noveno ciclo de Ingeniería de Sistemas en la UCSM. En estos años hice de
                todo: páginas web, instalación de redes, recuperación de datos y mantenimiento de
                equipos que nadie más quería tocar. Lo que más me gusta es cuando un problema que
                parecía grave termina siendo una tontería.
              </p>
            </Reveal>

            <Reveal delay={0.16}>
              <dl className="about-facts">
                <div className="about-facts__item">
                  <dt>Formación</dt>
                  <dd>9no ciclo · Ingeniería de Sistemas, UCSM</dd>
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
              leyendo documentación, mirando el código o desarmando el equipo. Trabajo bien en
              equipo, aunque también me gusta quedarme con un problema hasta entenderlo.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2>Qué hago</h2>
            <p>
              Desarrollo web con PHP, JavaScript y React, y programas sueltos en Java y Python.
              También hago soporte: instalación, mantenimiento y redes. Y documento lo que hago,
              para que no quede solo en mi cabeza.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section skills-section">
        <div className="container">
          <div className="section-head">
            <h2>Lo que uso</h2>
            <p>
              Los porcentajes salen de los lenguajes de mis repos en GitHub. No es una
              autoevaluación, así que hay cosas con 1% que igual uso.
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
        </div>
      </section>

      <section className="section certifications-section">
        <div className="container">
          <div className="section-head">
            <h2>Cursos y certificados</h2>
            <p>
              Los que ya están escaneados. Si quieres ver los demás, quedan en el repositorio.
            </p>
          </div>

          <div className="cert-gallery">
            {certificates.map((certificate, index) => (
              <Reveal key={certificate.id} delay={(index % 2) * 0.08}>
                <a
                  className="cert-shot"
                  href={certificate.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="cert-shot__frame">
                    <span className="cert-shot__mat">
                      <Image
                        src={certificate.src}
                        alt={`Certificado: ${certificate.title}`}
                        fill
                        sizes="(max-width: 720px) 92vw, (max-width: 1100px) 46vw, 560px"
                        className="cert-shot__image"
                      />
                    </span>
                  </span>
                  <span className="cert-shot__caption">
                    <span className="cert-shot__text">
                      <span className="cert-shot__category mono">{certificate.category}</span>
                      <span className="cert-shot__title">{certificate.title}</span>
                    </span>
                    <ArrowUpRight width={17} height={17} />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>

          <a
            className="text-link cert-gallery__more"
            href="https://github.com/BrayanCahuanaU/Certificates"
            target="_blank"
            rel="noopener noreferrer"
          >
            Ver repositorio de certificados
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
