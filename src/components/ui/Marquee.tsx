import type { CSSProperties, ReactNode } from "react";
import styles from "./Marquee.module.css";

interface MarqueeProps {
  children: ReactNode;
  direction?: "left" | "right";
  /** Seconds for one full loop; overrides the --marquee-duration default. */
  speed?: number;
  className?: string;
}

export default function Marquee({ children, direction = "left", speed, className = "" }: MarqueeProps) {
  const style = speed ? ({ "--marquee-speed": `${speed}s` } as CSSProperties) : undefined;

  return (
    <div className={`${styles.wrapper} ${className}`}>
      <div
        className={`${styles.track} ${direction === "right" ? styles.trackReverse : ""}`}
        style={style}
      >
        <div className={styles.group}>{children}</div>
        <div className={styles.group} aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
