const items = [
  "Desarrollo web",
  "Soporte TI",
  "Redes",
  "Java",
  "Python",
  "React",
  "Next.js",
  "PHP",
  "SQL",
  "Linux",
  "Git",
  "Documentación técnica",
];

export function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {[0, 1].map((copy) => (
          <div className="marquee__group" key={copy}>
            {items.map((item) => (
              <span className="marquee__item" key={`${copy}-${item}`}>
                <span className="marquee__dot" />
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
