import styles from "./RegionalReach.module.css";

const contactEmail = "George@techpacificgroup.com";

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

export default function RegionalReach() {
  return (
    <section
      className={`sectionMargin overlaySection ${styles.section}`}
      id="trade-routes"
      aria-labelledby="regional-reach-heading"
    >
      <div className={styles.layout}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>REGIONAL REACH / TRADE ROUTES</p>
          <h2 id="regional-reach-heading">Routes converge on Dubai.</h2>
          <p className={styles.copy}>
            Tech Pacific&apos;s two-tier network connects vendor origins in the
            United States, Taiwan and South Korea with reseller markets in
            Saudi Arabia, Qatar, Egypt and Kenya through its Dubai hub.
          </p>
          <a
            className={`custom-btn custom-btn-primary ${styles.cta}`}
            href={`mailto:${contactEmail}?subject=Regional%20coverage%20enquiry`}
          >
            Discuss your route <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className={styles.coveragePanel} role="group" aria-label="Trade route examples">
          <div className={styles.panelHeader}>
            <span>EXAMPLE TRADE ROUTES</span>
            <span>DUBAI, UAE / DISTRIBUTION HUB</span>
          </div>

          <div className={styles.flowBoard}>
            <svg
              className={styles.routeDiagram}
              viewBox="0 0 1000 310"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path className={styles.vendorRoute} d="M400 123 C440 130 460 145 500 155" />
              <path className={styles.vendorRoute} d="M400 177 C430 170 460 160 500 155" />
              <path className={styles.vendorRoute} d="M400 231 C440 220 460 165 500 155" />
              <path className={styles.resellerRoute} d="M500 155 C540 140 560 100 600 96" />
              <path className={styles.resellerRoute} d="M500 155 C540 150 560 150 600 150" />
              <path className={styles.resellerRoute} d="M500 155 C540 160 560 200 600 204" />
              <path className={styles.resellerRoute} d="M500 155 C540 170 560 250 600 258" />
            </svg>

            <div className={`${styles.routeGroup} ${styles.vendorGroup}`}>
              <h3 className={styles.groupHeading}>
                <span>01 / TIER 1</span>
                Vendor to distributor
              </h3>
              <ul className={styles.locations}>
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

            <div className={styles.hubColumn}>
              <div className={styles.hubLabel}>
                <span className={styles.hubLed} aria-hidden="true" />
                <span>
                  <strong>Dubai</strong>
                  <small>UAE hub</small>
                </span>
              </div>
            </div>

            <div className={`${styles.routeGroup} ${styles.resellerGroup}`}>
              <h3 className={styles.groupHeading}>
                <span>02 / TIER 2</span>
                Distributor to reseller
              </h3>
              <ul className={styles.locations}>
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

          <div className={styles.legend} aria-label="Route legend">
            <span>
              <i className={styles.vendorKey} aria-hidden="true" />
              Tier 1 / vendor to distributor
            </span>
            <span>
              <i className={styles.resellerKey} aria-hidden="true" />
              Tier 2 / distributor to reseller
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
