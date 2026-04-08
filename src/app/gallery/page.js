"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import LightboxDialog from "../../components/LightboxDialog";
import SiteNav from "../../components/SiteNav";
import { gallery } from "../../data/gallery";
import styles from "./page.module.css";

export default function GalleryPage() {
  const [activePhotoIndex, setActivePhotoIndex] = useState(null);

  const photos = useMemo(
    () =>
      gallery.flatMap((model) =>
        model.photos.map((photo) => ({
          src: photo.src,
          alt: photo.alt,
          modelId: model.id,
          handle: model.handle,
        }))
      ),
    []
  );

  const modelStartIndexes = useMemo(() => {
    const startMap = new Map();
    let cursor = 0;

    for (const model of gallery) {
      startMap.set(model.id, cursor);
      cursor += model.photos.length;
    }

    return startMap;
  }, []);

  useEffect(() => {
    if (activePhotoIndex === null) {
      return;
    }

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [activePhotoIndex]);

  const handleImageClick = (modelId, modelPhotoIndex) => {
    const modelStartIndex = modelStartIndexes.get(modelId) ?? 0;
    setActivePhotoIndex(modelStartIndex + modelPhotoIndex);
  };

  const handleClose = () => {
    setActivePhotoIndex(null);
  };

  const handlePrev = () => {
    setActivePhotoIndex((prev) => {
      if (prev === null) {
        return prev;
      }

      return (prev - 1 + photos.length) % photos.length;
    });
  };

  const handleNext = () => {
    setActivePhotoIndex((prev) => {
      if (prev === null) {
        return prev;
      }

      return (prev + 1) % photos.length;
    });
  };

  const activePhoto = activePhotoIndex !== null ? photos[activePhotoIndex] : null;

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <SiteNav currentPath="/gallery" className={styles.nav} />
      </header>

      <div className={styles.wall}>
        {gallery.map((model) => (
          <section
            key={model.id}
            id={model.id}
            aria-label={model.title}
            className={styles.group}
            style={{ "--overlay-position": model.overlayPosition ?? "50%" }}
          >
            <div className={styles.grid}>
              {model.photos.map((photo, photoIndex) => (
                <button
                  key={photo.src}
                  type="button"
                  className={styles.photoButton}
                  onClick={() => handleImageClick(model.id, photoIndex)}
                  aria-label={`Open ${model.title} photo ${photoIndex + 1}`}
                >
                  <div className={styles.imageFrame}>
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      className={styles.image}
                      sizes="(max-width: 699px) 50vw, (max-width: 1023px) 33vw, (max-width: 1439px) 25vw, 20vw"
                    />
                  </div>
                </button>
              ))}
            </div>

            <div className={styles.overlayWrap}>
              <span className={styles.overlay}>{model.handle}</span>
            </div>
          </section>
        ))}
      </div>

      <LightboxDialog
        isOpen={activePhotoIndex !== null}
        photo={activePhoto}
        photoIndex={activePhotoIndex ?? 0}
        totalPhotos={photos.length}
        onClose={handleClose}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </main>
  );
}
