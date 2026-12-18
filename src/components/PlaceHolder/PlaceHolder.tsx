import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, Phone } from "lucide-react";
import ContactForm from "@/components/home/ContactCTA/ContactForm";
import SocialLinks from "@/components/SocialLinks/SocialLinks";
import styles from "./PlaceHolder.module.css";

const defaultContributionAreas = [
  "Sales & business development",
  "Technical infrastructure",
  "Vendor or reseller relationships",
  "Products or services",
  "Other",
];

export type PlaceHolderProps = {
  breadcrumbParent?: { label: string; href: string } | null;
  breadcrumbLabel?: string;
  titleCopy?: string;
  primaryButtonText?: string;
  formEyebrow?: string;
  formHeading?: string;
  formDescription?: string;
  formCardEyebrow?: string;
//   formCardDescription?: string;
  enquiryTypes?: string[];
  enquiryLabel?: string;
  messageLabel?: string;
  messagePlaceholder?: string;
//   submitLabel?: string;
  formNote?: string;
  subjectPrefix?: string;
};

export default function PlaceHolder({
  breadcrumbParent = { label: "Partners", href: "/partners" },
  breadcrumbLabel = "Partner Programs",
  titleCopy = "Things are underway.",
  primaryButtonText = "Share your interest",
  formEyebrow = "INTRODUCE YOURSELF",
  formHeading = "How can you contribute?",
  formDescription =
    "Share your strengths, experience, relationships, or an opportunity you think could be a fit for Tech Pacific. Tell us what you can bring that would be beneficial to us.",
  formCardEyebrow = "YOUR INTRODUCTION",
//   formCardDescription = "A few details help frame the conversation.",
  enquiryTypes = defaultContributionAreas,
  enquiryLabel = "My area of interest",
  messageLabel = "How can you help Tech Pacific?",
  messagePlaceholder = "Tell us about your experience, connections, products, or idea.",
//   submitLabel = "Prepare introduction email",
  formNote = "This opens a draft in your email app. Send it there to contact the team.",
  subjectPrefix = "Partner programs introduction",
}: PlaceHolderProps) {
  return (
    <main className={styles.main}>
      <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        {breadcrumbParent && (
          <>
            <span aria-hidden="true">/</span>
            <Link href={breadcrumbParent.href}>{breadcrumbParent.label}</Link>
          </>
        )}
        <span aria-hidden="true">/</span>
        <span aria-current="page">{breadcrumbLabel}</span>
      </nav>

      <header className={styles.hero}>
        <div className={styles.heroCopy}>
          <h1>Hang on tight! <br /> {titleCopy}</h1>
          <div className={styles.heroActions}>
            <Link className={styles.primaryAction} href="#interest-form">
              {primaryButtonText} <ArrowRight aria-hidden="true" />
            </Link>
            <a className={styles.secondaryAction} href="mailto:Zain.Sherwani@TechPacificGroup.com">
              Email Tech Pacific <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>

      <section className={styles.formSection} id="interest-form" aria-labelledby="form-heading">
        <div className={styles.formIntro}>
          <p className={styles.eyebrow}>{formEyebrow}</p>
          <h2 id="form-heading">{formHeading}</h2>
          <p>{formDescription}</p>

          <div className={styles.contactDetails}>
            <p>Prefer to reach us directly?</p>
            <a href="mailto:Zain.Sherwani@TechPacificGroup.com">
              <Mail aria-hidden="true" />
              Zain.Sherwani@TechPacificGroup.com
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
            <p className={styles.formEyebrow}>{formCardEyebrow}</p>
            {/* <p>{formCardDescription}</p> */}
            <p>A few details help frame the conversation.</p>
          </div>
          <ContactForm
            enquiryTypes={enquiryTypes}
            enquiryLabel={enquiryLabel}
            messageLabel={messageLabel}
            messagePlaceholder={messagePlaceholder}
            // submitLabel={submitLabel}
            submitLabel="Prepare email"
            formNote={formNote}
            subjectPrefix={subjectPrefix}
          />
        </div>
      </section>
    </main>
  );
}
