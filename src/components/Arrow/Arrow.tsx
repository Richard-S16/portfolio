import styles from "./Arrow.module.css";

const rotation = {
  right: "",
  left: styles.arrowLeft,
  up: styles.arrowUp,
  down: styles.arrowDown,
};

export function Arrow({
  diagonal = false,
  direction = "right",
}: {
  diagonal?: boolean;
  direction?: "right" | "left" | "up" | "down";
}) {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${styles.arrow} ${rotation[direction]}`}
    >
      {diagonal ? (
        <path d="M6 18 18 6M6 6h12v12" />
      ) : (
        <path d="M4 12h15m-6-6 6 6-6 6" />
      )}
    </svg>
  );
}
