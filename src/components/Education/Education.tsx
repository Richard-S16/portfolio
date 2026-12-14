import { getDictionary } from "@/lib/dictionary";
import type { Locale } from "@/lib/site";
import styles from "./Education.module.css";
import shared from "@/styles/shared.module.css";

export function Education({ locale }: { locale: Locale }) {
  const c = getDictionary(locale).about;
  return (
    <div className={styles.aboutDetails}>
      <div>
        <h3>{c.education}</h3>
        <p className={styles.degree}>{c.degree}</p>
        {locale === "en" ? (
          <p lang="pt-BR">Tecnólogo em Sistemas para Internet</p>
        ) : null}
        <p>{c.school}</p>
        <p className={shared.dateRange}>{c.dates}</p>
      </div>
      <div>
        <h3>{c.languages}</h3>
        <p className={shared.preserveLines}>{c.languageText}</p>
      </div>
    </div>
  );
}
