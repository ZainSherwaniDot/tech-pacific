import styles from "./DistributionModel.module.css";

const capabilities = [
  {
    number: "01",
    label: "LOGISTICS & FULFILLMENT",
    title: "Move products across the region",
    description:
      "Regional stock positioning and import/export handling through UAE trade lanes.",
  },
  {
    number: "02",
    label: "FINANCING & CREDIT",
    title: "Support qualified partners",
    description:
      "Credit terms may be available to qualified resellers for larger hardware deals.",
  },
  {
    number: "03",
    label: "TECHNICAL PRE-SALES",
    title: "Plan the right configuration",
    description:
      "Sizing, bill-of-material support, and vendor-aligned technical guidance for partner projects.",
  },
];

export default function DistributionModel() {
  return (
    <section
      className={`sectionMargin ${styles.section}`}
      id="distribution"
      aria-labelledby="distribution-heading"
    >
      <div className={styles.introLayout}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>THE DISTRIBUTION MODEL</p>
          <h2 id="distribution-heading">One hub. Two directions.</h2>
          <p className={styles.introCopy}>
            Tech Pacific connects global and regional vendors with reseller and
            system integrator partners across the GCC and wider MEA.
          </p>
        </div>

        <div className={styles.flowPanel}>
          <p className={styles.flowLabel}>A TWO-TIER CHANNEL</p>
          <ol className={styles.routeFlow} aria-label="Distribution flow">
            <li className={styles.routeNode}>
              <span className={styles.routeNumber}>01 / SOURCE</span>
              <strong>Vendors</strong>
              <small>Global and regional manufacturers</small>
            </li>
            <li className={`${styles.routeNode} ${styles.distributorNode}`}>
              <span className={styles.routeNumber}>02 / DISTRIBUTOR</span>
              <strong>Tech Pacific</strong>
              <small>Dubai hub · GCC &amp; MEA</small>
            </li>
            <li className={styles.routeNode}>
              <span className={styles.routeNumber}>03 / CHANNEL</span>
              <strong>Resellers</strong>
              <small>Resellers and system integrators</small>
            </li>
          </ol>
          <p className={styles.channelRule}>
            <span aria-hidden="true" />
            Vendor to reseller, never direct to end user.
          </p>
        </div>
      </div>

      <div className={styles.capabilities} aria-label="Channel support">
        {capabilities.map((capability) => (
          <article className={styles.capability} key={capability.number}>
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
  );
}
