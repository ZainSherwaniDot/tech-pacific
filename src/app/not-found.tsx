import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import SocialLinks from "@/components/SocialLinks/SocialLinks";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: "Page Not Found | Tech Pacific Distribution FZCO",
  description: "The requested page could not be found. Contact Tech Pacific for assistance.",
};

export default function NotFound() {
  return (
    <main className={styles.main}>
      <section className={styles.notFound} aria-labelledby="not-found-heading">
        <div className={styles.statusLine}>
          <span>ERROR / 404</span>
          <span>TECH PACIFIC DISTRIBUTION FZCO</span>
        </div>

        <div className={styles.layout}>
          <div className={styles.message}>
            <p className={styles.number} aria-hidden="true">
              404<span>.</span>
            </p>
            <p className={styles.eyebrow}>PAGE NOT FOUND</p>
            <h1 id="not-found-heading">This page isn&apos;t on the route.</h1>
            <p className={styles.copy}>
              We couldn&apos;t find the address you entered. Head back to the
              homepage or contact our team for help finding what you need.
            </p>
            <Link className={styles.homeButton} href="/">
              Go to home <span aria-hidden="true">→</span>
            </Link>
          </div>

          <aside className={styles.contactCard} aria-label="Contact Tech Pacific">
            <div className={styles.cardHeader}>
              <span>DIRECT ENQUIRIES</span>
              <span>TPD / UAE</span>
            </div>

            <p className={styles.contactIntro}>
              Need help finding the right information?
            </p>

            <a className={styles.contactRow} href="mailto:Zain.Sherwani@TechPacificGroup.com">
              <span className={styles.contactIcon} aria-hidden="true"><Mail /></span>
              <span className={styles.contactCopy}>
                <small>EMAIL</small>
                <strong>Zain.Sherwani@TechPacificGroup.com</strong>
              </span>
              <span className={styles.arrow} aria-hidden="true">↗</span>
            </a>

            <a className={styles.contactRow} href="tel:+971585185929">
              <span className={styles.contactIcon} aria-hidden="true"><Phone /></span>
              <span className={styles.contactCopy}>
                <small>PHONE</small>
                <strong>+971 58 518 5929</strong>
              </span>
              <span className={styles.arrow} aria-hidden="true">↗</span>
            </a>

            <div className={styles.office}>
              <small>REGISTERED OFFICE</small>
              <strong>Dubai, United Arab Emirates (Free Zone)</strong>
            </div>

            <div className={styles.socialBlock}>
              <p>CONNECT WITH TECH PACIFIC</p>
              <SocialLinks size="large" />
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
