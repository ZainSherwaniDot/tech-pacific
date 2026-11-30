
"use client";

import React from "react";
import styles from "./Hero.module.css";

const vendors = [
  "NVIDIA",
  "Dell",
  "Lenovo",
  "xFusion",
  "Huawei",
  "H3C",
  "Supermicro",
  "NetApp",
];

const products = [
  { name: "NVIDIA", description: "GPU & AI compute" },
  { name: "Dell", description: "Servers & infrastructure" },
  { name: "Lenovo", description: "Servers & storage" },
  { name: "xFusion", description: "Servers & data center" },
  { name: "Huawei", description: "Networking & storage" },
  { name: "H3C", description: "SKU H3C-S6850 · Switching" },
];

export default function Hero() {
  return (
    <header className={styles.hero} id="top">
      <nav className={styles.nav} aria-label="Main">
        <a
          className={styles.brand}
          href="#top"
          aria-label="Tech Pacific Distribution FZCO home"
        >
          <svg
            viewBox="-3151.6342 1320.2865 132.29164 132.29167"
            aria-hidden="true"
          >
            <path
              fill="#22d3ee"
              d="m -3117.1751,1419.2563 v 15.564 h 23.7056 v -15.564 z"
            />
            <path
              fill="#fff"
              d="m -3135.8514,1339.1031 v 22.1718 h 18.6763 v 40.0828 9.3384 0.094 h 23.7056 v -0.094 -9.3379 h 27.2365 c 17.1836,-0.012 31.1077,-13.9438 31.1077,-31.1273 0,-17.1836 -13.9241,-31.1171 -31.1077,-31.1278 z m 42.3819,22.1718 h 30.0297 c 3.885,0.031 7.0212,4.0313 7.0212,8.956 0,4.9246 -3.1362,8.9251 -7.0212,8.9561 h -30.0297 z"
            />
          </svg>

          <span>
            <b>Tech Pacific</b>
            <small>Distribution FZCO</small>
          </span>
        </a>

        <div className={styles.links}>
          <a href="#vendors">Vendors</a>
          <a href="#solutions">Solutions</a>
          <a href="#services">Services</a>
          <a href="#resellers">For resellers</a>
          <a href="#about">About</a>
        </div>

        <div className={styles.navCta}>
          <a className={`${styles.btn} ${styles.ghost} ${styles.sm}`} href="#login">
            Partner login
          </a>

          <a className={`${styles.btn} ${styles.primary} ${styles.sm}`} href="#contact">
            Become a partner
          </a>
        </div>
      </nav>

      <div className={styles.main}>
        <div>
          <h1 className={styles.heading}>
            <span>Datacenter.</span>
            <span>Storage.</span>
            <span>
              Networking<i className={styles.led} />
            </span>
          </h1>

          <p className={styles.sub}>
            <strong>
              Stock, credit and technical depth behind every shipment.
            </strong>{" "}
            Tech Pacific supplies resellers and integrators across the GCC and
            MEA with infrastructure from the world&apos;s leading vendors.
          </p>

          <div className={styles.actions}>
            <a
              className={`${styles.btn} ${styles.primary}`}
              href="#resellers"
            >
              Become a reseller
            </a>

            <a className={`${styles.btn} ${styles.ghost}`} href="#vendors">
              Partner as a vendor
            </a>
          </div>

          <p className={styles.meta}>
            <i />
            Two-tier distribution · Dubai hub · GCC &amp; MEA coverage
          </p>
        </div>

        <aside
          className={styles.rack}
          aria-label="Product categories in stock"
        >
          <div className={styles.rackHead}>
            <span>RACK 01 · DUBAI HUB</span>
            <span>IN STOCK</span>
          </div>

          {products.map((product, index) => (
            <a
              className={styles.unit}
              href="#vendors"
              key={product.name}
              style={{ "--i": index } as React.CSSProperties}
            >
              <div>
                <b>{product.name}</b>
                <small>{product.description}</small>
              </div>

              <div
                className={styles.leds}
                style={{ "--i": index } as React.CSSProperties}
              >
                {[1, 2, 3, 4].map((led) => (
                  <s
                    key={led}
                    style={{ "--k": led } as React.CSSProperties}
                  />
                ))}
              </div>
            </a>
          ))}

          <div className={styles.vent} aria-hidden="true">
            <u />
            <u />
            <u />
          </div>
        </aside>
      </div>

      <div className={styles.vendors} id="vendors">
        <p>Authorized vendor portfolio</p>

        <ul>
          {vendors.map((vendor) => (
            <li key={vendor}>{vendor}</li>
          ))}
        </ul>
      </div>
    </header>
  );
}
