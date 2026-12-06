import type { Metadata, Viewport } from "next";
import { Instrument_Serif, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { Footer } from "./components/footer";
import { Navbar } from "./components/navbar";
import { BackgroundBlobs } from "./components/background-blobs";
import { CursorGlow } from "./components/cursor-glow";
import { ScrollProgress } from "./components/scroll-progress";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Brayan Cahuana | Ingeniería de Sistemas",
  description:
    "Portafolio de Brayan Cahuana (cawibycat). Estudiante de Ingeniería de Sistemas en la UCSM: desarrollo web, soporte TI y redes en Arequipa.",
  metadataBase: new URL("https://cawibycat.dev"),
  openGraph: {
    title: "Brayan Cahuana | Ingeniería de Sistemas",
    description:
      "Desarrollo web, soporte TI y redes. El portafolio de Brayan Cahuana (cawibycat).",
    type: "website",
    locale: "es_PE",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#060607",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${spaceGrotesk.variable} ${jetBrainsMono.variable} ${instrumentSerif.variable}`}
    >
      <body>
        <a className="skip-link" href="#contenido">
          Saltar al contenido
        </a>
        <BackgroundBlobs />
        <CursorGlow />
        <ScrollProgress />
        <Navbar />
        <div id="contenido">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
