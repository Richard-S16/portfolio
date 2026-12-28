import { getDictionary } from "@/lib/dictionary";
import { site, type Locale } from "@/lib/site";
import { Arrow } from "@/components/Arrow/Arrow";
import styles from "./Hero.module.css";
import shared from "@/styles/shared.module.css";

export function Hero({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  return (
    <section className={`${styles.hero} ${shared.wrap}`} aria-labelledby="hero-title">
      <div className={styles.heroMain}>
        <div>
          <h1 id="hero-title">{site.name}</h1>
          <p className={styles.heroRole}>{d.hero.role}</p>
        </div>
        <div>
          <p className={styles.heroIntro}>{d.hero.intro}</p>
          <div className={styles.heroActions}>
            <a className={`${shared.button} ${shared.primary}`} href="#work">
              {d.hero.work}
              <Arrow direction="down" />
            </a>
            <a className={shared.textLink} href="#contact">
              {d.hero.contact}
            </a>
          </div>
        </div>
      </div>
      <div className={styles.heroBottom}>
        <div className={styles.location}>
          <span>{d.hero.location}</span>
          <span className={styles.availability}>
            <span aria-hidden="true" />
            {d.hero.availability}
          </span>
        </div>
        <a className={shared.textLink} href="/resume.pdf">
          {d.nav.resume}
          <Arrow direction="down" />
        </a>
      </div>
    </section>
  );
}
