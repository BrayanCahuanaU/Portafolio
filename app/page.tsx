import Link from "next/link";
import { getProjects } from "./data/projects";
import { stackLabel } from "./lib/project-format";
import { MaskedLines } from "./components/masked-heading";
import { Reveal, Stagger, StaggerItem } from "./components/reveal";
import { Magnetic } from "./components/magnetic";
import { Marquee } from "./components/marquee";
import { HeroVisual } from "./components/hero-visual";
import { ProjectArtwork } from "./components/project-artwork";
import { ArrowRight, ArrowUpRight } from "./components/icons";

const services = [
  {
    title: "Desarrollo web",
    text: "Armo la interfaz, la conecto a la base de datos y la subo. HTML, CSS, JavaScript, React, Next.js, PHP y MySQL.",
    tags: ["React", "Next.js", "PHP", "MySQL"],
  },
  {
    title: "Soporte TI",
    text: "Instalo, configuro y revivo equipos. También recupero datos cuando alguien borró lo que no debía. Explico qué pasó en lenguaje normal, no en siglas.",
    tags: ["Windows", "Linux", "Hardware", "Usuarios"],
  },
  {
    title: "Redes e infraestructura",
    text: "Redes de casa y de oficina: cableado, routers y configuración de equipos. Dejo un documento con lo que hice para que el siguiente no empiece de cero.",
    tags: ["Cisco", "Redes", "Infraestructura", "Documentación"],
  },
];

export default async function Home() {
  const projects = await getProjects();
  const featured = projects.slice(0, 3);

  return (
    <main>
      <section className="hero">
        <HeroVisual />
        <div className="container hero__inner">
          <div className="hero__copy">
            <h1 className="hero__title" aria-label="Brayan Cahuana, cawibycat">
              <MaskedLines
                lines={[
                  "Brayan",
                  "Cahuana",
                  <span key="handle" className="serif">
                    cawibycat.
                  </span>,
                ]}
              />
            </h1>

            <p className="hero__lead">
              Estudio Ingeniería de Sistemas en la UCSM. Voy por el noveno ciclo. Trabajo en
              soporte TI (equipos, redes, lo que haga falta) y programo en Java, Kotlin, Python,
              PHP, JavaScript y React.
            </p>

            <div className="hero__actions">
              <Magnetic>
                <Link className="button primary" href="/works">
                  Ver proyectos
                  <ArrowUpRight width={18} height={18} />
                </Link>
              </Magnetic>
              <Link className="button secondary" href="/about">
                Sobre mí
                <ArrowRight width={18} height={18} />
              </Link>
            </div>

            <dl className="hero__meta">
              <div className="hero__meta-item">
                <dt>Formación</dt>
                <dd>9no ciclo · UCSM</dd>
              </div>
              <div className="hero__meta-item">
                <dt>Repositorios</dt>
                <dd>{projects.length} públicos</dd>
              </div>
              <div className="hero__meta-item">
                <dt>Experiencia</dt>
                <dd>Soporte TI + redes</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="hero__scroll" aria-hidden="true">
          <span className="hero__scroll-line" />
          <span>Desliza para explorar</span>
        </div>
      </section>

      <Marquee />

      <section className="section statement">
        <div className="container statement__grid">
          <h2 className="statement__title">
            <MaskedLines
              onView
              lines={[
                "Escribo código,",
                "arreglo equipos",
                <span key="statement-match" className="serif statement__accent">
                  y armo redes.
                </span>,
              ]}
            />
          </h2>

          <div className="statement__body">
            <Reveal delay={0.1}>
              <p className="lead">
                Puedo hacerte una web y, si algo no prende, revisar el equipo o la red que la
                sostiene. Estudio Ingeniería de Sistemas y trabajo en soporte TI. Según el día,
                escribo una interfaz o reviso por qué un equipo no arranca.
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <dl className="spec-list">
                <div className="spec-row">
                  <dt>Formación</dt>
                  <dd>Ingeniería de Sistemas · UCSM, 9no ciclo</dd>
                </div>
                <div className="spec-row">
                  <dt>Repositorios</dt>
                  <dd>{projects.length} proyectos públicos en GitHub</dd>
                </div>
                <div className="spec-row">
                  <dt>Experiencia</dt>
                  <dd>Freelance TI, Rematazo.pe y Poder Judicial</dd>
                </div>
                <div className="spec-row">
                  <dt>Base</dt>
                  <dd>Arequipa, Perú</dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section services">
        <div className="container">
          <div className="section-head">
            <h2>Tres cosas que hago</h2>
            <p>
              Puedes pedirme una sola; si el problema está en otra, te lo digo.
            </p>
          </div>

          <div className="service-list">
            {services.map((service, index) => (
              <Reveal key={service.title} delay={index * 0.07} y={20}>
                <article className="service-row">
                  <span className="service-row__index mono">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="service-row__body">
                    <h3>{service.title}</h3>
                    <p>{service.text}</p>
                    <ul className="service-row__tags">
                      {service.tags.map((tag) => (
                        <li className="tag" key={tag}>
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <span className="service-row__arrow" aria-hidden="true">
                    <ArrowUpRight width={22} height={22} />
                  </span>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section featured">
        <div className="container">
          <div className="section-head section-head--row">
            <h2>Lo último que subí</h2>
            <Link className="text-link" href="/works">
              Ver todos los proyectos
              <ArrowRight width={16} height={16} />
            </Link>
          </div>

          {featured.length > 0 ? (
            <div className="featured-grid">
              {featured.map((project, index) => (
                <Reveal
                  key={project.slug}
                  className={index === 0 ? "featured-grid__wide" : undefined}
                  delay={index * 0.08}
                  y={30}
                >
                  <Link
                    className={`project-card${index === 0 ? " project-card--wide" : ""}`}
                    href={`/works/${project.slug}`}
                  >
                    <ProjectArtwork
                      title={project.title}
                      category={project.category}
                      index={index}
                      variant={index}
                      technologies={project.technologies}
                      cover={project.artwork}
                      track={project.track}
                    />
                    <div className="project-card__body">
                      <div className="project-card__meta">
                        <span>{project.category}</span>
                        <span>{project.period}</span>
                      </div>
                      <h3>{project.title}</h3>
                      {project.summary ? <p>{project.summary}</p> : null}
                      <div className="project-card__footer">
                        <span className="project-card__tech">
                          {stackLabel(project)}
                        </span>
                        <span className="project-card__arrow" aria-hidden="true">
                          <ArrowUpRight width={18} height={18} />
                        </span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          ) : (
            <Stagger className="empty-state">
              <StaggerItem>
                <p className="lead">
                  GitHub no está respondiendo ahora mismo. Mientras vuelve, puedes ver los repos
                  en mi perfil.
                </p>
              </StaggerItem>
            </Stagger>
          )}
        </div>
      </section>

      <section className="cta">
        <div className="cta__plate" aria-hidden="true" />
        <div className="cta__orb" aria-hidden="true" />
        <div className="container cta__inner">
          <Reveal>
            <h2>
              Cuéntame <span className="serif">qué pasa.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="lead">
              Puede ser una web nueva, una computadora que no arranca o una red que se cae cada
              tarde. Escríbeme y vemos por dónde empezar.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="cta__actions">
              <Magnetic>
                <a className="button primary" href="mailto:cahuanabrayan123@gmail.com">
                  Escríbeme
                  <ArrowUpRight width={18} height={18} />
                </a>
              </Magnetic>
              <a
                className="button secondary"
                href="https://wa.me/51997767502"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
                <ArrowRight width={18} height={18} />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
