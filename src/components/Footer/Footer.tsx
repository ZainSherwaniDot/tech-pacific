import Image from "next/image";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import SocialLinks from "@/components/SocialLinks/SocialLinks";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.mainFooter}>
      <div className={styles.footerSurface}>
        <div className={styles.identity}>
          <Link href="/" className={styles.logoLink} aria-label="Tech Pacific home">
            <Image
              src="/logoTechPacificDark.svg"
              alt="Tech Pacific Distribution FZCO"
              width={220}
              height={72}
            />
          </Link>
          <p>
            Infrastructure distribution for reseller and integration partners
            across the GCC and wider MEA.
          </p>
          <small>© 2026 Tech Pacific Distribution FZCO</small>
        </div>

        <nav className={styles.footerNav} aria-label="Company navigation">
          <h2>Company</h2>
          <ul>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/products">Products</Link></li>
            <li><Link href="/trade-routes">Trade routes</Link></li>
            <li><Link href="/blog">Blog</Link></li>
            <li><Link href="/careers">Careers</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </nav>

        <nav className={styles.footerNav} aria-label="Partner navigation">
          <h2>Partners</h2>
          <ul>
            <li><Link href="/partners">Partner overview</Link></li>
            <li><Link href="/for-resellers">For resellers</Link></li>
            <li><Link href="/for-vendors">For vendors</Link></li>
            <li><Link href="/partner-programs">Programs &amp; incentives</Link></li>
            <li><Link href="/login">Partner login</Link></li>
            <li><Link href="/partner-application">Become a partner</Link></li>
          </ul>
        </nav>

        <address className={styles.contactPanel}>
          <div className={styles.panelHeader}>
            <span>DIRECT ENQUIRIES</span>
            <span>TPD / UAE</span>
          </div>

          <a className={styles.contactRow} href="mailto:Zain.Sherwani@TechPacificGroup.com">
            <span className={styles.rowIcon} aria-hidden="true"><Mail /></span>
            <span>
              <small>EMAIL</small>
              <strong>Zain.Sherwani@TechPacificGroup.com</strong>
            </span>
            <span className={styles.rowArrow} aria-hidden="true">↗</span>
          </a>

          <a className={styles.contactRow} href="tel:+971585185929">
            <span className={styles.rowIcon} aria-hidden="true"><Phone /></span>
            <span>
              <small>PHONE</small>
              <strong>+971 58 518 5929</strong>
            </span>
            <span className={styles.rowArrow} aria-hidden="true">↗</span>
          </a>

          <div className={styles.panelBottom}>
            <span>Dubai, United Arab Emirates (Free Zone)</span>
            <SocialLinks size="compact" />
          </div>
        </address>
      </div>
      <div className={styles.footerBase}>
        <span>Tech Pacific Distribution FZCO</span>
        <Link href="/contact">Contact the team <span aria-hidden="true">↗</span></Link>
      </div>
    </footer>
  );
}
