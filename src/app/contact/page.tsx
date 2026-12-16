import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/home/ContactCTA/ContactForm";
import contactStyles from "@/components/home/ContactCTA/ContactCTA.module.css";
import SocialLinks from "@/components/SocialLinks/SocialLinks";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Contact Tech Pacific | Tech Pacific Distribution FZCO",
  description:
    "Contact Tech Pacific Distribution FZCO about reseller partnerships, vendors, product enquiries, and infrastructure projects.",
};

const enquiryTypes = [
  "General enquiry",
  "Reseller partnership",
  "Vendor partnership",
  "Product availability enquiry",
  "Partner programs / incentives",
  "Other",
];

const contactFormProps = {
  enquiryTypes,
  enquiryLabel: "I am contacting about",
  messageLabel: "How can we help?",
  messagePlaceholder:
    "Tell us about your project, product requirement, or partnership enquiry.",
  submitLabel: "Prepare enquiry email",
  formNote: "This opens a draft in your email app. Send it there to contact the team.",
  subjectPrefix: "Website enquiry",
};

export default function ContactPage() {
  return (
    <main className={styles.main}>
      <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Contact</span>
      </nav>

      <section className={contactStyles.section} aria-labelledby="contact-heading">
        <div className={contactStyles.layout}>
          <div className={contactStyles.contactInfo}>
            <p className={contactStyles.eyebrow}>CONTACT / TECH PACIFIC</p>
            <h1 id="contact-heading">Let&apos;s talk distribution.</h1>
            <p className={contactStyles.copy}>
              Get in touch about reseller or vendor partnerships, products, or
              an infrastructure project you&apos;re working on.
            </p>
            <p className={contactStyles.contactNote}>
              Reseller, vendor and product enquiries are welcome.
            </p>

            <div className={contactStyles.directDetails}>
              <p className={contactStyles.detailHeading}>DIRECT CONTACT</p>
              <a href="mailto:Zain.Sherwani@TechPacificGroup.com">
                <span>EMAIL</span>
                <strong>Zain.Sherwani@TechPacificGroup.com</strong>
                <span aria-hidden="true">↗</span>
              </a>
              <a href="tel:+971585185929">
                <span>PHONE</span>
                <strong>+971 58 518 5929</strong>
                <span aria-hidden="true">↗</span>
              </a>
              <p className={contactStyles.registeredOffice}>
                <span>REGISTERED OFFICE</span>
                <strong>Dubai, United Arab Emirates (Free Zone)</strong>
              </p>
              <div className={styles.socialPanel}>
                <p>CONNECT WITH TECH PACIFIC</p>
                <SocialLinks size="large" />
              </div>
            </div>
          </div>

          <div className={contactStyles.formColumn}>
            <div className={contactStyles.formHeading}>
              <p className={contactStyles.eyebrow}>SEND AN ENQUIRY</p>
              <p>Share a few details to prepare a message for the team.</p>
            </div>
            <ContactForm {...contactFormProps} />
          </div>
        </div>
      </section>
    </main>
  );
}
