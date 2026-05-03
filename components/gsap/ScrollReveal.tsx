"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  stagger?: number;
  y?: number;
  direction?: "up" | "left" | "right" | "none";
  as?: keyof React.JSX.IntrinsicElements;
};

export function ScrollReveal({
  children,
  className,
  delay = 0,
  stagger = 0,
  y = 40,
  direction = "up",
  as: Tag = "div",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const targets = stagger > 0 ? Array.from(el.children) : [el];

    const fromX = direction === "left" ? -y : direction === "right" ? y : 0;
    const fromY = direction === "up" ? y : 0;

    // 1. Immediately hide so there's no flash of visible→invisible→visible
    gsap.set(targets, { opacity: 0, y: fromY, x: fromX });

    // 2. Animate to visible when element enters viewport
    const tween = gsap.to(targets, {
      opacity: 1,
      y: 0,
      x: 0,
      duration: stagger > 0 ? 0.65 : 0.75,
      ease: "power3.out",
      delay,
      stagger: stagger > 0 ? stagger : undefined,
      scrollTrigger: {
        trigger: el,
        start: "top 88%",
        once: true,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      // Restore visibility on cleanup so switching routes doesn't leave ghosts
      gsap.set(targets, { clearProps: "opacity,x,y,transform" });
    };
  }, [delay, stagger, y, direction]);

  return (
    // @ts-expect-error dynamic tag
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
