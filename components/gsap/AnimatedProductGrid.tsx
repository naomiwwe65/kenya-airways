"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  children: React.ReactNode;
  className?: string;
};

export function AnimatedProductGrid({ children, className }: Props) {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const cards = Array.from(grid.children) as HTMLElement[];

    // 1. Pre-hide immediately so there's no flash of visible content
    gsap.set(cards, { opacity: 0, y: 50, scale: 0.97 });

    // 2. Animate in when grid enters viewport
    const tween = gsap.to(cards, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.65,
      stagger: 0.1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: grid,
        start: "top 82%",
        once: true,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      gsap.set(cards, { clearProps: "opacity,y,scale,transform" });
    };
  }, []);

  return (
    <div ref={gridRef} className={className ?? "product-grid"}>
      {children}
    </div>
  );
}
