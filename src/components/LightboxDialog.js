"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./LightboxDialog.module.css";

export default function LightboxDialog({
  isOpen,
  photo,
  photoIndex,
  totalPhotos,
  onClose,
  onPrev,
  onNext,
}) {
  const dialogRef = useRef(null);
  const touchStartX = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }

      const animationFrame = requestAnimationFrame(() => {
        setIsVisible(true);
      });

      return () => cancelAnimationFrame(animationFrame);
    }

    setIsVisible(false);

    if (dialog.open) {
      const timer = setTimeout(() => {
        dialog.close();
      }, 140);

      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        onPrev();
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        onNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onPrev, onNext]);

  const handleCancel = (event) => {
    event.preventDefault();
    onClose();
  };

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  const handleTouchStart = (event) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) {
      return;
    }

    const touchEndX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const deltaX = touchEndX - touchStartX.current;

    if (Math.abs(deltaX) > 45) {
      if (deltaX > 0) {
        onPrev();
      } else {
        onNext();
      }
    }

    touchStartX.current = null;
  };

  return (
    <dialog
      ref={dialogRef}
      className={`${styles.dialog} ${isVisible ? styles.visible : ""}`}
      onCancel={handleCancel}
      onClick={handleBackdropClick}
      aria-label="Fullscreen gallery viewer"
    >
      <div
        className={styles.surface}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <button
          type="button"
          className={`${styles.control} ${styles.close}`}
          onClick={onClose}
          aria-label="Close lightbox"
        >
          Close
        </button>

        <button
          type="button"
          className={`${styles.control} ${styles.prev}`}
          onClick={onPrev}
          aria-label="Previous image"
        >
          Prev
        </button>

        <button
          type="button"
          className={`${styles.control} ${styles.next}`}
          onClick={onNext}
          aria-label="Next image"
        >
          Next
        </button>

        {photo ? (
          <figure className={styles.figure}>
            <div className={styles.imageWrap}>
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="100vw"
                className={styles.image}
                priority
              />
            </div>
            <figcaption className={styles.caption}>
              <span>{photo.handle}</span>
              <span>
                {photoIndex + 1} / {totalPhotos}
              </span>
            </figcaption>
          </figure>
        ) : null}
      </div>
    </dialog>
  );
}
