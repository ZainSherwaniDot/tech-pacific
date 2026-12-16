import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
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

export default function ProductPage({ params }: ProductPageProps) {
  return (
    <main className={styles.main}>
      <Suspense fallback={<ProductPageSkeleton />}>
        <ProductContent params={params} />
      </Suspense>
    </main>
  );
}

async function ProductContent({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const emailSubject = encodeURIComponent(`${product.name} product enquiry`);

  return (
    <>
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
              href={`mailto:Zain.Sherwani@TechPacificGroup.com?subject=${emailSubject}`}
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
    </>
  );
}

function ProductPageSkeleton() {
  return (
    <div className={styles.loadingShell} role="status">
      <span className={styles.screenReaderOnly}>Loading product details</span>
      <div className={styles.loadingBreadcrumb} aria-hidden="true" />
      <div className={`${styles.productPage} ${styles.loadingPage}`} aria-hidden="true">
        <div className={styles.loadingIntro}>
          <div className={`${styles.skeletonBar} ${styles.skeletonMeta}`} />
          <div className={`${styles.skeletonBar} ${styles.skeletonTitle}`} />
          <div className={`${styles.skeletonBar} ${styles.skeletonTitleShort}`} />
          <div className={`${styles.skeletonBar} ${styles.skeletonBody}`} />
          <div className={`${styles.skeletonBar} ${styles.skeletonBodyShort}`} />
          <div className={styles.loadingActions}>
            <div className={`${styles.skeletonBar} ${styles.skeletonButton}`} />
            <div className={`${styles.skeletonBar} ${styles.skeletonButton}`} />
          </div>
          <div className={`${styles.skeletonBar} ${styles.skeletonFootnote}`} />
        </div>
        <div className={styles.loadingSpecs}>
          <div className={`${styles.skeletonBar} ${styles.skeletonMeta}`} />
          <div className={`${styles.skeletonBar} ${styles.skeletonSubheading}`} />
          {Array.from({ length: 5 }, (_, index) => (
            <div className={styles.loadingSpecRow} key={index}>
              <span className={`${styles.skeletonBar} ${styles.skeletonSpecLabel}`} />
              <span className={`${styles.skeletonBar} ${styles.skeletonSpecValue}`} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
