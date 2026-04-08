import styles from "./GallerySidebar.module.css";

export default function GallerySidebar({ models, activeSectionId }) {
  return (
    <aside className={styles.sidebar}>
      <nav aria-label="Gallery sections">
        <ul className={styles.list}>
          {models.map((model) => {
            const isActive = activeSectionId === model.id;

            return (
              <li key={model.id}>
                <a
                  href={`#${model.id}`}
                  className={`${styles.link} ${isActive ? styles.active : ""}`}
                  aria-current={isActive ? "true" : undefined}
                >
                  {model.handle}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
