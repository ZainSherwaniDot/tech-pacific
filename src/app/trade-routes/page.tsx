import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Trade Routes | Tech Pacific Distribution FZCO",
  description:
    "See how Tech Pacific’s Dubai distribution hub connects vendor origins with reseller markets across the GCC and wider MEA.",
};

const vendorOrigins = [
  { city: "Santa Clara", country: "United States" },
  { city: "Taipei", country: "Taiwan" },
  { city: "Seoul", country: "South Korea" },
];

const resellerMarkets = [
  { city: "Riyadh", country: "Saudi Arabia" },
  { city: "Doha", country: "Qatar" },
  { city: "Cairo", country: "Egypt" },
  { city: "Nairobi", country: "Kenya" },
];

const channelSupport = [
  {
    number: "01",
    title: "Stock positioning",
    description:
      "Tech Pacific describes stock management as part of its distribution role. Ask the team to confirm current product availability.",
  },
  {
    number: "02",
    title: "Reseller credit",
    description:
      "Credit terms may be available to qualified resellers, subject to review and agreed terms.",
  },
  {
    number: "03",
    title: "Technical fit",
    description:
      "Technical pre-sales guidance can help partners align a configuration with project requirements.",
  },
];

export default function TradeRoutesPage() {
  return (
    <main className={styles.main}>
      <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Trade Routes</span>
      </nav>

      <header className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>TRADE ROUTES / TWO-TIER DISTRIBUTION</p>
          <h1>One hub. Two directions.</h1>
          <p className={styles.introCopy}>
            Tech Pacific’s Dubai distribution hub sits between vendors and
            reseller partners across the GCC and wider MEA. The company’s model
            is vendor to reseller, never direct to end user.
          </p>
          <div className={styles.heroActions}>
            <Link className={styles.primaryAction} href="/for-resellers">
              For reseller partners <ArrowRight aria-hidden="true" />
            </Link>
            <Link className={styles.secondaryAction} href="/for-vendors">
              For vendors <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </div>

        <aside className={styles.channelCard} aria-label="Two-tier distribution model">
          <div className={styles.cardHeader}>
            <span>TWO-TIER CHANNEL</span>
            <span>TECH PACIFIC / UAE</span>
          </div>
          <ol className={styles.channelFlow}>
            <li className={styles.flowStep}>
              <span>01 / SOURCE</span>
              <strong>Vendors</strong>
              <small>Global and regional manufacturers</small>
            </li>
            <li className={`${styles.flowStep} ${styles.hubStep}`}>
              <span>02 / DISTRIBUTOR</span>
              <strong>Tech Pacific</strong>
              <small>Dubai hub</small>
            </li>
            <li className={styles.flowStep}>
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

      <section className={styles.routesSection} aria-labelledby="routes-heading">
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>EXAMPLE ROUTES</p>
            <h2 id="routes-heading">From vendor origins through Dubai.</h2>
          </div>
          <p>
            These locations are shown on Tech Pacific’s route map as examples
            of its vendor and reseller network.
          </p>
        </div>

        <div className={styles.routePanel}>
          <div className={styles.routePanelHeader}>
            <span>EXAMPLE TRADE LANES</span>
            <span>DUBAI, UAE / DISTRIBUTION HUB</span>
          </div>
          <div className={styles.routeGrid}>
            <div className={`${styles.locationGroup} ${styles.vendorGroup}`}>
              <div className={styles.locationHeading}>
                <span> TIER 1 / VENDOR TO DISTRIBUTOR</span>
                <h3>Vendor origins</h3>
              </div>
              <ul className={styles.locationList}>
                {vendorOrigins.map((location) => (
                  <li key={location.city}>
                    <span className={styles.locationDot} aria-hidden="true" />
                    <span>
                      <strong>{location.city}</strong>
                      <small>{location.country}</small>
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.routeConnector} aria-hidden="true">
              <span />
              <ArrowRight />
            </div>

            <div className={styles.hubCard}>
              <span className={styles.hubTag}>DISTRIBUTION HUB</span>
              <span className={styles.hubPulse} aria-hidden="true" />
              <strong>Dubai</strong>
              <small>United Arab Emirates</small>
              <span className={styles.hubFoot}>TECH PACIFIC</span>
            </div>

            <div className={`${styles.routeConnector} ${styles.outboundConnector}`} aria-hidden="true">
              <span />
              <ArrowRight />
            </div>

            <div className={`${styles.locationGroup} ${styles.resellerGroup}`}>
              <div className={styles.locationHeading}>
                <span>TIER 2 / DISTRIBUTOR TO RESELLER</span>
                <h3>Reseller markets</h3>
              </div>
              <ul className={styles.locationList}>
                {resellerMarkets.map((location) => (
                  <li key={location.city}>
                    <span className={styles.locationDot} aria-hidden="true" />
                    <span>
                      <strong>{location.city}</strong>
                      <small>{location.country}</small>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className={styles.routeNote}>
            Route examples are not a live service map. Confirm current product
            availability, destination coverage, and logistics with Tech Pacific.
          </p>
        </div>
      </section>

      <section className={styles.handoffsSection} aria-labelledby="handoffs-heading">
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>HOW THE CHANNEL WORKS</p>
            <h2 id="handoffs-heading">Each handoff has a clear role.</h2>
          </div>
          <p>
            Tech Pacific operates between the manufacturer and the reseller,
            coordinating distribution needs along the route.
          </p>
        </div>

        <div className={styles.handoffGrid}>
          <article className={styles.handoffCard}>
            <span className={styles.handoffNumber}>01</span>
            <p className={styles.handoffTier}>VENDOR → DISTRIBUTOR</p>
            <h3>Products move into the Dubai hub.</h3>
            <p>
              Tech Pacific works with vendors and manages the distributor-side
              handoff, including stock positioning and UAE trade-lane handling.
            </p>
            <Link href="/for-vendors" className={styles.textLink}>
              Explore vendor partnerships <ArrowRight aria-hidden="true" />
            </Link>
          </article>

          <article className={`${styles.handoffCard} ${styles.resellerHandoff}`}>
            <span className={styles.handoffNumber}>02</span>
            <p className={styles.handoffTier}>DISTRIBUTOR → RESELLER</p>
            <h3>Resellers serve the end customer.</h3>
            <p>
              Resellers and system integrators work with Tech Pacific on
              product requirements, technical fit, and channel supply.
            </p>
            <Link href="/for-resellers" className={styles.textLink}>
              Explore reseller support <ArrowRight aria-hidden="true" />
            </Link>
          </article>
        </div>
        <p className={styles.endUserRule}>
          <span aria-hidden="true" /> Tech Pacific’s stated model: vendor to reseller, never direct to end user.
        </p>
      </section>

      <section className={styles.supportSection} aria-labelledby="support-heading">
        <div className={styles.supportHeading}>
          <p className={styles.eyebrow}>SUPPORT ALONG THE ROUTE</p>
          <h2 id="support-heading">Distribution with stock, credit, and technical depth.</h2>
          <p>
            Ask the team about current product availability, reseller terms,
            and project requirements.
          </p>
        </div>
        <div className={styles.supportGrid}>
          {channelSupport.map((item) => (
            <article className={styles.supportCard} key={item.number}>
              <span>{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.closing} aria-labelledby="closing-heading">
        <div>
          <p className={styles.eyebrow}>PLAN A ROUTE WITH TECH PACIFIC</p>
          <h2 id="closing-heading">Have a project or a portfolio to discuss?</h2>
        </div>
        <div className={styles.closingActions}>
          <Link className={styles.closingPrimary} href="/contact">
            Contact the team <ArrowUpRight aria-hidden="true" />
          </Link>
          <Link className={styles.closingSecondary} href="/partners">
            Explore partner paths <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
