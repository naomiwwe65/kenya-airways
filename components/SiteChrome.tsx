"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cartCount } from "@/lib/cart";
import { useCurrency } from "@/lib/currency";

gsap.registerPlugin(ScrollTrigger);

type Props = { active?: string; children: React.ReactNode };

export function SiteChrome({ active, children }: Props) {
  const [count, setCount] = useState(0);
  const [dark, setDark]   = useState(false);
  const headerRef         = useRef<HTMLElement>(null);
  const { currency, setCurrency } = useCurrency();

  useEffect(() => {
    const update = () => setCount(cartCount());
    update();
    window.addEventListener("kq-cart", update);
    return () => window.removeEventListener("kq-cart", update);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    let lastY = 0;
    const onScroll = () => {
      const y = window.scrollY;
      const down = y > lastY && y > 80;
      gsap.to(header, { y: down ? -80 : 0, duration: 0.35, ease: "power2.inOut", overwrite: "auto" });
      header.classList.toggle("kq-header--scrolled", y > 20);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="kq-topbar">
        <div className="container">
          <div style={{ display: "flex", gap: "var(--s-3)", alignItems: "center" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M21 16v-2l-8-5V3.5A1.5 1.5 0 0 0 11.5 2 1.5 1.5 0 0 0 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"/>
            </svg>
            <span style={{ textTransform: "uppercase", letterSpacing: "0.18em" }}>Kenya Airways · Duty-Free</span>
          </div>
          <div className="marquee">Shop in-flight or pre-order for airport pickup · <b>0% VAT, 0% duty</b> on all orders</div>
          <div className="ctrls">
            {(["USD", "KES"] as const).map((cur) => (
              <button key={cur} className={`pill ${currency === cur ? "active" : ""}`} onClick={() => setCurrency(cur)}>{cur}</button>
            ))}
          </div>
        </div>
      </div>

      <header ref={headerRef} className="kq-header">
        <div className="kq-header-inner">
          <Link href="/" className="kq-logo" aria-label="Kenya Airways Duty-Free home">
            <Image src="/assets/kq-logo.png" alt="Kenya Airways" width={160} height={52} className="kq-logo-img" />
            <span className="lock kq-logo-sub"><span className="b">Duty-Free Store</span></span>
          </Link>
          <nav className="kq-nav" aria-label="Primary">
            <Link href="/" className={active === "home" ? "active" : ""}>Home</Link>
            <Link href="/perfumes" className={active === "perfumes" ? "active" : ""}>Perfumes</Link>
            <Link href="/electronics" className={active === "electronics" ? "active" : ""}>Electronics</Link>
            <Link href="/about" className={active === "about" ? "active" : ""}>Duty-Free</Link>
          </nav>
          <div className="kq-actions">
            <Link href="/search" className="kq-icon-btn" aria-label="Search">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="7"/><line x1="16.5" y1="16.5" x2="22" y2="22"/>
              </svg>
            </Link>
            <Link href="/account" className="kq-icon-btn" aria-label="Wishlist">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
            </Link>
            <Link href="/cart" className="kq-icon-btn" aria-label="Bag" style={{ position: "relative" }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
              {count ? <span className="count">{count}</span> : null}
            </Link>
          </div>
        </div>
      </header>

      <main>{children}</main>

      <footer className="kq-footer">
        <div className="container">
          <div className="kq-footer-grid">
            <div className="brandcol">
              <Image src="/assets/kq-logo.png" alt="Kenya Airways" width={150} height={48} style={{ height: 48, width: "auto" }} />
              <div style={{ fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", color: "#8a8784", marginTop: 8 }}>Duty-Free Store</div>
              <p className="mt-4">The official duty-free shop of Kenya Airways. Pre-order online, collect on board or at JKIA.</p>
            </div>
            <FooterCol title="Shop" links={[["Perfumes", "/perfumes"], ["Electronics", "/electronics"], ["New arrivals", "/perfumes?filter=new"], ["On sale", "/perfumes?filter=sale"], ["Search catalogue", "/search"]]} />
            <FooterCol title="Service" links={[["About duty-free", "/about"], ["Travel allowances", "/about#allowances"], ["Airport pickup", "/about#pickup"], ["Returns", "/about#returns"]]} />
            <FooterCol title="Account" links={[["Sign in", "/login"], ["Create account", "/login#signup"], ["Order history", "/account"], ["Wishlist", "/account#wishlist"]]} />
          </div>
          <div className="kq-footer-bottom">
            <span>© 2026 Kenya Airways PLC · The Pride of Africa</span>
            <button className="linklike" onClick={() => setDark((v) => !v)}>Display preferences</button>
          </div>
        </div>
      </footer>
    </>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <h4>{title}</h4>
      <ul>{links.map(([label, href]) => <li key={label}><Link href={href}>{label}</Link></li>)}</ul>
    </div>
  );
}
