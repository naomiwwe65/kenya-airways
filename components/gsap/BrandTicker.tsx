"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const BRANDS = [
  "Dior", "Chanel", "Tom Ford", "Creed", "Apple",
  "Sony", "Byredo", "Samsung", "Canon", "Bose",
  "Jo Malone", "Maison Kurkdjian", "YSL", "Hermès",
];

export function BrandTicker() {
  const trackRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    // Duplicate items for seamless loop
    const items = Array.from(track.children) as HTMLElement[];
    const totalWidth = items.reduce((acc, el) => acc + el.offsetWidth, 0);

    tweenRef.current = gsap.to(track, {
      x: `-${totalWidth / 2}px`,
      duration: 28,
      ease: "none",
      repeat: -1,
    });

    // Pause on hover for accessibility
    const container = track.parentElement;
    const pause = () => tweenRef.current?.pause();
    const resume = () => tweenRef.current?.play();
    container?.addEventListener("mouseenter", pause);
    container?.addEventListener("mouseleave", resume);

    return () => {
      tweenRef.current?.kill();
      container?.removeEventListener("mouseenter", pause);
      container?.removeEventListener("mouseleave", resume);
    };
  }, []);

  const allBrands = [...BRANDS, ...BRANDS];

  return (
    <div className="brand-ticker" aria-hidden="true">
      <div ref={trackRef} className="brand-track-gsap">
        {allBrands.map((brand, i) => (
          <span key={`${brand}-${i}`}>
            {brand}
            {i < allBrands.length - 1 && <span className="dot"> · </span>}
          </span>
        ))}
      </div>
    </div>
  );
}
