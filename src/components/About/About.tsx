import { getDictionary } from "@/lib/dictionary";
import type { Locale } from "@/lib/site";
import { Education } from "@/components/Education/Education";
import styles from "./About.module.css";
import shared from "@/styles/shared.module.css";

export function About({ locale }: { locale: Locale }) {
  const c = getDictionary(locale).about;
  return (
    <section
      className={`${styles.about} ${shared.section} ${shared.wrap}`}
      id="about"
      aria-labelledby="about-title"
    >
      <div>
        <h2 id="about-title">{c.title}</h2>
        <p className={styles.aboutCopy}>{c.text}</p>
      </div>
      <Education locale={locale} />
    </section>
  );
}
