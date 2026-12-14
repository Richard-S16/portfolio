import Link from "next/link";
import { getDictionary } from "@/lib/dictionary";
import { localePath, type Locale } from "@/lib/site";
import { Section } from "@/components/Section/Section";
import { Arrow } from "@/components/Arrow/Arrow";
import styles from "./Skills.module.css";
import shared from "@/styles/shared.module.css";

export function Skills({ locale }: { locale: Locale }) {
  const c = getDictionary(locale).expertise;
  return (
    <Section id="expertise" title={c.title}>
      <div className={styles.expertiseGrid}>
        {c.items.map((item) => (
          <article key={item.slug}>
            <h3>{item.title}</h3>
            <p className={styles.description}>{item.text}</p>
            <p className={`${shared.techList} ${styles.stack}`}>{item.tools}</p>
            <Link
              className={shared.textLink}
              href={localePath(locale, `/work/${item.slug}`)}
            >
              {item.proof}
              <Arrow diagonal />
            </Link>
          </article>
        ))}
      </div>
    </Section>
  );
}
