import Link from "next/link";
import styles from "./SiteNav.module.css";

const NAV_ITEMS = [
  { href: "/", label: "Inicio" },
  { href: "/gallery", label: "Galería" },
  { href: "/shop", label: "Tienda" },
  { href: "/contact", label: "Contacto" },
];

export default function SiteNav({
  currentPath = "",
  className = "",
  items = NAV_ITEMS,
}) {
  const navClassName = className
    ? `${styles.nav} ${className}`
    : styles.nav;

  return (
    <nav className={navClassName} aria-label="Main navigation">
      {items.map((item) => {
        const isActive = item.href === currentPath;
        const linkClassName = isActive
          ? `${styles.link} ${styles.active}`
          : styles.link;

        return (
          <Link key={item.href} href={item.href} className={linkClassName}>
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
