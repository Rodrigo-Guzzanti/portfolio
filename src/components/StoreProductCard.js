import Image from "next/image";
import Link from "next/link";
import styles from "./StoreProductCard.module.css";

export default function StoreProductCard({ product, priority = false }) {
  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        <Image
          src={product.image.src}
          alt={product.image.alt}
          fill
          priority={priority}
          sizes="(max-width: 900px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className={styles.image}
        />
      </div>

      <div className={styles.content}>
        <div className={styles.meta}>
          <p className={styles.type}>{product.type}</p>
          <p className={styles.price}>{product.price}</p>
        </div>

        <div className={styles.copy}>
          <h2 className={styles.title}>{product.title}</h2>
          <p className={styles.description}>{product.description}</p>
        </div>

        <Link href={product.ctaHref} className="button-inline">
          {product.ctaLabel}
        </Link>
      </div>
    </article>
  );
}
