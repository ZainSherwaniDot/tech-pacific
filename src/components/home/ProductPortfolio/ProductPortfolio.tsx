"use client";

import { useState } from "react";
import Link from "next/link";
import { products } from "@/data/products";
import styles from "./ProductPortfolio.module.css";

const contactEmail = "George@techpacificgroup.com";
const contactPhone = "+971 58 518 5929";

export default function ProductPortfolio() {
  const [selectedSlug, setSelectedSlug] = useState(products[0].slug);
  const selectedProduct =
    products.find((product) => product.slug === selectedSlug) ?? products[0];

  const selectProduct = (slug: string) => {
    setSelectedSlug(slug);

    if (window.matchMedia("(max-width: 900px)").matches) {
      document
        .getElementById("selected-product")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      className={`overlaySection sectionMargin ${styles.section}`}
      id="products"
      aria-labelledby="products-heading"
    >
      <div className={styles.sectionHeader}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>PRODUCTS / 01—08</p>
          <h2 id="products-heading">Infrastructure for what comes next.</h2>
          <p className={styles.description}>
            Explore example compute, storage, and networking products from
            across the infrastructure stack.
          </p>
        </div>

        <Link className="custom-btn custom-btn-primary" href="/products">
          Browse all products <span aria-hidden="true">↗</span>
        </Link>
      </div>

      <div className={styles.portfolioGrid}>
        <article
          className={styles.featuredProduct}
          id="selected-product"
        >
          <div className={styles.featuredMeta}>
            <span>{selectedProduct.number} / {selectedProduct.category}</span>
            <span className={styles.previewTag}>Example model</span>
          </div>

          <div className={styles.devicePanel} aria-hidden="true">
            <div className={styles.devicePanelHeader}>
              <span>TECH PACIFIC / PRODUCT PROFILE</span>
              <span>{selectedProduct.number.padStart(2, "0")}</span>
            </div>
            <div className={styles.devicePanelBody}>
              <div className={styles.deviceMark}>
                <i />
                <i />
                <i />
              </div>
              <div className={styles.devicePanelCopy}>
                <span>{selectedProduct.vendor}</span>
                <strong>{selectedProduct.name}</strong>
                <small>{selectedProduct.category}</small>
              </div>
            </div>
            <div className={styles.devicePanelFooter}>
              <span>ILLUSTRATIVE CATALOG DATA</span>
              <span>GCC / MEA</span>
            </div>
          </div>

          <div aria-live="polite" aria-atomic="true">
            <p className={styles.vendorName}>{selectedProduct.vendor}</p>
            <h3>{selectedProduct.name}</h3>
            <p className={styles.featuredSummary}>{selectedProduct.summary}</p>
            <p className={styles.featuredDescription}>
              {selectedProduct.description}
            </p>
          </div>

          <ul className={styles.specs} aria-label="Key product specifications">
            {selectedProduct.quickSpecs.map((spec) => (
              <li key={spec.label}>
                <strong>{spec.value}</strong>
                <span>{spec.label}</span>
              </li>
            ))}
          </ul>

          <div className={styles.productActions}>
            <Link
              className={styles.detailLink}
              href={`/products/${selectedProduct.slug}`}
            >
              View product page <span aria-hidden="true">↗</span>
            </Link>
            <div className={styles.contactActions}>
              <a
                href={`mailto:${contactEmail}?subject=${encodeURIComponent(`${selectedProduct.name} enquiry`)}`}
              >
                Email our team
              </a>
              <a href={`tel:${contactPhone.replaceAll(" ", "")}`}>
                Call Tech Pacific
              </a>
            </div>
          </div>
        </article>

        <div
          className={styles.productPicker}
          role="group"
          aria-label="Choose a product"
        >
          <div className={styles.pickerHeader}>
            <span>SELECT A PRODUCT</span>
            <span>08 EXAMPLES</span>
          </div>
          <div className={styles.productGrid}>
            {products.map((product) => {
              const isSelected = product.slug === selectedProduct.slug;

              return (
                <button
                  className={`${styles.productOption} ${isSelected ? styles.selected : ""}`}
                  type="button"
                  key={product.slug}
                  aria-pressed={isSelected}
                  onClick={() => selectProduct(product.slug)}
                >
                  <span className={styles.optionMeta}>
                    <span>{product.number}</span>
                    <span>{product.category}</span>
                  </span>
                  <strong>{product.name}</strong>
                  <span className={styles.optionVendor}>{product.vendor}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <p className={styles.availabilityNote}>
        Example models are for the portfolio preview. Confirm current products,
        configurations, and availability with the Tech Pacific team.
      </p>
    </section>
  );
}
