
"use client";

import React from "react";
import Link from "next/link";
import styles from "./Hero.module.css";
import Vendors from "@/components/home/Vendors/Vendors";
import { products } from "@/data/products";

export default function Hero() {
  const gridRef = React.useRef<HTMLCanvasElement>(null);
  const drawGridRef = React.useRef<(() => void) | null>(null);
  const interactionRef = React.useRef({
    pointer: null as { x: number; y: number } | null,
    lastPointer: null as { x: number; y: number } | null,
    lastRippleAt: 0,
    ripples: [] as { x: number; y: number; startedAt: number; strength: number }[],
  });

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;

    const bounds = event.currentTarget.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;

    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    const now = performance.now();
    const interaction = interactionRef.current;
    const lastPointer = interaction.lastPointer;
    const movement = lastPointer
      ? Math.hypot(x - lastPointer.x, y - lastPointer.y)
      : 0;

    interaction.pointer = { x, y };
    interaction.lastPointer = { x, y };

    if (movement > 20 && now - interaction.lastRippleAt > 110) {
      interaction.ripples.push({
        x,
        y,
        startedAt: now,
        strength: Math.min(20, 12 + movement * 0.06),
      });
      interaction.ripples = interaction.ripples.slice(-4);
      interaction.lastRippleAt = now;
    }

    const hero = event.currentTarget;

    hero.style.setProperty("--pointer-x", `${(x / bounds.width) * 100}%`);
    hero.style.setProperty("--pointer-y", `${(y / bounds.height) * 100}%`);
    hero.style.setProperty("--spotlight-opacity", "1");
    drawGridRef.current?.();
  };

  const handlePointerLeave = (event: React.PointerEvent<HTMLDivElement>) => {
    const hero = event.currentTarget;
    hero.style.setProperty("--spotlight-opacity", "0");
    interactionRef.current.pointer = null;
    interactionRef.current.lastPointer = null;
    drawGridRef.current?.();
  };

  React.useEffect(() => {
    const canvas = gridRef.current;
    const hero = canvas?.parentElement;
    const context = canvas?.getContext("2d");
    if (!canvas || !hero || !context) return;

    const interaction = interactionRef.current;
    const canAnimate =
      !window.matchMedia("(hover: none)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const gridColor = getComputedStyle(hero).getPropertyValue("--line").trim();
    const spacing = 64;
    const segmentLength = 12;
    let width = 0;
    let height = 0;
    let frame: number | null = null;

    const displace = (x: number, y: number, now: number) => {
      const pointer = canAnimate ? interaction.pointer : null;
      let offsetX = 0;
      let offsetY = 0;

      if (pointer) {
        const dx = x - pointer.x;
        const dy = y - pointer.y;
        const distance = Math.hypot(dx, dy);
        if (distance > 0) {
          const localStrength = 15 * Math.exp(-distance / 118);
          offsetX += (dx / distance) * localStrength;
          offsetY += (dy / distance) * localStrength;
        }
      }

      if (canAnimate) {
        for (const ripple of interaction.ripples) {
          const dx = x - ripple.x;
          const dy = y - ripple.y;
          const distance = Math.hypot(dx, dy);
          const age = (now - ripple.startedAt) / 1000;
          const waveFront = age * 460;
          const normalizedWaveDistance = (distance - waveFront) / 48;
          const wave = Math.exp(-(normalizedWaveDistance ** 2));
          const strength = ripple.strength * wave * Math.exp(-age * 1.5);

          if (distance > 0) {
            offsetX += (dx / distance) * strength;
            offsetY += (dy / distance) * strength;
          }
        }
      }

      const magnitude = Math.hypot(offsetX, offsetY);
      if (magnitude > 26) {
        offsetX = (offsetX / magnitude) * 26;
        offsetY = (offsetY / magnitude) * 26;
      }

      const gridShiftX = pointer ? ((pointer.x / width) - 0.5) * 10 : 0;
      const gridShiftY = pointer ? ((pointer.y / height) - 0.5) * 10 : 0;
      return [x + gridShiftX + offsetX, y + gridShiftY + offsetY] as const;
    };

    const draw = (now: number) => {
      if (!width || !height) return;

      context.clearRect(0, 0, width, height);
      context.strokeStyle = gridColor || "rgba(232, 238, 255, 0.14)";
      context.lineWidth = 1;
      context.beginPath();

      for (let x = 0; x <= width; x += spacing) {
        let firstPoint = true;
        for (let y = 0; y <= height; y += segmentLength) {
          const point = displace(x, y, now);
          if (firstPoint) {
            context.moveTo(point[0], point[1]);
            firstPoint = false;
          } else {
            context.lineTo(point[0], point[1]);
          }
        }
      }

      for (let y = 0; y <= height; y += spacing) {
        let firstPoint = true;
        for (let x = 0; x <= width; x += segmentLength) {
          const point = displace(x, y, now);
          if (firstPoint) {
            context.moveTo(point[0], point[1]);
            firstPoint = false;
          } else {
            context.lineTo(point[0], point[1]);
          }
        }
      }

      context.stroke();
    };

    const renderFrame = (now: number) => {
      frame = null;
      interaction.ripples = interaction.ripples.filter(
        (ripple) => now - ripple.startedAt < 1500,
      );
      draw(now);

      if (interaction.ripples.length && canAnimate) scheduleFrame();
    };

    const scheduleFrame = () => {
      if (frame === null) frame = requestAnimationFrame(renderFrame);
    };

    drawGridRef.current = scheduleFrame;

    const resize = () => {
      const bounds = hero.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      width = bounds.width;
      height = bounds.height;
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      draw(performance.now());
    };

    const observer = new ResizeObserver(resize);
    observer.observe(hero);
    resize();

    return () => {
      observer.disconnect();
      if (frame !== null) cancelAnimationFrame(frame);
      drawGridRef.current = null;
    };
  }, []);

  return (
    <div
      className={styles.hero}
      id="top"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <canvas ref={gridRef} className={styles.grid} aria-hidden="true" />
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
          aria-label="Featured products"
        >
          <div className={styles.rackHead}>
            <span>RACK 01 · DUBAI HUB</span>
            <span>IN STOCK</span>
          </div>

          {products.map((product, index) => (
            <Link
              className={styles.unit}
              href={`/products/${product.slug}`}
              key={product.slug}
              style={{ "--i": index } as React.CSSProperties}
            >
              <div>
                <b>{product.name}</b>
                <small>{product.category}</small>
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
