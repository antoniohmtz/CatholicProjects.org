import styles from "./loading/busy.module.css";

export default function BusyLabel({ label }: { label: string }) {
  return (
    <span className={styles.busy}>
      <span className={styles.spinner} aria-hidden="true" />
      {label}
    </span>
  );
}
