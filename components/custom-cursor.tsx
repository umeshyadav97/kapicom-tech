"use client";

import { useEffect, useRef } from "react";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const outlineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const position = { x: mouse.x, y: mouse.y };
    let frameId = 0;
    let running = false;

    const handleMouseMove = (event: MouseEvent) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouse.x - 6}px, ${mouse.y - 6}px, 0)`;
      }
    };

    const animate = () => {
      position.x += (mouse.x - position.x) * 0.1;
      position.y += (mouse.y - position.y) * 0.1;
      if (outlineRef.current) {
        outlineRef.current.style.transform = `translate3d(${position.x - 20}px, ${position.y - 20}px, 0)`;
      }
      frameId = window.requestAnimationFrame(animate);
    };

    const start = () => {
      if (running) return;
      running = true;
      window.addEventListener("mousemove", handleMouseMove);
      frameId = window.requestAnimationFrame(animate);
    };

    const stop = () => {
      if (!running) return;
      running = false;
      window.removeEventListener("mousemove", handleMouseMove);
      window.cancelAnimationFrame(frameId);
    };

    const updateMotion = (event: MediaQueryListEvent) => {
      if (event.matches) stop();
      else start();
    };

    motionPreference.addEventListener("change", updateMotion);
    if (!motionPreference.matches) start();

    return () => {
      motionPreference.removeEventListener("change", updateMotion);
      stop();
    };
  }, []);

  return (
    <>
      <div ref={outlineRef} className="custom-cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="custom-cursor-dot" aria-hidden="true" />
    </>
  );
}
