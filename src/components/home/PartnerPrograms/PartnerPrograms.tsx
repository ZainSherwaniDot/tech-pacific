import styles from "./PartnerPrograms.module.css";

const contactEmail = "Zain.Sherwani@TechPacificGroup.com";

const partnerPaths = [
  {
    number: "01",
    type: "RESELLER PARTNERS",
    title: "Build with the right infrastructure.",
    description:
      "Get access to infrastructure products and channel support for your customer projects.",
    benefits: [
      "Infrastructure product access",
      "Technical pre-sales support",
      "Credit terms for qualified resellers",
    ],
    action: "Become a reseller",
    subject: "Reseller partner enquiry",
    style: "reseller",
  },
  {
    number: "02",
    type: "VENDOR PARTNERS",
    title: "Reach the regional reseller channel.",
    description:
      "Bring your portfolio to reseller and system integrator partners across the GCC and wider MEA.",
    benefits: [
      "GCC and wider MEA reach",
      "Reseller and integrator relationships",
      "One distribution partner",
    ],
    action: "Partner as a vendor",
    subject: "Vendor partnership enquiry",
    style: "vendor",
  },
];

export default function PartnerPrograms() {
  return (
    <section
      className={`sectionMargin ${styles.section}`}
      id="partner-programs"
      aria-labelledby="partner-programs-heading"
    >
      <div className={styles.sectionContent}>
        <div className={styles.sectionHeader}>
          <div>
            <p className={styles.eyebrow}>PARTNER PROGRAMS / CHANNEL ACCESS</p>
            <h2 id="partner-programs-heading">
              Built for both sides of the channel.
            </h2>
          </div>
          <p className={styles.introCopy}>
            Choose the path that fits your role. Tech Pacific brings vendors
            and reseller partners together through one regional distribution
            network.
          </p>
        </div>

        <div className={styles.partnerGrid}>
          {partnerPaths.map((path) => (
            <article
              className={`${styles.partnerCard} ${
                path.style === "reseller" ? styles.reseller : styles.vendor
              }`}
              key={path.number}
              data-number={path.number}
            >
              <div className={styles.cardMeta}>
                <span>
                  {path.number} / {path.type}
                </span>
                <span className={styles.cardMark} aria-hidden="true">
                  ↗
                </span>
              </div>

              <h3>{path.title}</h3>
              <p className={styles.cardDescription}>{path.description}</p>

              <ul className={styles.benefits}>
                {path.benefits.map((benefit) => (
                  <li key={benefit}>{benefit}</li>
                ))}
              </ul>

              <a
                className={styles.cardAction}
                href={`mailto:${contactEmail}?subject=${encodeURIComponent(
                  path.subject,
                )}`}
              >
                {path.action} <span aria-hidden="true">→</span>
              </a>
            </article>
          ))}
        </div>

        <aside className={styles.incentiveBar} aria-label="Partner incentives">
          <div className={styles.incentiveLabel}>
            <span className={styles.incentiveLed} aria-hidden="true" />
            PARTNER INCENTIVES
          </div>
          <div className={styles.incentiveCopy}>
            <strong>Ask about current incentives.</strong>
            <span>The team can confirm which offers and terms apply.</span>
          </div>
          <a
            className={styles.incentiveAction}
            href={`mailto:${contactEmail}?subject=Partner%20incentives%20enquiry`}
          >
            Ask the team <span aria-hidden="true">↗</span>
          </a>
        </aside>
      </div>
    </section>
  );
}
