import { site } from "@/data/site";
import styles from "./HomeFooter.module.css";

export default function HomeFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div>
          <p className={styles.line}>
            {site.name} is a {site.role} in {site.location}.
          </p>
          <p className={styles.copy}>© {new Date().getFullYear()} Lenx Prince Design</p>
        </div>
        <nav aria-label="Follow" className={styles.follow}>
          <p className={styles.label}>Follow</p>
          <ul>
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
    </footer>
  );
}
