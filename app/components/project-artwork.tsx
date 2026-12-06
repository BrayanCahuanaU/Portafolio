import Image from "next/image";
import { coverPool } from "../lib/artwork";

type ProjectArtworkProps = {
  title: string;
  category: string;
  index: number;
  variant?: number;
  technologies?: string[];
  cover?: string;
  track?: string;
};

export function ProjectArtwork({
  title,
  category,
  index,
  variant = 0,
  technologies = [],
  cover,
  track,
}: ProjectArtworkProps) {
  const src = cover ?? coverPool(category, technologies)[0];

  return (
    <div className={`artwork artwork--photo artwork--${variant % 5}`} aria-hidden="true">
      <Image
        src={src}
        alt=""
        fill
        sizes="(max-width: 720px) 92vw, (max-width: 1100px) 46vw, 560px"
        className="artwork__image"
      />
      <div className="artwork__veil" />
      <div className="artwork__meta">
        <span>{track ?? category}</span>
        <span>{String(index + 1).padStart(2, "0")}</span>
      </div>
      <span className="artwork__caption">{title}</span>
      <div className="artwork__bars">
        <span />
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}
