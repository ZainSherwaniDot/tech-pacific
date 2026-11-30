"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, SquareX } from 'lucide-react';
import styles from "./Header.module.css";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 1);
    };

    handleScroll(); // Check initial position
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`${styles.mainHeader} ${
        scrolled ? styles.mainHeaderScrolled : ""
      }`}
    >
      <Link href="/">
        <Image className={styles.logo} src="/logoTechPacificLight.svg" alt="Tech Pacific Group Logo" width={200} height={45} priority />
      </Link>
      <nav className={styles.nav}>
        <ul className={styles.navList}>
          {/* <li><Link href="/">Home</Link></li> */}
          {/* <li className={styles.dropdown}>
            <Link className={styles.linkOfSubmenu} href="/companies">Companies</Link>
            <ul className={styles.submenu}>
              <li><Link href="/companies/tech-pacific-automotive">Tech Pacific Automotive</Link></li>
              <li><Link href="/companies/tech-pacific-solar">Tech Pacific Solar & Power</Link></li>
              <li><Link href="/companies/tech-pacific-distribution">Tech Pacific Distribution</Link></li>
              <li><Link href="/companies/tech-pacific-logistics">Tech Pacific Logistics</Link></li>
              <li><Link href="/companies/tech-pacific-telecom">Tech Pacific Telecom</Link></li>
              <li><Link href="/companies/tech-pacific-technologies">Tech Pacific Technologies</Link></li>
            </ul>
          </li> */}
          <li><Link href="/vendors">Vendors</Link></li>
          <li><Link href="/about">About</Link></li>
          <li><Link href="/blog">Blog</Link></li>
          <li><Link href="/careers">Careers</Link></li>
          <li><Link href="/contact">Contact</Link></li>
        </ul>
      </nav>
      <div className={styles.navCta}>
        <Link href="#login" className="custom-btn custom-btn-ghost custom-btn-sm"> Partner login </Link>
        <Link href="#contact" className="custom-btn custom-btn-primary custom-btn-sm"> Become a partner </Link>
      </div>

      <button className={styles.menuButton} onClick={() => setMenuOpen((open) => !open)} type="button" aria-label="Toggle navigation" aria-expanded={menuOpen} > <Menu /> </button>

      {menuOpen && (
        <nav className={styles.mobileNav}>
          <ul className={styles.mobileNavList}>
            <li className={styles.mobileMenuClose}><Link href="" onClick={() => setMenuOpen(false)}><SquareX /></Link></li>
            <li><Link href="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
            <li><Link href="/companies" onClick={() => setMenuOpen(false)}>Companies</Link></li>
            <li><Link href="/companies/tech-pacific-automotive" onClick={() => setMenuOpen(false)}>- Tech Pacific Automotive</Link></li>
            <li><Link href="/companies/tech-pacific-solar" onClick={() => setMenuOpen(false)}>- Tech Pacific Solar & Power</Link></li>
            <li><Link href="/companies/tech-pacific-distribution" onClick={() => setMenuOpen(false)}>- Tech Pacific Distribution</Link></li>
            <li><Link href="/companies/tech-pacific-logistics" onClick={() => setMenuOpen(false)}>- Tech Pacific Logistics</Link></li>
            <li><Link href="/companies/tech-pacific-telecom" onClick={() => setMenuOpen(false)}>- Tech Pacific Telecom</Link></li>
            <li><Link href="/companies/tech-pacific-technologies" onClick={() => setMenuOpen(false)}>- Tech Pacific Technologies</Link></li>
            <li><Link href="/vendors" onClick={() => setMenuOpen(false)}>Vendors</Link></li>
            <li><Link href="/about" onClick={() => setMenuOpen(false)}>About</Link></li>
            <li><Link href="/blog" onClick={() => setMenuOpen(false)}>Blog</Link></li>
            <li><Link href="/careers" onClick={() => setMenuOpen(false)}>Careers</Link></li>
            <li><Link href="/contact" onClick={() => setMenuOpen(false)}>Contact</Link></li>
            <li><Link href="#final-cta-section" onClick={() => setMenuOpen(false)}>Become a Partner</Link></li>
          </ul>
        </nav>
      )}
    </header>
  );
}