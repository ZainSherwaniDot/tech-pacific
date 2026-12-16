import styles from "./SocialLinks.module.css";

const socialLinks = [
  { name: "YouTube", profile: "https://www.youtube.com/@TPDFZCO", mark: "youtube" },
  { name: "X", profile: "https://x.com/TPDFZCO", mark: "x" },
  { name: "TikTok", profile: "https://www.tiktok.com/@TPDFZCO", mark: "tiktok" },
  { name: "Instagram", profile: "https://www.instagram.com/TPDFZCO", mark: "instagram" },
  { name: "Facebook", profile: "https://www.facebook.com/TPDFZCO", mark: "facebook" },
  { name: "LinkedIn", profile: "https://www.linkedin.com/company/tpdfzco", mark: "linkedin" },
];

function SocialMark({ mark }: { mark: string }) {
  switch (mark) {
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.6 3.6 12 3.6 12 3.6s-7.6 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.8.5 9.4.5 9.4.5s7.6 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
        </svg>
      );
    case "x":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.7 5.6 22H2.4l7.3-8.4L1.8 2h6.5l4.5 6.7L18.9 2Zm-1.1 18h1.7L7.2 3.9H5.4L17.8 20Z" />
        </svg>
      );
    case "tiktok":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19.6 5.8a5.9 5.9 0 0 1-3.5-4.9V.5h-4.4v15.2a3.3 3.3 0 1 1-2.4-3.2V8a7.7 7.7 0 1 0 6.8 7.7V8a10.2 10.2 0 0 0 6 1.9V5.5a5.9 5.9 0 0 1-2.5.3Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle className={styles.dot} cx="17.7" cy="6.5" r="1" />
        </svg>
      );
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M13.7 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5H17V3.6c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.3H8.2V13h2.6v8h2.9Z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19 3h-14a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM8 18H5V9h3v9ZM6.5 7.8a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4ZM19 18h-3v-4.4c0-1.1 0-2.4-1.5-2.4s-1.7 1.1-1.7 2.3V18h-3V9h2.9v1.2h.1a3.2 3.2 0 0 1 2.8-1.5c3 0 3.5 2 3.5 4.5V18Z" />
        </svg>
      );
  }
}

export default function SocialLinks({ size = "compact" }: { size?: "compact" | "large" }) {
  return (
    <div className={`${styles.links} ${size === "large" ? styles.large : ""}`} role="group" aria-label="Social profiles">
      {socialLinks.map((social) => (
        <a
          className={styles.link}
          href={social.profile}
          key={social.name}
          target="_blank"
          rel="noreferrer"
          aria-label={`Tech Pacific on ${social.name} (opens in a new tab)`}
        >
          <SocialMark mark={social.mark} />
        </a>
      ))}
    </div>
  );
}
