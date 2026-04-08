import Image from "next/image";
import SiteNav from "../../components/SiteNav";
import styles from "./page.module.css";

const INSTAGRAM_HANDLE = "@conocido.desconocido";
const INSTAGRAM_URL = "https://www.instagram.com/conocido.desconocido/";
const EMAIL_ADDRESS = "r.guzzanti@gmail.com";
const EMAIL_HREF =
  "mailto:hola@rodrigoguzzanti.com?subject=Consulta%20desde%20portfolio";

export default function Contact() {
  return (
    <main className={styles.page}>
      <div className={styles.backgroundWrap}>
        <Image
          src="/images/index/purefioroni-08.webp"
          alt="Editorial portrait background"
          fill
          priority
          sizes="100vw"
          className={styles.background}
        />
        <div className={styles.scrim} />
      </div>

      <div className={styles.frame}>
        <header className={styles.header}>
          <SiteNav currentPath="/contact" className={styles.nav} />
        </header>

        <section className={styles.content}>
          <div className={styles.card}>
            <div className={styles.cardInner}>
              <h1 className={styles.title}>Hablemos :)</h1>

              <div className={styles.contactList}>
                <a
                  href={INSTAGRAM_URL}
                  className={styles.contactLink}
                  target="_blank"
                  rel="noreferrer"
                >
                  {INSTAGRAM_HANDLE}
                </a>

                <a href={EMAIL_HREF} className={styles.contactLink}>
                  {EMAIL_ADDRESS}
                </a>
              </div>

              
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
