import Link from "next/link";
import { products } from "@/data/products";
import styles from "./page.module.css";

export default function ProductsPage() {
  return (
    <main className={styles.main}>
      <section className={styles.intro} aria-labelledby="catalog-title">
        <p className={styles.eyebrow}>PRODUCTS / CATALOG</p>
        <h1 id="catalog-title">Infrastructure, product by product.</h1>
        <p className={styles.introCopy}>
          Explore illustrative server, storage, GPU, and networking examples.
          Choose a product to see its profile and configuration highlights.
        </p>
        <p className={styles.catalogMeta}>08 EXAMPLE PRODUCTS · GCC / MEA</p>
      </section>

      <section className={styles.catalog} aria-label="Product examples">
        {products.map((product) => (
          <Link
            className={styles.productCard}
            href={`/products/${product.slug}`}
            key={product.slug}
          >
            <div className={styles.cardMeta}>
              <span>{product.number}</span>
              <span>{product.category}</span>
            </div>
            <p className={styles.vendor}>{product.vendor}</p>
            <h2>{product.name}</h2>
            <p className={styles.summary}>{product.summary}</p>
            <ul className={styles.quickSpecs}>
              {product.quickSpecs.slice(0, 2).map((spec) => (
                <li key={spec.label}>
                  <strong>{spec.value}</strong>
                  <span>{spec.label}</span>
                </li>
              ))}
            </ul>
            <span className={styles.cardLink}>
              View product <span aria-hidden="true">↗</span>
            </span>
          </Link>
        ))}
      </section>

      <p className={styles.catalogNote}>
        These example models shape the catalog structure. Confirm current
        product lines, configurations, and availability with Tech Pacific.
      </p>
    </main>
  );
}
