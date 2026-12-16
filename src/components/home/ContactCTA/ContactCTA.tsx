import ContactForm from "./ContactForm";
import styles from "./ContactCTA.module.css";

const email = "Zain.Sherwani@TechPacificGroup.com";
const phone = "+971 58 518 5929";

export default function ContactCTA() {
  return (
    <section
      className={`sectionMargin ${styles.section}`}
      id="contact"
      aria-labelledby="contact-heading"
    >
      <div className={styles.layout}>
        <div className={styles.contactInfo}>
          <p className={styles.eyebrow}>NEXT STEP / CONTACT TECH PACIFIC</p>
          <h2 id="contact-heading">Let&apos;s talk distribution.</h2>
          <p className={styles.copy}>
            Whether you&apos;re a reseller looking for infrastructure or a
            vendor seeking regional channel reach, tell us where you&apos;re
            starting from.
          </p>
          <p className={styles.contactNote}>
            Reseller, vendor and product enquiries are welcome.
          </p>

          <div className={styles.directDetails}>
            <p className={styles.detailHeading}>DIRECT CONTACT</p>
            <a href={`mailto:${email}`}>
              <span>EMAIL</span>
              <strong>{email}</strong>
              <span aria-hidden="true">↗</span>
            </a>
            <a href="tel:+971585185929">
              <span>PHONE</span>
              <strong>{phone}</strong>
              <span aria-hidden="true">↗</span>
            </a>
            <p className={styles.registeredOffice}>
              <span>REGISTERED OFFICE</span>
              <strong>Dubai, United Arab Emirates (Free Zone)</strong>
            </p>
          </div>
        </div>

        <div className={styles.formColumn}>
          <div className={styles.formHeading}>
            <p className={styles.eyebrow}>SEND AN ENQUIRY</p>
            <p>Share a few details and we&apos;ll get the conversation started.</p>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
