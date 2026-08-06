import styles from "./Tag.module.css";

export default function Tag({
  children,
  small = false,
}: {
  children: React.ReactNode;
  small?: boolean;
}) {
  return <span className={`${styles.tag} ${small ? styles.small : ""}`}>{children}</span>;
}
