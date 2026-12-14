import { projects } from "@/data/portfolio";
import { getDictionary } from "@/lib/dictionary";
import { site, type Locale } from "@/lib/site";
import { ProjectCard } from "@/components/ProjectCard/ProjectCard";
import { Section } from "@/components/Section/Section";
import { Arrow } from "@/components/Arrow/Arrow";
import styles from "./FeaturedWork.module.css";
import shared from "@/styles/shared.module.css";

export function FeaturedWork({ locale }: { locale: Locale }) {
  const { work } = getDictionary(locale);
  return (
    <Section id="work" title={work.title}>
      <div className={styles.projectsGrid}>
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} locale={locale} />
        ))}
      </div>
      <article className={styles.workSummary}>
        <div>
          <span className={styles.statusLabel}>{work.privateProject}</span>
          <h3>MCP - SharePoint</h3>
        </div>
        <p>{work.sharePoint}</p>
        <span className={shared.techList}>TypeScript · MCP</span>
      </article>
      <article className={styles.workSummary}>
        <div>
          <span className={styles.statusLabel}>{work.progress}</span>
          <h3>Benchmark Bundlers</h3>
        </div>
        <p>{work.benchmark}</p>
        <a
          href={`${site.github}/Benchmark-Bundlers`}
          aria-label={`${work.repository}: Benchmark Bundlers`}
        >
          GitHub
          <Arrow diagonal />
        </a>
      </article>
    </Section>
  );
}
