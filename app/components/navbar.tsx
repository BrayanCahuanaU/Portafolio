"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { ArrowUpRight, CloseIcon, MenuIcon } from "./icons";

const links = [
  { href: "/", label: "Inicio" },
  { href: "/about", label: "Sobre mí" },
  { href: "/works", label: "Proyectos" },
];

const socials = [
  { href: "https://github.com/BrayanCahuanaU", label: "GitHub" },
  {
    href: "https://www.linkedin.com/in/brayan-alexandro-cahuana-utani",
    label: "LinkedIn",
  },
  { href: "mailto:cahuanabrayan123@gmail.com", label: "Email" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const closeMenu = () => setOpenPath(null);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (open) return;
    if (latest > 160 && latest > previous) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenPath(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <motion.header
        className="site-header"
        animate={{ y: hidden && !open ? "-115%" : "0%" }}
        transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
      >
        <nav className="nav-shell" aria-label="Navegación principal">
          <Link href="/" className="brand" aria-label="cawibycat, ir al inicio">
            <span className="brand__mark" aria-hidden="true">
              c
            </span>
            <span className="brand__name">cawibycat</span>
          </Link>

          <div className="nav-links" role="list">
            {links.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  role="listitem"
                  className={`nav-link${active ? " is-active" : ""}`}
                  aria-current={active ? "page" : undefined}
                >
                  {active ? (
                    <motion.span
                      layoutId="nav-active"
                      className="nav-link__pill"
                      transition={
                        reduce
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 380, damping: 32 }
                      }
                    />
                  ) : null}
                  <span className="nav-link__label">{link.label}</span>
                </Link>
              );
            })}
          </div>

          <div className="nav-actions">
            <a className="nav-cta" href="mailto:cahuanabrayan123@gmail.com">
              <span>Hablemos</span>
              <ArrowUpRight width={16} height={16} />
            </a>
            <button
              type="button"
              className="nav-toggle"
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpenPath(open ? null : pathname)}
            >
              {open ? <CloseIcon width={20} height={20} /> : <MenuIcon width={20} height={20} />}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            className="nav-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
          >
            <motion.div
              className="nav-overlay__inner"
              initial="hidden"
              animate="show"
              exit="hidden"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.06, delayChildren: 0.08 } },
              }}
            >
              <div className="nav-overlay__links">
                {links.map((link, index) => (
                  <motion.div
                    key={link.href}
                    variants={{
                      hidden: { opacity: 0, y: 24 },
                      show: {
                        opacity: 1,
                        y: 0,
                        transition: { duration: 0.5, ease: [0.23, 1, 0.32, 1] },
                      },
                    }}
                  >
                    <Link
                      href={link.href}
                      className={`nav-overlay__link${
                        isActive(pathname, link.href) ? " is-active" : ""
                      }`}
                      onClick={closeMenu}
                    >
                      <span className="nav-overlay__index" aria-hidden="true">
                        0{index + 1}
                      </span>
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </div>

              <motion.div
                className="nav-overlay__footer"
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  show: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.5, ease: [0.23, 1, 0.32, 1] },
                  },
                }}
              >
                <a href="mailto:cahuanabrayan123@gmail.com" className="nav-overlay__mail">
                  cahuanabrayan123@gmail.com
                </a>
                <div className="nav-overlay__socials">
                  {socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {social.label}
                    </a>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
