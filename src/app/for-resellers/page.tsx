import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "For Resellers | Tech Pacific Distribution FZCO",
  description:
    "Infrastructure product access, technical pre-sales, deal registration, and channel support for reseller partners across the GCC and wider MEA.",
};

const productCategories = [
  { number: "01", title: "Servers", detail: "Rack and compute infrastructure" },
  { number: "02", title: "Storage", detail: "Enterprise storage systems" },
  { number: "03", title: "Networking", detail: "Data center and campus networks" },
  { number: "04", title: "GPU & AI compute", detail: "Accelerated infrastructure" },
];

const partnerSupport = [
  {
    number: "01",
    label: "TECHNICAL PRE-SALES",
    title: "Plan the right configuration.",
    description:
      "Get sizing and bill-of-materials guidance to align infrastructure with your customer’s project requirements.",
  },
  {
    number: "02",
    label: "DEAL REGISTRATION",
    title: "Coordinate an opportunity.",
    description:
      "Bring a reseller opportunity into the distributor channel and coordinate with the relevant vendor program.",
  },
  {
    number: "03",
    label: "CREDIT TERMS",
    title: "Ask about reseller credit.",
    description:
      "Credit terms may be available to qualified resellers, subject to review and agreed terms.",
  },
];

const resellerMarkets = [
  { city: "Riyadh", country: "Saudi Arabia" },
  { city: "Doha", country: "Qatar" },
  { city: "Cairo", country: "Egypt" },
  { city: "Nairobi", country: "Kenya" },
];

export default function ForResellersPage() {
  return (
    <main className={styles.main}>
      <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/partners">Partners</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">For Resellers</span>
      </nav>

      <header className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>RESELLER PARTNERS / CHANNEL ACCESS</p>
          <h1>Infrastructure supply behind your customer projects.</h1>
          <p className={styles.introCopy}>
            Work through one distributor for data center, server, storage,
            networking, and compute requirements across the GCC and wider MEA.
          </p>
          <div className={styles.heroActions}>
            <Link className={styles.primaryAction} href="/partner-application?role=reseller">
              Start a reseller application <ArrowUpRight aria-hidden="true" />
            </Link>
            <Link className={styles.secondaryAction} href="/products">
              Browse example products
            </Link>
          </div>
          <p className={styles.channelNote}>
            Vendor to reseller, never direct to end user.
          </p>
        </div>

        <aside className={styles.routePanel} aria-label="Two-tier distribution model">
          <div className={styles.panelHeader}>
            <span>THE RESELLER CHANNEL</span>
            <span>TPD / UAE</span>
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
              <small>Dubai hub</small>
            </li>
            <li className={styles.routeNode}>
              <span>03 / CHANNEL</span>
              <strong>You</strong>
              <small>Reseller or system integrator</small>
            </li>
          </ol>
          <p className={styles.panelRule}>
            <span aria-hidden="true" /> Your customer relationship stays with you.
          </p>
        </aside>
      </header>

      <section className={styles.productsSection} aria-labelledby="products-heading">
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>PRODUCT ACCESS</p>
            <h2 id="products-heading">Infrastructure for the work you deliver.</h2>
          </div>
          <p>
            Explore the example categories and products on this site. Confirm
            current product lines, configurations, and availability with the
            Tech Pacific team.
          </p>
        </div>

        <div className={styles.categoryGrid}>
          {productCategories.map((category) => (
            <article className={styles.categoryCard} key={category.number}>
              <div className={styles.categoryMeta}>
                <span>{category.number}</span>
                <ArrowUpRight aria-hidden="true" />
              </div>
              <h3>{category.title}</h3>
              <p>{category.detail}</p>
            </article>
          ))}
        </div>

        <Link className={styles.textLink} href="/products">
          View the example product catalog <ArrowRight aria-hidden="true" />
        </Link>
      </section>

      <section className={styles.supportSection} aria-labelledby="support-heading">
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>CHANNEL SUPPORT</p>
            <h2 id="support-heading">Support around the opportunity.</h2>
          </div>
          <p>
            Tech Pacific’s reseller support can include technical pre-sales,
            deal registration, partner onboarding, and credit for qualified
            resellers.
          </p>
        </div>

        <div className={styles.supportGrid}>
          {partnerSupport.map((item) => (
            <article className={styles.supportCard} key={item.number}>
              <div className={styles.supportMeta}>
                <span>{item.number}</span>
                <span>{item.label}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.marketsSection} aria-labelledby="markets-heading">
        <div className={styles.marketsCopy}>
          <p className={styles.eyebrow}>REGIONAL REACH / DUBAI HUB</p>
          <h2 id="markets-heading">A channel route across the region.</h2>
          <p>
            Tech Pacific’s route map connects its Dubai hub with reseller
            markets in the GCC and wider MEA.
          </p>
          <Link className={styles.textLink} href="/trade-routes">
            See trade routes <ArrowRight aria-hidden="true" />
          </Link>
        </div>

        <div className={styles.marketPanel}>
          <div className={styles.marketPanelHeader}>
            <span>MARKETS SHOWN ON THE ROUTE MAP</span>
            <span>EXAMPLE DESTINATIONS</span>
          </div>
          <ul className={styles.marketGrid}>
            {resellerMarkets.map((market) => (
              <li key={market.city}>
                <span aria-hidden="true" />
                <strong>{market.city}</strong>
                <small>{market.country}</small>
              </li>
            ))}
          </ul>
          <p className={styles.marketNote}>
            Confirm current destination coverage, availability, and delivery
            details with Tech Pacific.
          </p>
        </div>
      </section>

      <aside className={styles.incentivePanel} aria-labelledby="incentives-heading">
        <div className={styles.incentiveLabel}>
          <span aria-hidden="true" /> PARTNER PROGRAMS
        </div>
        <div className={styles.incentiveCopy}>
          <h2 id="incentives-heading">Ask about current reseller incentives.</h2>
          <p>Eligibility and terms can vary. The team can confirm current offers.</p>
        </div>
        <Link className={styles.incentiveAction} href="/partner-programs">
          Programs &amp; incentives <ArrowUpRight aria-hidden="true" />
        </Link>
      </aside>

      <section className={styles.closing} aria-labelledby="closing-heading">
        <div>
          <p className={styles.eyebrow}>RESELLER PARTNERSHIPS</p>
          <h2 id="closing-heading">Start with your project requirements.</h2>
        </div>
        <div className={styles.closingActions}>
          <Link className={styles.closingPrimary} href="/partner-application?role=reseller">
            Apply as a reseller <ArrowUpRight aria-hidden="true" />
          </Link>
          <Link className={styles.closingSecondary} href="/contact">
            Contact Tech Pacific
          </Link>
        </div>
      </section>
    </main>
  );
}
