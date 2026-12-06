"use client";

import { Reveal } from "./reveal";
import type { Commit } from "../lib/github";

function formatDate(iso: string): string {
  try {
    const date = new Date(iso);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = String(date.getFullYear()).slice(-2);
    return `${day}/${month}/${year}`;
  } catch {
    return iso;
  }
}

function historyInDays(commits: Commit[]): number {
  if (commits.length < 2) return 0;
  const dates = commits.map((commit) => new Date(commit.date).getTime());
  const oldest = Math.min(...dates);
  const newest = Math.max(...dates);
  return Math.max(1, Math.round((newest - oldest) / (1000 * 60 * 60 * 24)));
}

export function CommitTimeline({ commits }: { commits: Commit[] }) {
  if (commits.length === 0) {
    return (
      <p className="empty-note">
        GitHub no devolvió commits de este repo. Puedes verlos directamente en el repositorio.
      </p>
    );
  }

  const visible = commits.slice(0, 15);
  const days = historyInDays(commits);

  return (
    <div className="commit-timeline">
      <div className="commit-timeline__head">
        <span className="mono">{commits.length} commits públicos</span>
        <span className="mono">
          ≈ {days} {days === 1 ? "día" : "días"} de historial
        </span>
      </div>

      <ol className="commit-timeline__list">
        {visible.map((commit, index) => (
          <li className="commit-timeline__item" key={commit.sha}>
            <Reveal delay={index * 0.035} y={14}>
              <div className="commit-timeline__row">
                <span className="commit-timeline__dot" aria-hidden="true" />
                <time className="commit-timeline__date" dateTime={commit.date}>
                  {formatDate(commit.date)}
                </time>
                <span className="commit-timeline__message">{commit.message}</span>
                <span className="commit-timeline__sha">{commit.sha.slice(0, 7)}</span>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>

      {commits.length > visible.length ? (
        <p className="commit-timeline__more mono">
          + {commits.length - visible.length} commits más en el repositorio
        </p>
      ) : null}
    </div>
  );
}
