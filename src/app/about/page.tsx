import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Database,
  Network,
  Server,
} from "lucide-react";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "About Tech Pacific | Tech Pacific Distribution FZCO",
  description:
    "Learn about Tech Pacific Distribution FZCO, a Dubai-based infrastructure distributor serving reseller and system integrator partners across the GCC and wider MEA.",
};

const infrastructureAreas = [
  {
    number: "01",
    title: "Servers & compute",
    description: "Enterprise server and compute infrastructure for partner projects.",
    Icon: Server,
  },
  {
    number: "02",
    title: "Storage",
    description: "Data storage systems for business and data center environments.",
    Icon: Database,
  },
  {
    number: "03",
    title: "Networking",
    description: "Network infrastructure that connects systems and workloads.",
    Icon: Network,
  },
  {
    number: "04",
    title: "GPU & AI compute",
    description: "Accelerated compute platforms for AI and data intensive work.",
    Icon: Cpu,
  },
];

const channelSupport = [
  {
    number: "01",
    label: "STOCK & TRADE LANES",
    title: "Coordinate regional supply.",
    description:
      "Tech Pacific describes regional stock positioning and UAE import/export handling as part of its distribution role. Confirm current product availability and shipment details with the team.",
  },
  {
    number: "02",
    label: "TECHNICAL PRE-SALES",
    title: "Plan for technical fit.",
    description:
      "Technical pre-sales support helps partners discuss sizing, configuration, and project requirements before a solution is proposed.",
  },
  {
    number: "03",
    label: "RESELLER CREDIT",
    title: "Ask about credit terms.",
    description:
      "Credit terms may be available to qualified resellers, subject to review and agreed terms.",
  },
];

const vendorOrigins = ["Santa Clara · United States", "Taipei · Taiwan", "Seoul · South Korea"];
const resellerMarkets = [
  "Riyadh · Saudi Arabia",
  "Doha · Qatar",
  "Cairo · Egypt",
  "Nairobi · Kenya",
];

export default function AboutPage() {
  return (
    <main className={styles.main}>
      <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">About</span>
      </nav>

      <header className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>ABOUT TECH PACIFIC / DUBAI, UAE</p>
          <h1>Infrastructure distribution built around the channel.</h1>
          <p className={styles.introCopy}>
            Tech Pacific Distribution FZCO connects infrastructure vendors
            with reseller and system integrator partners across the GCC and
            wider MEA, operating from its Dubai distribution hub.
          </p>
          <div className={styles.heroActions}>
            <Link className={styles.primaryAction} href="/partners">
              Explore partner paths <ArrowRight aria-hidden="true" />
            </Link>
            <Link className={styles.secondaryAction} href="/contact">
              Contact Tech Pacific <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </div>

        <aside className={styles.channelCard} aria-label="Tech Pacific's distribution model">
          <div className={styles.cardHeader}>
            <span>THE TWO-TIER CHANNEL</span>
            <span>TPD / UAE</span>
          </div>
          <ol className={styles.channelFlow}>
            <li className={styles.flowNode}>
              <span>01 / SOURCE</span>
              <strong>Vendors</strong>
              <small>Infrastructure manufacturers</small>
            </li>
            <li className={`${styles.flowNode} ${styles.distributorNode}`}>
              <span>02 / DISTRIBUTOR</span>
              <strong>Tech Pacific</strong>
              <small>Dubai hub</small>
            </li>
            <li className={styles.flowNode}>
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

      <section className={styles.infrastructureSection} aria-labelledby="infrastructure-heading">
        <div className={styles.infrastructureIntro}>
          <p className={styles.eyebrow}>INFRASTRUCTURE FOCUS</p>
          <h2 id="infrastructure-heading">The systems behind modern data centers.</h2>
          <p>
            The business focus shared with Tech Pacific includes data centers,
            servers, storage, networking, and GPU infrastructure.
          </p>
          <Link className={styles.textLink} href="/products">
            Browse example products <ArrowRight aria-hidden="true" />
          </Link>
        </div>

        <div className={styles.infrastructureGrid}>
          {infrastructureAreas.map(({ number, title, description, Icon }) => (
            <article className={styles.infrastructureCard} key={number}>
              <div className={styles.infrastructureMeta}>
                <span>{number}</span>
                <Icon aria-hidden="true" />
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.supportSection} aria-labelledby="support-heading">
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>DISTRIBUTION SUPPORT</p>
            <h2 id="support-heading">Support around the opportunity.</h2>
          </div>
          <p>
            Tech Pacific’s stated distribution role includes stock, credit,
            technical depth, and coordination across regional trade lanes.
          </p>
        </div>

        <div className={styles.supportGrid}>
          {channelSupport.map((item) => (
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

      <section className={styles.regionSection} aria-labelledby="region-heading">
        <div className={styles.regionIntro}>
          <p className={styles.eyebrow}>REGIONAL REACH / DUBAI HUB</p>
          <h2 id="region-heading">A hub between vendor origins and reseller markets.</h2>
          <p>
            Tech Pacific’s route map shows example vendor origins and reseller
            destinations connected through Dubai.
          </p>
          <Link className={styles.textLink} href="/trade-routes">
            See example trade routes <ArrowRight aria-hidden="true" />
          </Link>
        </div>

        <div className={styles.regionMap}>
          <div className={styles.regionGroup}>
            <p>VENDOR ORIGINS SHOWN</p>
            <ul>
              {vendorOrigins.map((location) => <li key={location}>{location}</li>)}
            </ul>
          </div>
          <div className={styles.regionHub}>
            <span aria-hidden="true" />
            <strong>Dubai</strong>
            <small>United Arab Emirates</small>
          </div>
          <div className={`${styles.regionGroup} ${styles.destinationGroup}`}>
            <p>RESELLER MARKETS SHOWN</p>
            <ul>
              {resellerMarkets.map((location) => <li key={location}>{location}</li>)}
            </ul>
          </div>
          <p className={styles.regionNote}>
            These are examples from the route map, not a complete or live coverage list.
          </p>
        </div>
      </section>

      <section className={styles.closing} aria-labelledby="closing-heading">
        <div>
          <p className={styles.eyebrow}>WORKING THROUGH THE CHANNEL</p>
          <h2 id="closing-heading">Find the route that fits your business.</h2>
        </div>
        <div className={styles.closingActions}>
          <Link className={styles.closingPrimary} href="/partners">
            Partner with Tech Pacific <ArrowUpRight aria-hidden="true" />
          </Link>
          <Link className={styles.closingSecondary} href="/contact">
            Get in touch <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
