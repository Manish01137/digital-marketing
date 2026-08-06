import styles from "./Badge.module.css";

export default function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className={styles.badge}>
      <span className={styles.dot} aria-hidden="true" />
      {children}
    </span>
  );
}
