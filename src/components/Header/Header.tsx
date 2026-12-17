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
      <Link href="/" className={styles.logoLink}>
        <Image className={styles.logo} src="/logoTechPacificLight.svg" alt="Tech Pacific Distribution FZCO" width={200} height={60} priority />
      </Link>
      <nav className={styles.nav}>
        <ul className={styles.navList}>
          <li><Link href="/products">Products</Link></li>
          <li><Link href="/trade-routes">Trade Routes</Link></li>
          <li className={styles.dropdown}>
            <Link className={styles.linkOfSubmenu} href="/partners">Partners</Link>
            <ul className={styles.submenu}>
              <li><Link href="/for-resellers">For Resellers</Link></li>
              <li><Link href="/for-vendors">For Vendors</Link></li>
              <li><Link href="/partner-programs">Partner Programs &amp; Incentives</Link></li>
            </ul>
          </li>
          <li><Link href="/about">About</Link></li>
          <li className={styles.extraLink} ><Link href="/blog">Blog</Link></li>
          <li className={styles.extraLink} ><Link href="/careers">Careers</Link></li>
          <li><Link href="/contact">Contact</Link></li>
        </ul>
      </nav>
      <div className={styles.navCta}>
        <Link href="/login" className="custom-btn custom-btn-ghost custom-btn-sm">Partner login</Link>
        <Link href="/partner-application" className="custom-btn custom-btn-primary custom-btn-sm">Become a partner</Link>
      </div>

      <button className={styles.menuButton} onClick={() => setMenuOpen((open) => !open)} type="button" aria-label="Toggle navigation" aria-expanded={menuOpen} > <Menu /> </button>

      {menuOpen && (
        <nav className={styles.mobileNav}>
          <ul className={styles.mobileNavList}>
            <li className={styles.mobileMenuClose}><Link href="" onClick={() => setMenuOpen(false)}><SquareX /></Link></li>
            <li><Link href="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
            <li><Link href="/products" onClick={() => setMenuOpen(false)}>Products</Link></li>
            <li><Link href="/trade-routes" onClick={() => setMenuOpen(false)}>Trade Routes</Link></li>
            <li><Link href="/partners" onClick={() => setMenuOpen(false)}>Partners</Link></li>
            <li><Link href="/for-resellers" onClick={() => setMenuOpen(false)}>- For Resellers</Link></li>
            <li><Link href="/for-vendors" onClick={() => setMenuOpen(false)}>- For Vendors</Link></li>
            <li><Link href="/partner-programs" onClick={() => setMenuOpen(false)}>- Partner Programs &amp; Incentives</Link></li>
            <li><Link href="/about" onClick={() => setMenuOpen(false)}>About</Link></li>
            <li><Link href="/blog" onClick={() => setMenuOpen(false)}>Blog</Link></li>
            <li><Link href="/careers" onClick={() => setMenuOpen(false)}>Careers</Link></li>
            <li><Link href="/#contact" onClick={() => setMenuOpen(false)}>Contact</Link></li>
            <li><Link href="#final-cta-section" onClick={() => setMenuOpen(false)}>Partner login</Link></li>
            <li><Link href="/#contact" onClick={() => setMenuOpen(false)}>Become a partner</Link></li>
          </ul>
        </nav>
      )}
    </header>
  );
}
