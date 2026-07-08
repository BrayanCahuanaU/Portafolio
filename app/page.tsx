import Link from "next/link";
import Image from "next/image";
import { getProjects } from "./data/projects";
import { Expandable } from "./components/expandable";

export default async function Home() {
  const projects = await getProjects();
  const featured = projects.slice(0, 3);

  return (
    <main>
      <section className="section hero">
        <div className="container hero-grid editorial">
          <div className="stack hero-copy">
            <p className="eyebrow">Ingenieria de Sistemas / Desarrollo de Software / Soporte TI</p>
            <h1>Brayan Alexandro Cahuana Utani.</h1>
            <p className="lead">
              Estoy en noveno ciclo de Ingeniería de Sistemas en la UCSM y, sí, combino el soporte TI
              con el desarrollo de software porque me gusta entender la tecnología de cabo a rabo.
              Trabajo con Java, Kotlin, Python, PHP, JavaScript y React — y cada proyecto me enseña algo nuevo.
            </p>
            <div className="actions">
              <Link className="button primary" href="/works">
                Proyectos
              </Link>
              <Link className="button secondary" href="/about">
                Sobre mi
              </Link>
            </div>
          </div>
          <div className="portrait-panel" aria-label="Identidad visual del portfolio">
            <img src="/img/cat-developer.jpg" alt="Brayan Alexandro Cahuana Utani" />
          </div>
        </div>
      </section>

      <section className="section intro-band">
        <div className="container split">
          <div>
            <p className="eyebrow">Perfil</p>
            <h2>Construyo software.</h2>
            <h2>Administro TI.</h2>
            <h2>Conecto redes.</h2>
            <p className="lead" style={{ marginTop: 20 }}>
              Básicamente, soy el que puede ayudarte tanto con una página web como con un servidor que no prende.
            </p>
          </div>
          <div className="hero-panel" aria-label="Resumen del portfolio">
            <div>
              <Image
                src="/img/icon-study.svg"
                alt=""
                width={32}
                height={32}
                className="metric-icon"
                aria-hidden="true"
              />
              <span className="metric">9no</span>
              <p>de Ingeniería de Sistemas en la UCSM — ya casi en la recta final</p>
            </div>
            <div>
              <Image
                src="/img/icon-repo.svg"
                alt=""
                width={32}
                height={32}
                className="metric-icon"
                aria-hidden="true"
              />
              <span className="metric">10</span>
              <p>repositorios públicos en GitHub — mi rincón de código, prácticas y experimentos</p>
            </div>
            <div>
              <Image
                src="/img/icon-it.svg"
                alt=""
                width={32}
                height={32}
                className="metric-icon"
                aria-hidden="true"
              />
              <span className="metric">TI</span>
              <p>de experiencia en soporte TI — he instalado, configurado y rescatado equipos de todo tipo</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section muted">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">GitHub</p>
            <h2>Proyectos destacados</h2>
          </div>
          <div className="work-grid">
            {featured.map((project, i) => (
              <Link className="work-card" href={`/works/${project.slug}`} key={project.slug}>
                <div className={`work-preview variant-${i}`} />
                <span>{project.category}</span>
                <h3>{project.title}</h3>
                <Expandable maxHeight={60}>
                  <p>{project.summary}</p>
                </Expandable>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
