import { getDictionary } from "@/lib/dictionary";
import type { Locale } from "@/lib/site";
import { Arrow } from "@/components/Arrow/Arrow";
import styles from "./Footer.module.css";
import shared from "@/styles/shared.module.css";

export function Footer({ locale }: { locale: Locale }) {
  const { footer } = getDictionary(locale);
  return (
    <footer className={`${styles.siteFooter} ${shared.wrap}`}>
      <p>© {new Date().getFullYear()} Richard Schmidt</p>
      <p>{footer.note}</p>
      <a href="#top">
        {footer.top}
        <Arrow direction="up" />
      </a>
    </footer>
  );
}
