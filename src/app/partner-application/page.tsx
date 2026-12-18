import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import ContactForm from "@/components/home/ContactCTA/ContactForm";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Partner Enquiry | Tech Pacific Distribution FZCO",
  description:
    "Introduce your reseller or vendor business to Tech Pacific Distribution FZCO and start a partnership conversation.",
};

const partnerRoles = [
  "Not sure yet",
  "Reseller partnership",
  "Vendor partnership",
];

const formProps = {
  enquiryTypes: partnerRoles,
  enquiryLabel: "I am interested in",
  messageLabel: "Tell us about your business and opportunity",
  messagePlaceholder:
    "Share your role, the products or markets you work with, and what you would like to discuss.",
  submitLabel: "Prepare partner enquiry email",
  formNote: "This opens a draft in your email app. Send it there to contact the team.",
  subjectPrefix: "Partner enquiry",
};

type PartnerApplicationPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

async function RoleAwarePartnerForm({ searchParams }: PartnerApplicationPageProps) {
  const params = await searchParams;
  const roleValue = Array.isArray(params.role) ? params.role[0] : params.role;
  const defaultEnquiryType =
    roleValue === "reseller"
      ? "Reseller partnership"
      : roleValue === "vendor"
        ? "Vendor partnership"
        : "Not sure yet";

  return (
    <ContactForm {...formProps} defaultEnquiryType={defaultEnquiryType} />
  );
}

function PartnerFormFallback() {
  return <ContactForm {...formProps} defaultEnquiryType="Not sure yet" />;
}

export default function PartnerApplicationPage({
  searchParams,
}: PartnerApplicationPageProps) {
  return (
    <main className={styles.main}>
      <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/partners">Partners</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Partner Enquiry</span>
      </nav>

      <header className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>PARTNER ENQUIRY / CHANNEL ACCESS</p>
          <h1>Let&apos;s start a partner conversation.</h1>
          <p className={styles.introCopy}>
            Tell Tech Pacific whether you represent a reseller or vendor, what
            your business does, and what you&apos;d like to explore together.
          </p>
          <div className={styles.heroActions}>
            <Link className={styles.primaryAction} href="#application-form">
              Introduce your business <ArrowRight aria-hidden="true" />
            </Link>
            <Link className={styles.secondaryAction} href="/partners">
              Review partner paths <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </div>

        <aside className={styles.stepsPanel} aria-label="Information to include in your enquiry">
          <div className={styles.stepsHeader}>
            <span>PARTNER ENQUIRY</span>
            <span>TPD / UAE</span>
          </div>
          <ol className={styles.stepsList}>
            <li>
              <span>01</span>
              <div>
                <strong>Your role</strong>
                <small>Reseller, system integrator, vendor, or other</small>
              </div>
            </li>
            <li>
              <span>02</span>
              <div>
                <strong>Your business</strong>
                <small>Company, products, customers, or markets</small>
              </div>
            </li>
            <li>
              <span>03</span>
              <div>
                <strong>Your opportunity</strong>
                <small>What you would like to discuss with the team</small>
              </div>
            </li>
          </ol>
          <p className={styles.panelNote}>
            This is an introductory enquiry, not account registration or partnership approval.
          </p>
        </aside>
      </header>

      <section className={styles.formSection} id="application-form" aria-labelledby="form-heading">
        <div className={styles.formIntro}>
          <p className={styles.eyebrow}>INTRODUCE YOUR BUSINESS</p>
          <h2 id="form-heading">Which side of the channel are you on?</h2>
          <p>
            Choose the closest fit and share a little context. If you are not
            sure which path applies, select “Not sure yet” and describe your
            idea in the message.
          </p>
          <div className={styles.pathLinks}>
            <Link href="/for-resellers">
              For reseller partners <ArrowRight aria-hidden="true" />
            </Link>
            <Link href="/for-vendors">
              For vendor partners <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className={styles.formColumn}>
          <div className={styles.formHeading}>
            <p className={styles.formEyebrow}>SEND A PARTNER ENQUIRY</p>
            <p>The team can review your introduction and discuss next steps.</p>
          </div>
          <Suspense fallback={<PartnerFormFallback />}>
            <RoleAwarePartnerForm searchParams={searchParams} />
          </Suspense>
        </div>
      </section>
    </main>
  );
}
