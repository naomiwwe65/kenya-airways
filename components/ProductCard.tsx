"use client";

import Link from "next/link";
import { useRef, useState, useEffect } from "react";
import { gsap } from "gsap";
import type { Product } from "@/lib/products";
import { fmtMoney } from "@/lib/products";
import { useCurrency } from "@/lib/currency";

export function ProductCard({ product }: { product: Product }) {
  const [saved, setSaved] = useState(false);
  const { currency } = useCurrency();
  const cardRef = useRef<HTMLAnchorElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const quickRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    const img = imgRef.current;
    const quick = quickRef.current;
    if (!card || !img || !quick) return;

    const enter = () => {
      gsap.to(img, { scale: 1.06, duration: 0.55, ease: "power2.out" });
      gsap.to(quick, { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" });
      gsap.to(card, { y: -3, duration: 0.3, ease: "power2.out" });
    };

    const leave = () => {
      gsap.to(img, { scale: 1, duration: 0.5, ease: "power2.out" });
      gsap.to(quick, { opacity: 0, y: 8, duration: 0.25, ease: "power2.in" });
      gsap.to(card, { y: 0, duration: 0.35, ease: "power2.out" });
    };

    card.addEventListener("mouseenter", enter);
    card.addEventListener("mouseleave", leave);
    return () => {
      card.removeEventListener("mouseenter", enter);
      card.removeEventListener("mouseleave", leave);
    };
  }, []);

  return (
    <Link ref={cardRef} className="product-card" href={`/product?id=${product.id}`}>
      <div className="imgwrap">
        <img
          ref={imgRef}
          src={product.img}
          alt={`${product.brand} ${product.name}`}
          loading="lazy"
        />
        {product.tag && (
          <span className={`badge ${product.tag === "New" || product.tag === "Limited" ? "red" : ""}`}>
            {product.tag}
          </span>
        )}
        {product.was && (
          <span
            className="badge red"
            style={{ top: product.tag ? 38 : undefined }}
          >
            −{Math.round((1 - product.price / product.was) * 100)}%
          </span>
        )}
        <button
          className={`fav ${saved ? "active" : ""}`}
          aria-label="Save"
          onClick={(e) => {
            e.preventDefault();
            setSaved((v) => !v);
            gsap.fromTo(
              e.currentTarget,
              { scale: 1.4 },
              { scale: 1, duration: 0.4, ease: "elastic.out(1, 0.4)" }
            );
          }}
        >
          {saved ? "♥" : "♡"}
        </button>
        <div ref={quickRef} className="quick" style={{ opacity: 0, transform: "translateY(8px)" }} suppressHydrationWarning>
          + Add to bag
        </div>
      </div>
      <div className="meta">
        <span className="brand">{product.brand}</span>
        <span className="name">{product.name}</span>
        <span className="text-faint" style={{ fontSize: "var(--fs-xs)" }}>
          {product.size}
        </span>
        <div className="price-row">
          <span className="price">{fmtMoney(product.price, currency)}</span>
          {product.was && <span className="price-was">{fmtMoney(product.was, currency)}</span>}
        </div>
        <span className="tax-line">tax-free for travelers</span>
      </div>
    </Link>
  );
}
