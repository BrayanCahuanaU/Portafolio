import Link from "next/link";
import Image from "next/image";
import { Expandable } from "../components/expandable";

const timeline = [
  {
    year: "2022",
    title: "Universidad Catolica de Santa Maria",
    subtitle: "Ingenieria de Sistemas",
    description:
      "Inicio de la carrera universitaria con cursos fundamentales de programación, matemáticas y lógica. " +
      "Primeros proyectos académicos en C++ y Java que despertaron mi interés por el desarrollo de software.",
    image: "/timeline/ucsm.jpg",
  },
  {
    year: "2023 - 2025",
    title: "Freelance TI",
    subtitle: "Soporte tecnico",
    description:
      "Atención a clientes particulares y pequeños negocios: instalación de sistemas operativos, " +
      "configuración de redes domésticas, recuperación de datos y mantenimiento preventivo de equipos. " +
      "Esta etapa me enseñó a diagnosticar problemas bajo presión y a comunicar soluciones técnicas a usuarios no especializados.",
    image: "/timeline/freelance.png",
  },
  {
    year: "2025 - 2026",
    title: "Rematazo.pe",
    subtitle: "Auxiliar administrador TI",
    description:
      "Administración de infraestructura tecnológica en una empresa de subastas online. " +
      "Responsable del inventario, configuración y soporte de equipos informáticos, así como del mantenimiento " +
      "de la red interna. Participé en la migración de equipos y la estandarización de procesos de soporte.",
    image: "/timeline/rematazo.jpg",
  },
  {
    year: "2026",
    title: "Poder Judicial",
    subtitle: "Voluntariado TI",
    description:
      "Voluntariado en la Corte Superior de Justicia de Arequipa (CSJA), brindando soporte técnico " +
      "a usuarios internos. Instalación y configuración de equipos, resolución de incidencias de conectividad " +
      "y apoyo en la gestión de inventario tecnológico. Una experiencia que reforzó mi compromiso con el servicio público.",
    image: "/timeline/poderjudicial.png",
  },
];

