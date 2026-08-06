import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import type { Service } from "@/lib/types";
import styles from "./ServiceCard.module.css";

export default function ServiceCard({ service }: { service: Service }) {
  const href = service.category === "creative" ? "/services/creative" : "/services/growth-tech";
  const hoverImage = service.hover_image_url ?? service.image_url;

  return (
    <Link href={href} className={styles.card}>
      {hoverImage && (
        <div className={styles.bgImage}>
          <Image src={hoverImage} alt="" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
        </div>
      )}
      <div className={styles.overlay} aria-hidden="true" />

      <div className={styles.icon}>
        <Sparkles size={20} />
      </div>
      <h3 className={styles.title}>{service.name}</h3>
      {service.description && <p className={styles.description}>{service.description}</p>}
      <span className={styles.link}>
        Learn More <ArrowRight size={14} />
      </span>
    </Link>
  );
}
