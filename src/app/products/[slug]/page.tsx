import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductBySlug, products } from "@/data/products";
import styles from "./page.module.css";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return { title: "Product not found | Tech Pacific" };
  }

  return {
    title: `${product.name} | Tech Pacific Distribution`,
    description: product.summary,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const emailSubject = encodeURIComponent(`${product.name} product enquiry`);

  return (
    <main className={styles.main}>
      <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/products">Products</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{product.name}</span>
      </nav>

      <article className={styles.productPage}>
        <div className={styles.productIntro}>
          <div className={styles.productMeta}>
            <span>{product.vendor}</span>
            <span>{product.category}</span>
            <span className={styles.exampleTag}>Example model</span>
          </div>

          <h1>{product.name}</h1>
          <p className={styles.summary}>{product.summary}</p>
          <p className={styles.description}>{product.description}</p>

          <div className={styles.actions}>
            <a
              className={styles.primaryAction}
              href={`mailto:George@techpacificgroup.com?subject=${emailSubject}`}
            >
              Request current availability
            </a>
            <a className={styles.secondaryAction} href="tel:+971585185929">
              Call Tech Pacific
            </a>
          </div>

          <p className={styles.availabilityNote}>
            Example product information only. Confirm current product lines,
            configurations, availability, and delivery timing with Tech Pacific.
          </p>

          <a
            className={styles.manufacturerLink}
            href={product.manufacturerUrl}
            target="_blank"
            rel="noreferrer"
          >
            Manufacturer information <span aria-hidden="true">↗</span>
          </a>
        </div>

        <aside className={styles.specPanel}>
          <p className={styles.specEyebrow}>PRODUCT PROFILE / {product.number}</p>
          <h2>Configuration highlights</h2>
          <dl className={styles.specList}>
            {product.specifications.map((spec) => (
              <div className={styles.specRow} key={spec.label}>
                <dt>{spec.label}</dt>
                <dd>{spec.value}</dd>
              </div>
            ))}
          </dl>

          <h2 className={styles.highlightsHeading}>At a glance</h2>
          <ul className={styles.highlights}>
            {product.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </aside>
      </article>

      <div className={styles.backLinkWrap}>
        <Link href="/products">← Back to all products</Link>
      </div>
    </main>
  );
}