const certifications = [
  {
    category: "Desarrollo",
    icon: "/img/cert-dev.svg",
    description: "Cosas que he aprendido sobre programación y metodologías ágiles.",
    items: [
      {
        name: "AWS Academy Cloud Foundations",
        image: "/certifications/GestiónProyectosMetodologíasÁgilesYLean.png",
      },
      {
        name: "IBM COBOL Programming with VSCode",
        image: "/certifications/GestiónProyectosMetodologíasÁgilesYLean.png",
      },
      {
        name: "Gestion de Proyectos con Metodologias Agiles y Lean",
        image: "/certifications/GestiónProyectosMetodologíasÁgilesYLean.png",
      },
    ],
  },

  {
    category: "Redes",
    icon: "/img/cert-net.svg",
    description: "Infraestructura, conmutación, enrutamiento y seguridad de redes.",
    items: [
      {
        name: "Cisco CCNA: Introduction to Networks",
        image: "/certifications/GestiónProyectosMetodologíasÁgilesYLean.png",
      },
      {
        name: "Cisco CCNA: Switching, Routing, and Wireless Essentials",
        image: "/certifications/GestiónProyectosMetodologíasÁgilesYLean.png",
      },
      {
        name: "Cisco CCNA: Redes Empresariales, Seguridad y Automatizacion",
        image: "/certifications/GestiónProyectosMetodologíasÁgilesYLean.png",
      },
    ],
  },

  {
    category: "Procesos y Gestion",
    icon: "/img/cert-process.svg",
    description: "Optimización de procesos con herramientas modernas.",
    items: [
      {
        name: "Celonis Process Management Foundations",
        image: "/certifications/GestiónProyectosMetodologíasÁgilesYLean.png",
      },
    ],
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

export default function AboutPage() {
  return (
    <main className="about-page">
      <section className="section about-shell">
        <div className="container about-layout">
          <aside className="profile-column" aria-label="Resumen personal">
            <div className="profile-summary">
              <h1>Brayan Alexandro Cahuana Utani</h1>
              <p>Ingeniero de sistemas en formacion, Arequipa, Peru.</p>
            </div>
            <div className="profile-links">
              <a href="mailto:cahuanabrayan123@gmail.com">Email</a>
              <Link href="/works">Trabajos</Link>
            </div>
            <div className="profile-socials" aria-label="Redes de contacto">
              <a
                href="http://linkedin.com/in/brayan-cahuana"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image src="/social-media/linkedin.svg" alt="LinkedIn" width={20} height={20} />
              </a>
              <a
                href="https://wa.me/51987654321"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image src="/social-media/whatsapp.svg" alt="WhatsApp" width={20} height={20} />
              </a>
              <a
                href="https://t.me/brayancahuana"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image src="/social-media/telegram.svg" alt="Telegram" width={20} height={20} />
              </a>
              <a
                href="https://facebook.com/brayancahuana"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image src="/social-media/facebook.svg" alt="Facebook" width={20} height={20} />
              </a>
            </div>
          </aside>

          <div className="about-content">
            <section className="about-section hero-copy">
              <p className="eyebrow">Un poco sobre mí</p>
              <h2>Ingenieria de sistemas</h2>
              <p className="lead">
                Si tuviera que resumirme en una frase: me encanta la tecnología y no me gusta dejar
                problemas sin resolver. Estoy en noveno ciclo de Ingeniería de Sistemas en la UCSM
                y he tenido la suerte de probar de todo un poco — desde escribir código hasta poner
                en marcha equipos que nadie más quería tocar.
              </p>
            </section>

            <section className="about-section">
              <p className="eyebrow">Resumen</p>
              <div className="about-copy-grid">
                <article>
                  <h3>Quien soy</h3>
                  <p>
                    Soy de los que prefiere entender cómo funciona algo antes de usarlo.
                    Me gusta trabajar en equipo, pero también perderme resolviendo un problema
                    por mi cuenta. Cada proyecto, por pequeño que sea, lo trato como una
                    oportunidad para aprender.
                  </p>
                </article>
                <article>
                  <h3>Que hago</h3>
                  <p>
                    Hago de todo un poco, siempre dentro del mundo TI: desarrollo web con PHP,
                    JavaScript y React; programas en Java y Python; soporte técnico integral
                    (instalación, mantenimiento, redes); y si necesitas documentación técnica
                    bien hecha, también puedo con eso.
                  </p>
                </article>
              </div>
            </section>

            <section className="about-section one-columns flat">
              <div>
                <p className="eyebrow">Stack</p>
                <h2>Competencias tecnicas</h2>
                <p className="stack-note">
                  Esto es más o menos lo que uso, medido por mi actividad en GitHub y lo que
                  hago en el día a día.
                </p>
                <div className="skill-list">
                  {skills.map((item) => (
                    <article className="skill-card" key={item.name}>
                      <div className="skill-header">
                        <Image src={item.icon} alt="" aria-hidden="true" width={44} height={44} />
                        <div>
                          <h3>{item.name}</h3>
                          <span>{item.percent}%</span>
                        </div>
                      </div>
                      <div
                        className="skill-meter"
                        aria-label={`${item.name}: ${item.percent}%`}
                      >
                        <span style={{ width: `${item.percent}%` }} />
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            <section className="about-section">
              <p className="eyebrow">Certificaciones</p>
              <h2>Formacion complementaria</h2>

              <div className="certification-groups">
                {certifications.map((group) => (
                  <div className="certification-group" key={group.category}>

                    <div className="certification-group-header">
                      <Image
                        src={group.icon}
                        alt=""
                        width={32}
                        height={32}
                        aria-hidden="true"
                        className="cert-category-icon"
                      />
                      <div>
                        <h3>{group.category}</h3>
                        <p className="cert-category-desc">{group.description}</p>
                      </div>
                    </div>

                    <div className="certification-flex">
                      {group.items.map((item) => (
                        <article className="cert-card" key={item.name}>
                          <div className="cert-image-wrapper">
                            <Image
                              src={item.image}
                              alt={item.name}
                              width={56}
                              height={56}
                              className="cert-image"
                            />
                          </div>

                          <div className="cert-content">
                            <h4>{item.name}</h4>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="about-section">
              <p className="eyebrow">Timeline</p>
              <h2>Evolución</h2>

              <div className="timeline-modern">
                {timeline.map((item) => (
                  <article className="timeline-item" key={item.year}>
                    <div className="timeline-marker">
                      <Image
                        src={item.image}
                        alt={item.title}
                        width={56}
                        height={56}
                        className="timeline-logo"
                      />
                    </div>

                    <div className="timeline-content">
                      <span className="timeline-year">{item.year}</span>

                      <h3>{item.title}</h3>

                      <span className="timeline-role">
                        {item.subtitle}
                      </span>

                      <Expandable maxHeight={72}>
                        <p>{item.description}</p>
                      </Expandable>
                    </div>
                  </article>
                ))}
              </div>
            </section>

          </div>
        </div>
      </section>
    </main>
  );
}
