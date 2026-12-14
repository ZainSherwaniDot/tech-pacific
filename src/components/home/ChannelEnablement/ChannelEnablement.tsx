import styles from "./ChannelEnablement.module.css";

const enablement = [
  {
    number: "01",
    label: "ONBOARD",
    title: "Partner onboarding",
    description:
      "A clear point of entry for reseller and vendor relationships.",
  },
  {
    number: "02",
    label: "REGISTER",
    title: "Deal registration",
    description:
      "Bring reseller opportunities into the distributor channel.",
  },
  {
    number: "03",
    label: "COORDINATE",
    title: "Vendor programs",
    description:
      "Coordinate vendor initiatives through one distribution partner.",
  },
];

export default function ChannelEnablement() {
  return (
    <section
      className={`sectionMargin ${styles.section}`}
      aria-labelledby="channel-enablement-heading"
    >
      <div className={styles.sectionHeader}>
        <div>
          <p className={styles.eyebrow}>CHANNEL ENABLEMENT</p>
          <h2 id="channel-enablement-heading">
            Support behind every partnership.
          </h2>
        </div>
        <p className={styles.introCopy}>
          Partner onboarding, deal registration and vendor program management
          support both sides of Tech Pacific&apos;s distribution network.
        </p>
      </div>

      <div className={styles.enablementGrid}>
        {enablement.map((item) => (
          <article className={styles.enablementItem} key={item.number}>
            <div className={styles.itemMeta}>
              <span className={styles.itemNumber}>{item.number}</span>
              <span>{item.label}</span>
            </div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
