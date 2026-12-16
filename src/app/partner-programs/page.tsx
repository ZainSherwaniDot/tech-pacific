import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, Phone } from "lucide-react";
import ContactForm from "@/components/home/ContactCTA/ContactForm";
import SocialLinks from "@/components/SocialLinks/SocialLinks";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Partner Programs | Tech Pacific Distribution FZCO",
  description:
    "Partner program details are coming soon. Contact Tech Pacific to introduce your business, experience, or partnership idea.",
};

const contributionAreas = [
  "Sales & business development",
  "Technical infrastructure",
  "Vendor or reseller relationships",
  "Products or services",
  "Other",
];

export default function PartnerProgramsPage() {
  return (
    <main className={styles.main}>
      <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/partners">Partners</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Partner Programs</span>
      </nav>

      <header className={styles.hero}>
        <div className={styles.heroCopy}>
          <h1>Hang on tight! Things are underway.</h1>
          <div className={styles.heroActions}>
            <a className={styles.primaryAction} href="#interest-form">
              Share your interest <ArrowRight aria-hidden="true" />
            </a>
            <a className={styles.secondaryAction} href="mailto:George@techpacificgroup.com">
              Email Tech Pacific <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>

      <section className={styles.formSection} id="interest-form" aria-labelledby="form-heading">
        <div className={styles.formIntro}>
          <p className={styles.eyebrow}>MAKE AN INTRODUCTION</p>
          <h2 id="form-heading">How can you contribute?</h2>
          <p>
            Share your strengths, experience, relationships, or an opportunity
            you think could be a fit for Tech Pacific. Tell us what you 
            can bring that&apos;d be benificial to us.
          </p>

          <div className={styles.contactDetails}>
            <p>Prefer to reach us directly?</p>
            <a href="mailto:George@techpacificgroup.com">
              <Mail aria-hidden="true" />
              George@techpacificgroup.com
              <ArrowUpRight aria-hidden="true" />
            </a>
            <a href="tel:+971585185929">
              <Phone aria-hidden="true" />
              +971 58 518 5929
              <ArrowUpRight aria-hidden="true" />
            </a>
            <div className={styles.socialLinks}>
              <p>FOLLOW TECH PACIFIC</p>
              <SocialLinks size="large" />
            </div>
          </div>
        </div>

        <div className={styles.formColumn}>
          <div className={styles.formHeading}>
            <p className={styles.formEyebrow}>YOUR INTRODUCTION</p>
            <p>A few details will help frame the conversation.</p>
          </div>
          <ContactForm
            enquiryTypes={contributionAreas}
            enquiryLabel="My area of interest"
            messageLabel="How can you help Tech Pacific?"
            messagePlaceholder="Tell us about your experience, connections, products, or idea."
            submitLabel="Prepare introduction email"
            formNote="This opens a draft in your email app. Send it there to contact the team."
            subjectPrefix="Partner programs introduction"
          />
        </div>
      </section>
    </main>
  );
}
