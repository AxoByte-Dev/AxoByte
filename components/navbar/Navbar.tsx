"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./Navbar.module.css";
import { usePathname } from "next/navigation";
import { ThreeBarsIcon } from "@primer/octicons-react";

const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/servicios", label: "Servicios" },
  { href: "/ia-data", label: "IA & Data" },
  { href: "/contacto", label: "Contacto" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Cierra menú al cambiar de ruta
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <header
      className={`${styles.header} ${scrolled ? styles.headerScrolled : ""}`}
    >
      <div className={styles.wrap}>
        {/* LOGO */}
        <Link href="/" className={styles.brand}>
          <div className={styles.logoWrapper}>
            <Image
              src="/img/logo_sf.png"
              alt="AxoByte"
              fill
              className={styles.logoImg}
            />
          </div>
          <span className={styles.brandName}>AxoByte</span>
        </Link>

        {/* NAV DESKTOP */}
        <nav className={styles.nav}>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`${styles.navLink} ${
                pathname === link.href ? styles.navLinkActive : ""
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA / ICONO EXTRA OPCIONAL */}
        <div className={styles.rightZone}>
          <Link href="/contacto" className={styles.navCta}>
            Agenda una demo
          </Link>

          {/* BOTÓN MENÚ MÓVIL */}
          <button
            className={styles.burger}
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label="Abrir menú"
          >
            <span
              className={isOpen ? styles.burgerLineOpen : styles.burgerLine}
            >
              <ThreeBarsIcon size={24} />
            </span>
            <span
              className={isOpen ? styles.burgerLineOpen : styles.burgerLine}
            ></span>
          </button>
        </div>
      </div>

      {/* NAV MÓVIL */}
      <div
        className={`${styles.mobileMenu} ${
          isOpen ? styles.mobileMenuOpen : ""
        }`}
      >
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`${styles.mobileLink} ${
              pathname === link.href ? styles.mobileLinkActive : ""
            }`}
          >
            {link.label}
          </Link>
        ))}

        <Link href="/contacto" className={styles.mobileCta}>
          Hablemos de tu proyecto
        </Link>
      </div>
    </header>
  );
}
