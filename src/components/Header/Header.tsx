import Link from "next/link";
import type { Locale } from "@/lib/site";
import { localePath } from "@/lib/site";
import { getDictionary } from "@/lib/dictionary";
import { ThemeToggle } from "@/components/ThemeToggle/ThemeToggle";
import { Arrow } from "@/components/Arrow/Arrow";
import styles from "./Header.module.css";
import shared from "@/styles/shared.module.css";

export function Header({
  locale,
  path = "",
}: {
  locale: Locale;
  path?: string;
}) {
  const { nav } = getDictionary(locale);
  const home = localePath(locale);
  const other = locale === "en" ? "pt-br" : "en";
  const links = [
    ["work", nav.work],
    ["experience", nav.experience],
    ["about", nav.about],
    ["contact", nav.contact],
  ];

  return (
    <header className={`${styles.siteHeader} ${shared.wrap}`} id="top">
      <Link href={home} className={shared.wordmark}>
        <span className={shared.brandMark}>
          r<span>.</span>
        </span>
        <span>Richard Schmidt</span>
      </Link>
      <nav
        className={styles.desktopNav}
        aria-label={locale === "en" ? "Main navigation" : "Navegação principal"}
      >
        {links.map(([id, label]) => (
          <a key={id} href={`${home}#${id}`}>
            {label}
          </a>
        ))}
      </nav>
      <div className={styles.headerTools}>
        <Link
          href={localePath(other, path)}
          hrefLang={other === "en" ? "en" : "pt-BR"}
          className={styles.languageSwitch}
          title={nav.language}
        >
          <span className={locale === "en" ? styles.current : undefined}>EN</span>
          <span className={styles.languageDivider}>/</span>
          <span className={locale === "pt-br" ? styles.current : undefined}>PT</span>
          <span className={styles.visuallyHidden}> — {nav.language}</span>
        </Link>
        <ThemeToggle label={nav.theme} />
        <a className={styles.headerResume} href="/resume.pdf">
          {nav.resume}
          <Arrow diagonal />
        </a>
      </div>
      <details className={styles.mobileNav}>
        <summary>
          {nav.menu}
          <span aria-hidden="true"> +</span>
        </summary>
        <nav aria-label={nav.menu}>
          {links.map(([id, label]) => (
            <a key={id} href={`${home}#${id}`}>
              {label}
            </a>
          ))}
          <a href="/resume.pdf">{nav.resume}</a>
        </nav>
      </details>
    </header>
  );
}
