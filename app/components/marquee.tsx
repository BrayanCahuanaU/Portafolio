import type { ReactElement } from "react";
import { CodeIcon, FileIcon, NetworkIcon, WrenchIcon } from "./icons";

type MarqueeItem = {
  label: string;
  icon?: string;
  Glyph?: (props: { width: number; height: number }) => ReactElement;
};

const items: MarqueeItem[] = [
  { label: "Desarrollo web", Glyph: CodeIcon },
  { label: "Java", icon: "/tech/java.svg" },
  { label: "Soporte TI", Glyph: WrenchIcon },
  { label: "Python", icon: "/tech/python.svg" },
  { label: "Redes", Glyph: NetworkIcon },
  { label: "PHP", icon: "/tech/php.svg" },
  { label: "JavaScript", icon: "/tech/javascript.svg" },
  { label: "React", icon: "/tech/react.svg" },
  { label: "Next.js", icon: "/tech/nextjs.svg" },
  { label: "MySQL", icon: "/tech/mysql.svg" },
  { label: "Linux", icon: "/tech/linux.svg" },
  { label: "Documentación técnica", Glyph: FileIcon },
];

export function Marquee() {
  return (
    <div className="marquee">
      <div className="marquee__track">
        {[0, 1].map((copy) => (
          <div
            className="marquee__group"
            key={copy}
            aria-hidden={copy === 1 ? true : undefined}
          >
            {items.map((item) => {
              const Glyph = item.Glyph;
              return (
                <span className="marquee__item" key={`${copy}-${item.label}`}>
                  {Glyph ? (
                    <Glyph width={15} height={15} />
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element -- icono SVG de 15px
                    <img className="marquee__logo" src={item.icon} alt="" aria-hidden="true" />
                  )}
                  {item.label}
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
