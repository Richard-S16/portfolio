import styles from "./Section.module.css";
import shared from "@/styles/shared.module.css";

export function Section({
  id,
  title,
  children,
  className = "",
}: {
  id: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`${shared.section} ${shared.wrap} ${className}`}
      aria-labelledby={`${id}-title`}
    >
      <h2 className={styles.sectionHeading} id={`${id}-title`}>{title}</h2>
      {children}
    </section>
  );
}
