import { contact } from "@/data/home";
import { site } from "@/data/site";
import styles from "./Contact.module.css";
import ContactChat from "./ContactChat";

/**
 * Contact — an inline chat that closes the page. The section shell renders on
 * the server; the interactive card (ContactChat) is a client component that
 * talks to the Gemini-backed /api/chat, grounded in this portfolio's data.
 */
export default function Contact() {
  return (
    <section id="contact" className={styles.section}>
      <div className={styles.row}>
        <p className={styles.label}>Contact</p>
        <div className={styles.main}>
          <ContactChat
            greeting={contact.greeting}
            suggestions={contact.suggestions}
            socials={site.socials}
          />
          {/* Plain links for people who'd rather not use the chat. */}
          <ul className={styles.direct} aria-label="Other ways to reach me">
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li>
              <a
                href={site.resume}
                target="_blank"
                rel="noopener"
                data-cta="Résumé"
              >
                Résumé (PDF)
              </a>
            </li>
            {site.socials
              .filter((s) => s.label === "LinkedIn")
              .map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.label} <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
