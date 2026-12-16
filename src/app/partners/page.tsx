import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Partner with Tech Pacific | Resellers & Vendors",
  description:
    "Explore reseller and vendor partnerships with Tech Pacific Distribution FZCO across the GCC and wider MEA.",
};

const partnerPaths = [
  {
    number: "01",
    role: "RESELLER PARTNERS",
    key: "reseller",
    title: "Build customer projects with the right infrastructure.",
    description:
      "Access products from Tech Pacific’s infrastructure portfolio, with channel and technical support for your customer requirements.",
    benefits: [
      "Infrastructure product access",
      "Technical pre-sales and configuration support",
      "Partner onboarding and deal registration",
      "Credit terms may be available to qualified resellers",
    ],
    detailHref: "/for-resellers",
    applicationHref: "/partner-application?role=reseller",
    detailLabel: "Explore the reseller path",
    applicationLabel: "Apply as a reseller",
  },
  {
    number: "02",
    role: "VENDOR PARTNERS",
    key: "vendor",
    title: "Reach reseller and integrator partners across the region.",
    description:
      "Bring your portfolio to the GCC and wider MEA channel through one distribution partner based in Dubai.",
    benefits: [
      "Access to reseller and system integrator relationships",
      "Vendor program coordination",
      "Technical pre-sales support",
      "Regional stock positioning and trade-lane handling",
    ],
    detailHref: "/for-vendors",
    applicationHref: "/partner-application?role=vendor",
    detailLabel: "Explore the vendor path",
    applicationLabel: "Discuss a vendor partnership",
  },
];

export default function PartnersPage() {
  return (
    <main className={styles.main}>
      <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Partners</span>
      </nav>

      <header className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>PARTNER NETWORK / CHANNEL ACCESS</p>
          <h1>Two partner paths. One regional channel.</h1>
          <p className={styles.introCopy}>
            Tech Pacific connects infrastructure vendors with reseller and
            system integrator partners across the GCC and wider MEA.
          </p>
          <Link className={styles.catalogLink} href="/products">
            Explore infrastructure products <ArrowRight aria-hidden="true" />
          </Link>
        </div>

        <aside className={styles.routePanel} aria-label="Tech Pacific distribution model">
          <div className={styles.routeHeader}>
            <span>THE TWO-TIER CHANNEL</span>
            <span>UAE / GCC / MEA</span>
          </div>
          <ol className={styles.routeFlow}>
            <li className={styles.routeNode}>
              <span>01 / SOURCE</span>
              <strong>Vendors</strong>
              <small>Infrastructure manufacturers</small>
            </li>
            <li className={`${styles.routeNode} ${styles.distributorNode}`}>
              <span>02 / DISTRIBUTOR</span>
              <strong>Tech Pacific</strong>
              <small>Dubai hub · GCC &amp; wider MEA</small>
            </li>
            <li className={styles.routeNode}>
              <span>03 / CHANNEL</span>
              <strong>Resellers</strong>
              <small>Resellers and system integrators</small>
            </li>
          </ol>
          <p className={styles.channelRule}>
            <span aria-hidden="true" /> Vendor to reseller, never direct to end user.
          </p>
        </aside>
      </header>

      <section className={styles.pathsSection} aria-labelledby="paths-heading">
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>CHOOSE YOUR PARTNER PATH</p>
            <h2 id="paths-heading">Start from your side of the channel.</h2>
          </div>
          <p>
            Find the partnership route that fits your business. Each path has a
            dedicated page with more detail.
          </p>
        </div>

        <div className={styles.partnerGrid}>
          {partnerPaths.map((path) => (
            <article
              className={`${styles.partnerCard} ${path.key === "vendor" ? styles.vendorCard : styles.resellerCard}`}
              key={path.number}
            >
              <div className={styles.cardMeta}>
                <span>{path.number} / {path.role}</span>
                <span className={styles.cardMark} aria-hidden="true">
                  <ArrowUpRight />
                </span>
              </div>
              <h3>{path.title}</h3>
              <p className={styles.cardDescription}>{path.description}</p>
              <ul className={styles.benefits}>
                {path.benefits.map((benefit) => (
                  <li key={benefit}>{benefit}</li>
                ))}
              </ul>
              <div className={styles.cardActions}>
                <Link className={styles.primaryAction} href={path.applicationHref}>
                  {path.applicationLabel} <ArrowUpRight aria-hidden="true" />
                </Link>
                <Link className={styles.detailAction} href={path.detailHref}>
                  {path.detailLabel}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <aside className={styles.incentivePanel} aria-labelledby="incentives-heading">
        <div className={styles.incentiveLabel}>
          <span aria-hidden="true" /> PARTNER PROGRAMS
        </div>
        <div className={styles.incentiveCopy}>
          <h2 id="incentives-heading">Ask about current incentives.</h2>
          <p>
            Programs, eligibility, and terms can change. Contact the team to
            confirm what is currently available for your partnership.
          </p>
        </div>
        <Link className={styles.incentiveAction} href="/partner-programs">
          Partner programs <ArrowUpRight aria-hidden="true" />
        </Link>
      </aside>

      <section className={styles.closing} aria-labelledby="closing-heading">
        <div>
          <p className={styles.eyebrow}>READY TO START A CONVERSATION?</p>
          <h2 id="closing-heading">Tell us where you fit in the channel.</h2>
        </div>
        <div className={styles.closingActions}>
          <Link className={styles.closingPrimary} href="/partner-application">
            Become a partner <ArrowUpRight aria-hidden="true" />
          </Link>
          <Link className={styles.closingSecondary} href="/contact">
            Contact Tech Pacific
          </Link>
        </div>
      </section>
    </main>
  );
}
