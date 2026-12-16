import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "For Vendors | Tech Pacific Distribution FZCO",
  description:
    "Connect with reseller and system integrator partners across the GCC and wider MEA through Tech Pacific’s Dubai distribution hub.",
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

const channelCapabilities = [
  {
    number: "01",
    label: "REGIONAL CHANNEL",
    title: "Connect with resellers and integrators.",
    description:
      "Reach reseller and system integrator partners across the GCC and wider MEA through a Dubai-based distribution channel.",
  },
  {
    number: "02",
    label: "VENDOR PROGRAMS",
    title: "Coordinate the partner program.",
    description:
      "Discuss partner onboarding, opportunity registration, and applicable vendor or distributor programs with the Tech Pacific team.",
  },
  {
    number: "03",
    label: "TECHNICAL & TRADE SUPPORT",
    title: "Support the path to market.",
    description:
      "Provide vendor-aligned technical pre-sales guidance and coordinate UAE import/export handling for regional channel requirements.",
  },
];

const portfolioBrands = [
  "NVIDIA",
  "Dell",
  "Lenovo",
  "xFusion",
  "Huawei",
  "H3C",
  "Supermicro",
  "Pure Storage",
  "NetApp",
];

export default function ForVendorsPage() {
  return (
    <main className={styles.main}>
      <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/partners">Partners</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">For Vendors</span>
      </nav>

      <header className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>VENDOR PARTNERS / GCC &amp; MEA</p>
          <h1>A route into the regional reseller channel.</h1>
          <p className={styles.introCopy}>
            Tech Pacific connects infrastructure vendors with reseller and
            system integrator partners across the GCC and wider MEA, operating
            from its Dubai distribution hub.
          </p>
          <div className={styles.heroActions}>
            <Link className={styles.primaryAction} href="/partner-application?role=vendor">
              Discuss a vendor partnership <ArrowUpRight aria-hidden="true" />
            </Link>
            <Link className={styles.secondaryAction} href="/trade-routes">
              View trade routes
            </Link>
          </div>
          <p className={styles.channelNote}>
            Vendor to reseller, never direct to end user.
          </p>
        </div>

        <aside className={styles.routePanel} aria-label="Example vendor and reseller routes">
          <div className={styles.panelHeader}>
            <span>EXAMPLE TRADE ROUTES</span>
            <span>DUBAI / UAE HUB</span>
          </div>

          <ol className={styles.routeFlow}>
            <li className={styles.routeNode}>
              <span>01 / VENDOR ORIGINS</span>
              <strong>Manufacturers</strong>
              <small>Santa Clara · Taipei · Seoul</small>
            </li>
            <li className={`${styles.routeNode} ${styles.distributorNode}`}>
              <span>02 / DISTRIBUTOR</span>
              <strong>Tech Pacific</strong>
              <small>Dubai hub</small>
            </li>
            <li className={styles.routeNode}>
              <span>03 / RESELLER MARKETS</span>
              <strong>Channel partners</strong>
              <small>Riyadh · Doha · Cairo · Nairobi</small>
            </li>
          </ol>

          <div className={styles.routeDetails}>
            <div>
              <p>VENDOR ORIGINS SHOWN</p>
              <ul>
                {vendorOrigins.map((origin) => (
                  <li key={origin.city}>
                    <strong>{origin.city}</strong>
                    <span>{origin.country}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p>RESELLER MARKETS SHOWN</p>
              <ul>
                {resellerMarkets.map((market) => (
                  <li key={market.city}>
                    <strong>{market.city}</strong>
                    <span>{market.country}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className={styles.routeNote}>
            Route examples from Tech Pacific’s regional map. Confirm current
            destination coverage and logistics with the team.
          </p>
        </aside>
      </header>

      <section className={styles.capabilitiesSection} aria-labelledby="capabilities-heading">
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>CHANNEL CAPABILITIES</p>
            <h2 id="capabilities-heading">One distribution partner across the route.</h2>
          </div>
          <p>
            Tech Pacific provides a regional channel layer between vendors and
            resellers, with partner and technical support around the deal.
          </p>
        </div>

        <div className={styles.capabilityGrid}>
          {channelCapabilities.map((capability) => (
            <article className={styles.capabilityCard} key={capability.number}>
              <div className={styles.capabilityMeta}>
                <span>{capability.number}</span>
                <span>{capability.label}</span>
              </div>
              <h3>{capability.title}</h3>
              <p>{capability.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.portfolioSection} aria-labelledby="portfolio-heading">
        <div className={styles.portfolioCopy}>
          <p className={styles.eyebrow}>PORTFOLIO CONTEXT</p>
          <h2 id="portfolio-heading">Infrastructure brands featured by Tech Pacific.</h2>
          <p>
            The portfolio spans compute, servers, networking, and storage.
            Product lines and current vendor relationships can be confirmed
            with the team.
          </p>
        </div>
        <ul className={styles.brandList} aria-label="Brands featured in the vendor portfolio">
          {portfolioBrands.map((brand) => (
            <li key={brand}>{brand}</li>
          ))}
        </ul>
        <p className={styles.portfolioNote}>
          Brand names are shown as portfolio examples; this page does not make
          an authorization claim.
        </p>
      </section>

      <aside className={styles.programPanel} aria-labelledby="program-heading">
        <div className={styles.programLabel}>
          <span aria-hidden="true" /> PARTNER PROGRAMS
        </div>
        <div className={styles.programCopy}>
          <h2 id="program-heading">Coordinate programs through the channel.</h2>
          <p>
            Incentives and program terms may change. Discuss current options
            and eligibility with Tech Pacific.
          </p>
        </div>
        <Link className={styles.programAction} href="/partner-programs">
          Programs &amp; incentives <ArrowUpRight aria-hidden="true" />
        </Link>
      </aside>

      <section className={styles.closing} aria-labelledby="closing-heading">
        <div>
          <p className={styles.eyebrow}>VENDOR PARTNERSHIPS</p>
          <h2 id="closing-heading">Talk with us about regional channel reach.</h2>
        </div>
        <div className={styles.closingActions}>
          <Link className={styles.closingPrimary} href="/partner-application?role=vendor">
            Partner as a vendor <ArrowUpRight aria-hidden="true" />
          </Link>
          <Link className={styles.closingSecondary} href="/contact">
            Contact Tech Pacific <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
