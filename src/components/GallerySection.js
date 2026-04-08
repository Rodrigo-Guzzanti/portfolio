import Image from "next/image";
import styles from "./GallerySection.module.css";

export default function GallerySection({ model, onImageClick }) {
  return (
    <section id={model.id} className={styles.section}>
      <header className={styles.header}>
        <h2 className={styles.sectionHandle}>{model.handle}</h2>
      </header>

      <div className={styles.grid}>
        {model.photos.map((photo, photoIndex) => (
          <button
            key={photo.src}
            type="button"
            className={styles.photoButton}
            onClick={() => onImageClick(model.id, photoIndex)}
            aria-label={`Open ${model.title} photo ${photoIndex + 1}`}
          >
            <div className={styles.imageFrame}>
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className={styles.image}
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
