import Image from "next/image";
import { roles, lenovoProjects } from "@/data/portfolio";
import { getDictionary } from "@/lib/dictionary";
import { dateRange, type Locale } from "@/lib/site";
import { Section } from "@/components/Section/Section";
import styles from "./Experience.module.css";
import shared from "@/styles/shared.module.css";

export function Experience({ locale }: { locale: Locale }) {
  const { experience: c } = getDictionary(locale);
  return (
    <div className={styles.experienceBand}>
      <Section id="experience" title={c.title}>
        <div className={styles.career}>
          <h3>{c.tenure}</h3>
          <ol className={styles.timeline}>
            {roles.map((role, i) => (
              <li key={role.title}>
                <div>
                  <h4>{c.roleTitles[i]}</h4>
                  <p className={shared.dateRange}>
                    {dateRange(
                      locale,
                      role.start,
                      "end" in role ? role.end : undefined,
                    )}
                  </p>
                </div>
                <p>{c.roles[i]}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className={styles.lenovoHeading}>
          <h3>{c.projects}</h3>
          <p>{c.confidentiality}</p>
        </div>
        <div className={styles.lenovoGrid}>
          {lenovoProjects.map((p) => (
            <article key={p.id} className={styles.lenovoProject}>
              <div
                className={styles.lenovoThumbnail}
              >
                <Image
                  {...p.image}
                  alt={c.imageAlts[p.id]}
                  sizes="(max-width: 720px) calc(100vw - 40px), (max-width: 1352px) 50vw, 598px"
                />
              </div>
              <div>
                <p className={shared.dateRange}>
                  {dateRange(locale, p.start, "end" in p ? p.end : undefined)}
                </p>
                <h4>{p.name}</h4>
                <p className={styles.description}>{c.items[p.id]}</p>
                <p className={`${shared.techList} ${styles.stack}`}>{p.stack.join(" · ")}</p>
                <span className={styles.contribution}>
                  {c.contribution} · Lenovo R&D
                </span>
              </div>
            </article>
          ))}
        </div>
      </Section>
    </div>
  );
}
