"use client";

import { useEffect, useRef } from "react";
import styles from "./SiteBackground.module.css";

type Ripple = {
  x: number;
  y: number;
  startedAt: number;
  strength: number;
};

export default function SiteBackground() {
  const backgroundRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const interactionRef = useRef({
    pointer: null as { x: number; y: number } | null,
    lastPointer: null as { x: number; y: number } | null,
    lastRippleAt: 0,
    ripples: [] as Ripple[],
  });

  useEffect(() => {
    const background = backgroundRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!background || !canvas || !context) return;

    const interaction = interactionRef.current;
    const canAnimate =
      !window.matchMedia("(hover: none)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const gridColor = getComputedStyle(background).getPropertyValue("--line").trim();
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

    const resize = () => {
      const bounds = background.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      width = bounds.width;
      height = bounds.height;
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      draw(performance.now());
    };

    const leaveViewport = () => {
      background.style.setProperty("--spotlight-opacity", "0");
      interaction.pointer = null;
      interaction.lastPointer = null;
      scheduleFrame();
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!canAnimate || event.pointerType === "touch") return;

      const x = event.clientX;
      const y = event.clientY;
      const now = performance.now();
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

      background.style.setProperty("--pointer-x", `${x}px`);
      background.style.setProperty("--pointer-y", `${y}px`);
      background.style.setProperty("--spotlight-opacity", "1");
      scheduleFrame();
    };

    const handlePointerOut = (event: PointerEvent) => {
      if (event.relatedTarget === null) leaveViewport();
    };

    const observer = new ResizeObserver(resize);
    observer.observe(background);
    resize();

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerout", handlePointerOut);
    window.addEventListener("blur", leaveViewport);

    return () => {
      observer.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerout", handlePointerOut);
      window.removeEventListener("blur", leaveViewport);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={backgroundRef} className={styles.background} aria-hidden="true">
      <canvas ref={canvasRef} className={styles.grid} />
      <div className={styles.spotlight} />
    </div>
  );
}
