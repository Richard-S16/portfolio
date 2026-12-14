import Image from "next/image";
import type { Project } from "@/data/portfolio";
import styles from "./ProjectPreview.module.css";

export function ProjectPreview({
  field,
  className,
  image,
  sizes = "(max-width: 720px) calc(100vw - 40px), (max-width: 1352px) 58vw, 710px",
}: {
  field: Project["field"];
  className?: string;
  image: { src: string; alt: string; width: number; height: number };
  sizes?: string;
}) {
  return (
    <div className={`${styles.projectPreview} ${className ?? ""}`} data-field={field}>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
      />
    </div>
  );
}
