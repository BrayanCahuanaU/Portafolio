import Link from "next/link";
import { getProjects } from "../data/projects";
import { Expandable } from "../components/expandable";

export default async function WorksPage() {
  const projects = await getProjects();
  return (
    <main>
      <section className="section hero compact">
        <div className="container stack">
          <p className="eyebrow">Proyectos</p>
          <h1>Repositorios y practicas que puedes visualizar.</h1>
          <p className="lead">
            Cada proyecto aquí representa algo que aprendí, probé o construí.
            Dale un vistazo y ve lo que encontré por el camino.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container work-grid">
          {projects.map((project, i) => (
            <Link className="work-card large" href={`/works/${project.slug}`} key={project.slug}>
              <div className={`work-preview variant-${i % 5}`} />
              <span>{project.category}</span>
              <h2>{project.title}</h2>
              <Expandable maxHeight={72}>
                <p>{project.summary}</p>
              </Expandable>
              <small>{project.period}</small>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
