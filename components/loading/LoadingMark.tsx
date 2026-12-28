import styles from "./busy.module.css";

export default function LoadingMark({
  label,
  compact = false,
}: {
  label: string;
  compact?: boolean;
}) {
  return (
    <div className={compact ? styles.markCompact : styles.mark} aria-busy="true" aria-live="polite">
      <span className={styles.ring} aria-hidden="true" />
      <span className={styles.srOnly} role="status">
        {label}
      </span>
    </div>
  );
}
