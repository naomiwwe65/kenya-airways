"use client";

import Link from "next/link";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  href: string;
  num: string;
  title: string;
  label: string;
  img: string;
};

export function CategoryCardAnimated({ href, num, title, label, img }: Props) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    const image = imgRef.current;
    if (!card || !image) return;

    // 1. Pre-hide so there's no flash of visible→invisible→visible
    gsap.set(card, { opacity: 0, y: 40 });

    // 2. Animate in when card enters viewport
    const tween = gsap.to(card, {
      opacity: 1,
      y: 0,
      duration: 0.75,
      ease: "power3.out",
      scrollTrigger: {
        trigger: card,
        start: "top 84%",
        once: true,
      },
    });

    const handleEnter = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 14;
      gsap.to(image, { scale: 1.07, x: x * 0.4, y: y * 0.4, duration: 0.5, ease: "power2.out" });
      gsap.to(card, { y: -4, duration: 0.3, ease: "power2.out" });
    };

    const handleMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 14;
      gsap.to(image, { x: x * 0.4, y: y * 0.4, duration: 0.4, ease: "power2.out" });
    };

    const handleLeave = () => {
      gsap.to(image, { scale: 1, x: 0, y: 0, duration: 0.6, ease: "power2.out" });
      gsap.to(card, { y: 0, duration: 0.4, ease: "power2.out" });
    };

    card.addEventListener("mouseenter", handleEnter);
    card.addEventListener("mousemove", handleMove);
    card.addEventListener("mouseleave", handleLeave);

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      gsap.set(card, { clearProps: "opacity,y,transform" });
      card.removeEventListener("mouseenter", handleEnter);
      card.removeEventListener("mousemove", handleMove);
      card.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  return (
    <Link ref={cardRef} className="cat-card" href={href}>
      <img ref={imgRef} src={img} alt={title} />
      <div className="body">
        <span className="num">{num}</span>
        <span className="eyebrow">{label}</span>
        <h3>{title}</h3>
        <p>
          {title === "Fragrance"
            ? "Designer houses and niche perfumeries, duty-free."
            : "Smartphones, laptops, audio and cameras, duty-free."}
        </p>
        <span className="arrow">Enter the boutique →</span>
      </div>
    </Link>
  );
}
