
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
    <div className={styles.hero} id="top">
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
            <a className="custom-btn custom-btn-primary" href="#resellers">
              Become a reseller
            </a>

            <a className="custom-btn custom-btn-ghost" href="#vendors">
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
    </div>
  );
}
