"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useMemo, useState } from "react";
import { ArrowUpRight } from "../components/icons";
import { ProjectArtwork } from "../components/project-artwork";
import { stackLabel } from "../lib/project-format";
import { trackOrder, type ProjectTrack } from "../data/project-tracks";

export type WorksCard = {
  slug: string;
  title: string;
  track: ProjectTrack;
  category: string;
  summary: string;
  period: string;
  technologies: string[];
  artwork?: string;
};

type Filter = "Todos" | ProjectTrack;

const ease = [0.23, 1, 0.32, 1] as const;

export function WorksExplorer({ projects }: { projects: WorksCard[] }) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<Filter>("Todos");

  const counts = useMemo(() => {
    const result = new Map<ProjectTrack, number>();
    for (const project of projects) {
      result.set(project.track, (result.get(project.track) ?? 0) + 1);
    }
    return result;
  }, [projects]);

  const filters: Filter[] = [
    "Todos",
    ...trackOrder.filter((track) => (counts.get(track) ?? 0) > 0),
  ];

  const filtered =
    active === "Todos" ? projects : projects.filter((project) => project.track === active);

  return (
    <>
      <div className="works-filter" role="group" aria-label="Filtrar proyectos por tipo">
        {filters.map((filter) => {
          const count = filter === "Todos" ? projects.length : (counts.get(filter) ?? 0);
          return (
            <button
              key={filter}
              type="button"
              className="works-filter__button"
              aria-pressed={active === filter}
              onClick={() => setActive(filter)}
            >
              <span>{filter}</span>
              <span className="works-filter__count">{String(count).padStart(2, "0")}</span>
            </button>
          );
        })}
      </div>

      <motion.div layout={!reduce} className="works-grid">
        <AnimatePresence initial={false} mode="popLayout">
          {filtered.map((project, index) => {
            const order = projects.findIndex((item) => item.slug === project.slug);
            return (
              <motion.div
                key={project.slug}
                layout={reduce ? false : "position"}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, scale: 0.97 }}
                transition={{
                  duration: 0.34,
                  ease,
                  delay: reduce ? 0 : Math.min(index * 0.02, 0.14),
                }}
              >
                <Link className="project-card project-card--grid" href={`/works/${project.slug}`}>
                  <ProjectArtwork
                    title={project.title}
                    category={project.category}
                    index={order}
                    variant={order}
                    technologies={project.technologies}
                    cover={project.artwork}
                    track={project.track}
                  />
                  <div className="project-card__body">
                    <div className="project-card__meta">
                      <span>{project.category}</span>
                      <span>{project.period}</span>
                    </div>
                    <h2>{project.title}</h2>
                    {project.summary ? (
                      <p className="project-card__summary">{project.summary}</p>
                    ) : null}
                    <div className="project-card__footer">
                      <span className="project-card__tech">{stackLabel(project)}</span>
                      <span className="project-card__arrow" aria-hidden="true">
                        <ArrowUpRight width={18} height={18} />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      <p className="works-filter__status" role="status">
        {filtered.length} {filtered.length === 1 ? "proyecto" : "proyectos"}
        {active === "Todos" ? "" : ` en ${active}`}.
      </p>
    </>
  );
}
