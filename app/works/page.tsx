import { getProjects } from "../data/projects";
import { Reveal } from "../components/reveal";
import { ArrowUpRight } from "../components/icons";
import { WorksExplorer, type WorksCard } from "./works-explorer";

export default async function WorksPage() {
  const projects = await getProjects();
  const cards: WorksCard[] = projects.map((project) => ({
    slug: project.slug,
    title: project.title,
    track: project.track,
    category: project.category,
    summary: project.summary,
    period: project.period,
    technologies: project.technologies,
    artwork: project.artwork,
  }));

  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <Reveal>
            <h1>
              Repos, prácticas <span className="serif">y proyectos sueltos.</span>
            </h1>
          </Reveal>
          <div className="page-hero__row">
            <Reveal delay={0.1}>
              <p className="lead">
                Aquí están los proyectos que terminé y las prácticas de la universidad. Cada uno
                tiene su README y sus commits, con lo que hice y lo que quedó a medias.
              </p>
            </Reveal>
            <Reveal delay={0.16} className="page-hero__meta">
              <span className="mono">{projects.length} proyectos</span>
              <a
                href="https://github.com/BrayanCahuanaU"
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                GitHub
                <ArrowUpRight width={15} height={15} />
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section works-section">
        <div className="container">
          <WorksExplorer projects={cards} />

          {projects.length === 0 ? (
            <p className="empty-note">
              No hay proyectos disponibles en este momento. Puedes revisar el{" "}
              <a
                className="text-link"
                href="https://github.com/BrayanCahuanaU"
                target="_blank"
                rel="noopener noreferrer"
              >
                perfil de GitHub
              </a>
              .
            </p>
          ) : null}
        </div>
      </section>
    </main>
  );
}
