"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import Image from "next/image";

export function PageLoader() {
  const loaderRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  // Only render on the client to avoid SSR/client mismatch
  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!mounted) return;
    const loader = loaderRef.current;
    if (!loader) return;

    if (sessionStorage.getItem("kq-loaded")) {
      loader.style.display = "none";
      return;
    }

    loader.style.display = "flex";

    const tl = gsap.timeline({
      onComplete: () => {
        sessionStorage.setItem("kq-loaded", "1");
        loader.style.display = "none";
      },
    });

    tl.from(".kq-loader-logo", {
      opacity: 0,
      y: 24,
      duration: 0.7,
      ease: "power3.out",
    })
      .from(
        ".kq-loader-tag",
        { opacity: 0, y: 10, duration: 0.5, ease: "power2.out" },
        "-=0.3"
      )
      .from(
        ".kq-loader-bar-fill",
        { scaleX: 0, duration: 1, ease: "power2.inOut", transformOrigin: "left" },
        "-=0.2"
      )
      .to(loader, {
        yPercent: -100,
        duration: 0.9,
        delay: 0.1,
        ease: "power4.inOut",
      });
  }, []);

  if (!mounted) return null;

  return (
    <div ref={loaderRef} className="kq-page-loader" style={{ display: "none" }}>
      <div className="kq-loader-inner">
        <Image
          className="kq-loader-logo"
          src="/assets/kq-logo.png"
          alt="Kenya Airways"
          width={180}
          height={60}
          priority
        />
        <span className="kq-loader-tag eyebrow">The Pride of Africa · Duty-Free</span>
        <div className="kq-loader-bar">
          <div className="kq-loader-bar-fill" />
        </div>
      </div>
    </div>
  );
}
