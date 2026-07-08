"use client";

const blobs = [
  { color: "#d8ff67", size: 400, x: "10%", y: "15%", duration: 28, delay: 0 },
  { color: "#a78bfa", size: 350, x: "70%", y: "60%", duration: 35, delay: 2 },
  { color: "#60a5fa", size: 300, x: "80%", y: "10%", duration: 32, delay: 4 },
  { color: "#f472b6", size: 280, x: "20%", y: "75%", duration: 38, delay: 1 },
  { color: "#fbbf24", size: 320, x: "50%", y: "40%", duration: 30, delay: 3 },
];

function randomFloat(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

export function BackgroundBlobs() {
  return (
    <div className="blobs-container" aria-hidden="true">
      {blobs.map((b, i) => {
        const startX = parseFloat(b.x);
        const startY = parseFloat(b.y);
        const dx = randomFloat(-12, 12);
        const dy = randomFloat(-12, 12);

        return (
          <div
            key={i}
            className="blob"
            style={{
              width: b.size,
              height: b.size,
              background: `radial-gradient(circle, ${b.color} 0%, transparent 70%)`,
              opacity: 0.15,
              left: `${startX}%`,
              top: `${startY}%`,
              animationDuration: `${b.duration}s`,
              animationDelay: `${b.delay}s`,
              "--dx": `${dx}`,
              "--dy": `${dy}`,
            } as React.CSSProperties}
          />
        );
      })}
    </div>
  );
}
