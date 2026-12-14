import Link from "next/link";
import { getDictionary } from "@/lib/dictionary";
import { localePath, type Locale } from "@/lib/site";
import { Arrow } from "@/components/Arrow/Arrow";
import styles from "./NotFoundContent.module.css";
import shared from "@/styles/shared.module.css";

export function NotFoundContent({ locale }: { locale: Locale }) {
  const { notFound: copy } = getDictionary(locale);
  const other = locale === "en" ? "pt-br" : "en";
  return (
    <main className={`${styles.notFound} ${shared.wrap}`}>
      <Link href={localePath(locale)} className={shared.wordmark}>
        Richard Schmidt
      </Link>
      <p>404</p>
      <h1>{copy.title}</h1>
      <p>{copy.description}</p>
      <Link href={localePath(locale)} className={`${shared.button} ${shared.primary}`}>
        {copy.back}
        <Arrow />
      </Link>
      <Link
        href={localePath(other)}
        lang={other === "en" ? "en" : "pt-BR"}
        className={shared.textLink}
      >
        {copy.otherLanguage}
      </Link>
    </main>
  );
}
