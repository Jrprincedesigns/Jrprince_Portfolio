import { site } from "@/data/site";
import FooterScene from "./FooterScene";
import styles from "./HomeFooter.module.css";

export default function HomeFooter() {
  return (
    <FooterScene id="contact">
      <div className={styles.card}>
        <div>
          <p className={styles.line}>
            {site.name} is an {site.role} in {site.location}.
          </p>
          <p className={styles.copy}>
            © {new Date().getFullYear()} Lennox Prince Design
          </p>
        </div>
        <nav aria-label="Contact" className={styles.follow}>
          <p className={styles.label}>Contact</p>
          <ul>
            <li>
              <a href={`mailto:${site.email}`} data-cta="Email me">
                Email
              </a>
            </li>
            <li>
              <a
                href={site.resume}
                target="_blank"
                rel="noopener"
                data-cta="Résumé"
              >
                Résumé
              </a>
            </li>
            {site.socials.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </FooterScene>
  );
}
