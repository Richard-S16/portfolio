import Link from "next/link";
import type { Project } from "@/data/portfolio";
import { getDictionary } from "@/lib/dictionary";
import { localePath, site, type Locale } from "@/lib/site";
import { Arrow } from "@/components/Arrow/Arrow";
import { ProjectPreview } from "@/components/ProjectPreview/ProjectPreview";
import styles from "./ProjectCard.module.css";
import shared from "@/styles/shared.module.css";

export function ProjectCard({
  project,
  locale,
}: {
  project: Project;
  locale: Locale;
}) {
  const d = getDictionary(locale);
  const c = d.projects[project.slug];
  const href = localePath(locale, `/work/${project.slug}`);
  const cardHref = "liveUrl" in project ? project.liveUrl : href;
  return (
    <article className={styles.projectCard}>
      <Link href={cardHref} className={styles.previewLink}>
        <ProjectPreview
          field={project.field}
          className={styles.cardPreview}
          image={{ ...project.image, alt: c.imageAlt }}
          sizes="(max-width: 720px) calc(100vw - 40px), (max-width: 1352px) 50vw, 598px"
        />
      </Link>
      <div className={styles.projectInfo}>
        <h3>
          <Link href={cardHref}>
            {project.name}
            <Arrow diagonal />
          </Link>
        </h3>
        <p className={styles.projectDescription}>{c.description}</p>
        <p className={`${shared.techList} ${styles.stack}`}>{project.stack.join(" · ")}</p>
        <div className={styles.projectLinks}>
          <Link href={href}>
            {d.work.caseStudy}
            <Arrow />
          </Link>
          <a
            href={`${site.github}/${project.repo}`}
            aria-label={`${d.work.repository}: ${project.name}`}
          >
            GitHub
            <Arrow diagonal />
          </a>
        </div>
      </div>
    </article>
  );
}
