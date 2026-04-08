import Link from "next/link";
import SiteNav from "../../components/SiteNav";
import StoreProductCard from "../../components/StoreProductCard";
import { storeProducts } from "../../data/store";
import styles from "./page.module.css";

export default function Shop() {
  return (
    <main className="site-page">
      <div className="site-frame">
        <header className="page-header">
          <SiteNav currentPath="/shop" />
        </header>

        <div className={`page-content ${styles.layout}`}>
          <section className={styles.intro}>
            <div className="editorial-stack">
              <p className="editorial-kicker">Cosas</p>
              <h1 className="editorial-title">Ediciones y piezas</h1>
            </div>

            <p className={`editorial-lead ${styles.lead}`}>
              Una seleccion breve de objetos :)
            </p>

          </section>

          <section className={styles.grid} aria-label="Productos destacados">
            {storeProducts.map((product, index) => (
              <StoreProductCard
                key={product.id}
                product={product}
                priority={index === 0}
              />
            ))}
          </section>

          <section className={styles.footer}>
            <p className={`editorial-lead ${styles.footerText}`}>
              ¡Si te interesa una pieza escribime!
            </p>

            <div className={styles.footerActions}>
              <Link href="/contact" className="button-inline">
                Hacer una consulta
              </Link>

              <Link href="/gallery" className="button-inline">
                Ver galeria
              </Link>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
