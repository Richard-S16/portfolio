import { getDictionary } from "@/lib/dictionary";
import { site, type Locale } from "@/lib/site";
import { Arrow } from "@/components/Arrow/Arrow";
import styles from "./Contact.module.css";
import shared from "@/styles/shared.module.css";

export function Contact({ locale }: { locale: Locale }) {
  const c = getDictionary(locale);
  return (
    <section
      id="contact"
      className={styles.contactBand}
      aria-labelledby="contact-title"
    >
      <div className={`${styles.contact} ${shared.wrap}`}>
        <div>
          <h2 id="contact-title" className={shared.preserveLines}>
            {c.contact.title}
          </h2>
          <p>{c.contact.text}</p>
          <a className={`${shared.button} ${styles.contactButton}`} href={`mailto:${site.email}`}>
            {c.contact.email}
            <Arrow diagonal />
          </a>
        </div>
        <div className={styles.contactDetails}>
          <a className={styles.contactEmail} href={`mailto:${site.email}`}>
            {site.email}
            <Arrow diagonal />
          </a>
          <div className={styles.contactSocials}>
            <a href={site.github}>
              GitHub
              <Arrow diagonal />
            </a>
            <a href={site.linkedin}>
              LinkedIn
              <Arrow diagonal />
            </a>
            <a href="/resume.pdf">
              {c.nav.resume}
              <Arrow diagonal />
            </a>
          </div>
          <p>{c.contact.location}</p>
        </div>
      </div>
    </section>
  );
}
