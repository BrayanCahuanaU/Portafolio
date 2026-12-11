import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjects } from "../../data/projects";
import { getTechIcon } from "../../lib/tech-icons";
import { CommitTimeline } from "../../components/commit-timeline";
import { Expandable } from "../../components/expandable";
import { ProjectArtwork } from "../../components/project-artwork";
import { Reveal } from "../../components/reveal";
import { ArrowLeft, ArrowUpRight } from "../../components/icons";

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const projects = await getProjects();
  const index = projects.findIndex((item) => item.slug === slug);
  const project = projects[index];

  if (!project) {
    notFound();
  }

  const nextProject = projects.length > 1 ? projects[(index + 1) % projects.length] : null;

  return (
    <main className="detail-page">
      <div className="container detail-back">
        <Link href="/works" className="back-link">
          <ArrowLeft width={16} height={16} />
          Todos los proyectos
        </Link>
      </div>

      <section className="detail-hero">
        <div className="container detail-hero__grid">
          <div className="detail-hero__copy">
            <Reveal>
              <h1>{project.title}</h1>
            </Reveal>

            <Reveal delay={0.08}>
              <dl className="detail-meta">
                <div>
                  <dt>Tipo</dt>
                  <dd>{project.track}</dd>
                </div>
                <div>
                  <dt>Periodo</dt>
                  <dd>{project.period}</dd>
                </div>
                <div>
                  <dt>{project.duration ? "Duración" : "Última actividad"}</dt>
                  <dd>
                    {project.duration ||
                      project.developmentPeriod.end ||
                      project.developmentPeriod.start ||
                      "—"}
                  </dd>
                </div>
                <div>
                  <dt>Commits</dt>
                  <dd>{project.commits.length > 0 ? project.commits.length : "—"}</dd>
                </div>
              </dl>
            </Reveal>

            <Reveal delay={0.14}>
              <Expandable maxHeight={150} fade="base">
                <p className="lead">{project.description}</p>
              </Expandable>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="detail-actions">
                {project.repository ? (
                  <a
                    className="button primary"
                    href={project.repository}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Ver repositorio
                    <ArrowUpRight width={18} height={18} />
                  </a>
                ) : null}
                {project.homepage ? (
                  <a
                    className="button secondary"
                    href={project.homepage}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Ver en producción
                    <ArrowUpRight width={18} height={18} />
                  </a>
                ) : null}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} y={34} className="detail-hero__art">
            <ProjectArtwork
              title={project.title}
              category={project.category}
              index={index}
              variant={index}
              technologies={project.technologies}
              cover={project.artwork}
              track={project.track}
            />
          </Reveal>
        </div>
      </section>

      <section className="detail-section">
        <div className="container">
          <div className="detail-section__head">
            <h2>Historial de commits</h2>
            <span className="mono">GitHub</span>
          </div>
          <CommitTimeline commits={project.commits} />
        </div>
      </section>

      {project.technologies.length > 0 ? (
        <section className="detail-section">
          <div className="container">
            <div className="detail-section__head">
              <h2>Con qué está hecho</h2>
              <span className="mono">Stack</span>
            </div>
            <div className="tech-grid">
              {project.technologies.map((tech) => (
                <div className="tech-chip" key={tech}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- icono SVG de 26px, no necesita optimización */}
                  <img
                    className="tech-icon"
                    src={getTechIcon(tech)}
                    alt=""
                    width={26}
                    height={26}
                    aria-hidden="true"
                  />
                  <span>{tech}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {project.highlights.length > 0 || project.outcomes.length > 0 ? (
        <section className="detail-section">
          <div className="container detail-columns">
            {project.highlights.length > 0 ? (
              <Reveal>
                <h2>Qué hace este proyecto</h2>
                <ul className="detail-list">
                  {project.highlights.map((item, itemIndex) => (
                    <li key={itemIndex}>
                      <span className="detail-list__index mono">
                        {String(itemIndex + 1).padStart(2, "0")}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ) : null}

            {project.outcomes.length > 0 ? (
              <Reveal delay={0.08}>
                <h2>Para qué sirve</h2>
                <ul className="detail-list">
                  {project.outcomes.map((outcome, outcomeIndex) => (
                    <li key={outcome}>
                      <span className="detail-list__index mono">
                        {String(outcomeIndex + 1).padStart(2, "0")}
                      </span>
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ) : null}
          </div>
        </section>
      ) : null}

      {project.gallery.length > 0 ? (
        <section className="detail-section">
          <div className="container">
            <div className="detail-section__head">
              <h2>Cómo se ve</h2>
              <span className="mono">Capturas</span>
            </div>
            <div className="gallery-grid">
              {project.gallery.map((image, imageIndex) => (
                <Reveal key={imageIndex} delay={(imageIndex % 2) * 0.08}>
                  <figure className="gallery-card">
                    <Image
                      className="gallery-image"
                      src={image.src}
                      alt={image.alt}
                      width={640}
                      height={440}
                      sizes="(max-width: 800px) 92vw, 46vw"
                    />
                    <figcaption>{image.alt}</figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {nextProject ? (
        <section className="next-project">
          <div className="container">
            <Link href={`/works/${nextProject.slug}`} className="next-project__link">
              <span className="mono">Siguiente proyecto</span>
              <div className="next-project__row">
                <h2>{nextProject.title}</h2>
                <span className="next-project__arrow" aria-hidden="true">
                  <ArrowUpRight width={28} height={28} />
                </span>
              </div>
            </Link>
          </div>
        </section>
      ) : null}
    </main>
  );
}
