import Link from "next/link";
import Image from "next/image";
import { ArrowUp, ArrowUpRight } from "./icons";

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/BrayanCahuanaU",
    icon: "/social-media/github.svg",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/brayan-alexandro-cahuana-utani",
    icon: "/social-media/linkedin.svg",
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/51997767502",
    icon: "/social-media/whatsapp.svg",
  },
  {
    name: "Gmail",
    href: "mailto:cahuanabrayan123@gmail.com",
    icon: "/social-media/gmail.svg",
  },
];

const footerLinks = [
  { href: "/", label: "Inicio" },
  { href: "/about", label: "Sobre mí" },
  { href: "/works", label: "Proyectos" },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__intro">
            <p className="footer__kicker">Disponible para proyectos</p>
            <a className="footer__mail" href="mailto:cahuanabrayan123@gmail.com">
              cahuanabrayan123@gmail.com
              <ArrowUpRight width={20} height={20} />
            </a>
            <p className="footer__note">Arequipa, Perú · Hora de Perú (GMT-5)</p>
          </div>

          <div className="footer__columns">
            <div className="footer__column">
              <span className="footer__column-title">Navegación</span>
              {footerLinks.map((link) => (
                <Link key={link.href} href={link.href} className="footer__link">
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="footer__column">
              <span className="footer__column-title">Redes</span>
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__link footer__link--social"
                >
                  <Image src={social.icon} alt="" width={15} height={15} aria-hidden="true" />
                  {social.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer__wordmark" aria-hidden="true">
          cawibycat
        </div>

        <div className="footer__bottom">
          <span>
            © {new Date().getFullYear()} Brayan Alexandro Cahuana Utani. Todos los derechos
            reservados.
          </span>
          <a href="#contenido" className="footer__top-link">
            Volver arriba
            <ArrowUp width={15} height={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
