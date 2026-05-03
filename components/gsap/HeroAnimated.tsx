"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useCallback } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SLIDES = [
  {
    eye: "Edition 02 · Fragrance",
    caption: "Maison Francis Kurkdjian · Baccarat Rouge 540",
    img: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=1600&auto=format&fit=crop",
  },
  {
    eye: "Edition 02 · Technology",
    caption: "Sony WH-1000XM5 · silence, redesigned",
    img: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=1600&auto=format&fit=crop",
  },
  {
    eye: "Edition 02 · Technology",
    caption: "iPhone 15 Pro Max · titanium duty-free",
    img: "https://images.unsplash.com/photo-1696446702094-ff7af00f1aa3?w=1600&auto=format&fit=crop",
  },
];

const INTERVAL = 5000;

export function HeroAnimated() {
  const sectionRef = useRef<HTMLElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [progress, setProgress] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Entrance animation — runs once on mount
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.5 });

      tl.from(".hero-stamp", { opacity: 0, x: -20, duration: 0.6, ease: "power2.out" })
        .from(".hero-eyebrow", { opacity: 0, y: 12, duration: 0.55, ease: "power2.out" }, "-=0.25")
        .from(".hero-h1-line", {
          opacity: 0,
          y: 40,
          stagger: 0.12,
          duration: 0.75,
          ease: "power3.out",
        }, "-=0.25")
        .from(".hero-lead", { opacity: 0, y: 16, duration: 0.6, ease: "power2.out" }, "-=0.3")
        .from(".hero-btn", {
          opacity: 0,
          y: 14,
          stagger: 0.1,
          duration: 0.5,
          ease: "power2.out",
        }, "-=0.3")
        .from(".hero-stat", {
          opacity: 0,
          y: 16,
          stagger: 0.1,
          duration: 0.45,
          ease: "power2.out",
        }, "-=0.25")
        .from(rightRef.current, {
          opacity: 0,
          x: 50,
          duration: 1,
          ease: "power3.out",
        }, "<-0.5");

      // Subtle parallax on scroll
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 1.2,
        onUpdate: (self) => {
          if (rightRef.current) {
            gsap.set(rightRef.current, { y: self.progress * 60 });
          }
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const startProgress = useCallback(() => {
    setProgress(0);
    let tick = 0;
    if (progressRef.current) clearInterval(progressRef.current);
    progressRef.current = setInterval(() => {
      tick += 50;
      setProgress(Math.min((tick / INTERVAL) * 100, 100));
    }, 50);
  }, []);

  // Slide auto-advance
  useEffect(() => {
    startProgress();
    intervalRef.current = setInterval(() => {
      setCurrent((c) => (c + 1) % SLIDES.length);
      startProgress();
    }, INTERVAL);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (progressRef.current) clearInterval(progressRef.current);
    };
  }, [startProgress]);

  // Cross-fade slides with GSAP
  useEffect(() => {
    const allSlides = document.querySelectorAll<HTMLElement>(".hero-slide");
    allSlides.forEach((el, i) => {
      if (i === current) {
        gsap.to(el, { opacity: 1, scale: 1, duration: 0.8, ease: "power2.inOut", zIndex: 2 });
        const img = el.querySelector("img");
        if (img) gsap.fromTo(img, { scale: 1.08 }, { scale: 1, duration: 5.5, ease: "power1.out" });
        const caption = el.querySelector(".hero-caption");
        if (caption) {
          gsap.from(caption, { opacity: 0, y: 12, duration: 0.6, delay: 0.3, ease: "power2.out" });
        }
      } else {
        gsap.to(el, { opacity: 0, scale: 1, duration: 0.6, ease: "power2.in", zIndex: 1 });
      }
    });
  }, [current]);

  const goTo = (i: number) => {
    setCurrent(i);
    startProgress();
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setCurrent((c) => (c + 1) % SLIDES.length);
      startProgress();
    }, INTERVAL);
  };

  return (
    <section ref={sectionRef} className="hero" style={{ padding: 0 }}>
      {/* ── Left ── */}
      <div className="hero-left">
        <div className="kq-brand-stamp hero-stamp">
          <img src="/assets/kq-logo.png" alt="Kenya Airways" />
          <span>Duty-Free</span>
        </div>

        <span className="eyebrow hero-eyebrow">
          A duty-free flight, on board &amp; on ground
        </span>

        <h1>
          <span className="hero-h1-line hero-h1-block">
            The journey, <em>refined</em>.
          </span>
          <br />
          <span className="hero-h1-line hero-h1-block">Tax-free, always.</span>
        </h1>

        <p className="lead hero-lead">
          Pre-order designer fragrance and the season&apos;s most-wanted
          electronics at duty-free prices. Collect on board your Kenya Airways
          flight, or at our JKIA pickup desk on arrival.
        </p>

        <div className="actions">
          <Link href="/perfumes" className="btn btn-red hero-btn magnetic-btn">
            Shop perfumes
          </Link>
          <Link href="/electronics" className="btn btn-outline hero-btn magnetic-btn">
            Shop electronics
          </Link>
        </div>

        <div className="stats">
          <div className="stat hero-stat">
            <div className="num">0%</div>
            <div className="lbl">VAT &amp; duty</div>
          </div>
          <div className="stat hero-stat">
            <div className="num">48 hrs</div>
            <div className="lbl">Pre-order window</div>
          </div>
          <div className="stat hero-stat">
            <div className="num">JKIA</div>
            <div className="lbl">Airside pickup</div>
          </div>
        </div>
      </div>

      {/* ── Right / Slider ── */}
      <div ref={rightRef} className="hero-right">
        <div className="hero-slider">
          {SLIDES.map((slide, i) => (
            <div
              key={slide.caption}
              className="hero-slide"
              style={{ opacity: i === 0 ? 1 : 0, zIndex: i === 0 ? 2 : 1 }}
            >
              <img src={slide.img} alt="" />
              <div className="hero-caption">
                <span className="eyebrow">{slide.eye}</span>
                <h3>{slide.caption}</h3>
              </div>
            </div>
          ))}
        </div>

        {/* Dots + progress */}
        <div className="hero-dots">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              className={`hero-dot ${i === current ? "active" : ""}`}
              onClick={() => goTo(i)}
              aria-label={`Slide ${i + 1}`}
            >
              {i === current && (
                <span
                  className="hero-dot-progress"
                  style={{ width: `${progress}%` }}
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
