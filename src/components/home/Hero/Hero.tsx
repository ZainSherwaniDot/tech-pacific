
"use client";

import React from "react";
import Link from "next/link";
import styles from "./Hero.module.css";
import Vendors from "@/components/home/Vendors/Vendors";

const products = [
  { name: "Product#1", description: "TP-GCC-001" },
  { name: "Product#2", description: "TP-GCC-002" },
  { name: "Product#3", description: "TP-GCC-003" },
  { name: "Product#4", description: "TP-GCC-004" },
  { name: "Product#5", description: "TP-GCC-005" },
  { name: "Product#6", description: "TP-GCC-006" },
  { name: "Product#7", description: "TP-GCC-007" },
  { name: "Product#8", description: "TP-GCC-008" },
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
            <Link className="custom-btn custom-btn-primary" href="#resellers"> Become a reseller </Link>
            <Link className="custom-btn custom-btn-ghost" href="#vendors"> Partner as a vendor </Link>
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
            <Link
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
            </Link>
          ))}

          <div className={styles.vent} aria-hidden="true">
            <u />
            <u />
            <u />
          </div>
        </aside>
      </div>
      <Vendors />
    </div>
  );
}
