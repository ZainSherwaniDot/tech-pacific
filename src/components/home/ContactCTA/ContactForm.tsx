"use client";

import type { FormEvent } from "react";
import styles from "./ContactCTA.module.css";

const contactEmail = "Zain.Sherwani@TechPacificGroup.com";

export type ContactFormProps = {
  enquiryTypes?: string[];
  defaultEnquiryType?: string;
  enquiryLabel?: string;
  messageLabel?: string;
  messagePlaceholder?: string;
  submitLabel?: string;
  formNote?: string;
  subjectPrefix?: string;
};

const defaultEnquiryTypes = [
  "Reseller",
  "Vendor",
  "Product availability enquiry",
  "Other",
];

export default function ContactForm({
  enquiryTypes = defaultEnquiryTypes,
  defaultEnquiryType = enquiryTypes[0] ?? "",
  enquiryLabel = "I am a",
  messageLabel = "How can we help?",
  messagePlaceholder,
  submitLabel = "Prepare enquiry email",
  formNote = "The form prepares an email in your mail app with these details.",
  subjectPrefix,
}: ContactFormProps = {}) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const company = String(formData.get("company") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const enquiryType = String(formData.get("enquiryType") ?? "General enquiry");
    const message = String(formData.get("message") ?? "").trim();
    const subject = subjectPrefix
      ? `${subjectPrefix}: ${enquiryType} from ${name}`
      : `${enquiryType} from ${name}`;
    const body = [
      `Name: ${name}`,
      `Company: ${company || "Not provided"}`,
      `Email: ${email}`,
      `Enquiry type: ${enquiryType}`,
      "",
      message,
    ].join("\n");

    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.fieldGrid}>
        <label className={styles.field}>
          <span>Name <span aria-hidden="true">*</span></span>
          <input autoComplete="name" name="name" required />
        </label>

        <label className={styles.field}>
          <span>Company</span>
          <input autoComplete="organization" name="company" />
        </label>

        <label className={styles.field}>
          <span>Work email <span aria-hidden="true">*</span></span>
          <input autoComplete="email" name="email" type="email" required />
        </label>

        <label className={styles.field}>
          <span>{enquiryLabel}</span>
          <select
            key={defaultEnquiryType}
            defaultValue={defaultEnquiryType}
            name="enquiryType"
          >
            {enquiryTypes.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>
        </label>

        <label className={`${styles.field} ${styles.messageField}`}>
          <span>{messageLabel} <span aria-hidden="true">*</span></span>
          <textarea name="message" placeholder={messagePlaceholder} rows={5} required />
        </label>
      </div>

      <div className={styles.formBottom}>
        <p>{formNote}</p>
        <button className={styles.submitButton} type="submit">
          {submitLabel} <span aria-hidden="true">↗</span>
        </button>
      </div>
    </form>
  );
}
