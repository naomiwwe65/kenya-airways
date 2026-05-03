"use client";

import { useState } from "react";
import Link from "next/link";
import { SiteChrome } from "@/components/SiteChrome";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/products";
import { fmtMoney } from "@/lib/products";
import { useCurrency } from "@/lib/currency";

/* ── Demo data ─────────────────────────────────── */
const USER = { name: "Wanjiku Mwangi", email: "wanjiku.m@example.com" };

const ORDERS = [
  {
    id: "KQ-DF-4821", date: "28 Apr 2026", flight: "KQ102 · 02 May 2026",
    status: "Confirmed", total: 604,
    items: [
      { id: "p-creed-aventus", qty: 1 },
      { id: "e-airpods-pro",   qty: 1 },
    ],
  },
  {
    id: "KQ-DF-3107", date: "14 Mar 2026", flight: "KQ100 · 18 Mar 2026",
    status: "Delivered", total: 1099,
    items: [
      { id: "e-iphone15pro", qty: 1 },
    ],
  },
  {
    id: "KQ-DF-2294", date: "05 Jan 2026", flight: "KQ204 · 09 Jan 2026",
    status: "Delivered", total: 313,
    items: [
      { id: "p-dior-sauvage",   qty: 1 },
      { id: "p-tomford-noir",   qty: 1 },
    ],
  },
];

const WISHLIST_IDS = ["p-maisonmf-baccarat", "e-mbp-14", "e-sony-1000xm5", "p-byredo-gypsy"];

type Pane = "orders" | "wishlist" | "flying-blue" | "details" | "addresses";

/* ── Order card ─────────────────────────────────── */
function OrderCard({ order }: { order: typeof ORDERS[0] }) {
  const { currency } = useCurrency();
  const items = order.items
    .map(i => ({ ...i, product: products.find(p => p.id === i.id) }))
    .filter(i => i.product);
  const isDelivered = order.status === "Delivered";

  return (
    <div className="order-card">
      <div className="order-card-head">
        <div>
          <div className="order-card-id">{order.id}</div>
          <div className="order-card-meta">{order.date} · {order.flight}</div>
        </div>
        <span className={`order-status ${isDelivered ? "delivered" : "confirmed"}`}>
          {order.status}
        </span>
      </div>

      <div className="order-card-body">
        <div className="order-card-imgs">
          {items.map(i => i.product && (
            <img key={i.id} src={i.product.img} alt={i.product.name} title={`${i.product.brand} ${i.product.name}`} />
          ))}
        </div>
        <div className="order-card-info">
          <div className="order-card-names">
            {items.map(i => i.product?.name).join(" · ")}
          </div>
          <div className="order-card-pieces">
            {order.items.reduce((s, i) => s + i.qty, 0)} {order.items.reduce((s,i)=>s+i.qty,0)===1?"piece":"pieces"} · tax-free
          </div>
        </div>
      </div>

      <div className="order-card-foot">
        <div className="order-card-total">{fmtMoney(order.total, currency)}</div>
        <div className="order-card-actions">
          <Link href="/confirmation" className="btn btn-sm btn-ghost">View receipt</Link>
          <button className="btn btn-sm btn-outline">Reorder</button>
        </div>
      </div>
    </div>
  );
}

/* ── Main page ─────────────────────────────────── */
export default function Page() {
  const [pane, setPane] = useState<Pane>("orders");

  const wishlistProducts = WISHLIST_IDS
    .map(id => products.find(p => p.id === id))
    .filter(Boolean);

  const NAV: { key: Pane; label: string }[] = [
    { key: "orders",      label: "Orders" },
    { key: "wishlist",    label: "Wishlist" },
    { key: "flying-blue", label: "Flying Blue" },
    { key: "details",     label: "Personal details" },
    { key: "addresses",   label: "Addresses" },
  ];

  return (
    <SiteChrome active="account">
      <section className="acc">
        <div className="container">
          <div className="acc-grid">

            {/* ── Sidebar ── */}
            <aside className="acc-side">
              <div className="acc-who">
                <span className="eyebrow">Welcome back</span>
                <div className="acc-name">{USER.name}</div>
                <div className="acc-email">{USER.email}</div>
              </div>

              <nav className="acc-nav">
                {NAV.map(({ key, label }) => (
                  <button
                    key={key}
                    className={`acc-nav-link ${pane === key ? "active" : ""}`}
                    onClick={() => setPane(key)}
                  >
                    {label}
                  </button>
                ))}
                <button className="acc-nav-link acc-signout">Sign out</button>
              </nav>

              <div className="acc-miles">
                <div className="acc-miles-lbl">Flying Blue balance</div>
                <div className="acc-miles-val">184,200</div>
                <button className="acc-miles-link" onClick={() => setPane("flying-blue")}>
                  Redeem miles →
                </button>
              </div>
            </aside>

            {/* ── Main panes ── */}
            <div className="acc-main">

              {/* ORDERS */}
              {pane === "orders" && (
                <div>
                  <span className="eyebrow">Account</span>
                  <h2 className="acc-pane-title mt-4">Your <em>orders</em></h2>
                  <p className="acc-pane-lead">Tax-free purchases collected in-flight or at JKIA. All orders include your duty-free certificate of authenticity.</p>
                  <div className="orders-list">
                    {ORDERS.map(o => <OrderCard key={o.id} order={o} />)}
                  </div>
                </div>
              )}

              {/* WISHLIST */}
              {pane === "wishlist" && (
                <div>
                  <span className="eyebrow">Account</span>
                  <h2 className="acc-pane-title mt-4">Your <em>wishlist</em></h2>
                  <p className="acc-pane-lead">Saved for your next journey.</p>
                  {wishlistProducts.length > 0 ? (
                    <div className="product-grid">
                      {wishlistProducts.map(p => p && <ProductCard key={p.id} product={p} />)}
                    </div>
                  ) : (
                    <div className="acc-empty">
                      <p>You haven&apos;t saved anything yet.</p>
                      <Link href="/perfumes" className="btn btn-outline" style={{ marginTop: "var(--s-4)", display:"inline-flex" }}>Browse perfumes</Link>
                    </div>
                  )}
                </div>
              )}

              {/* FLYING BLUE */}
              {pane === "flying-blue" && (
                <div>
                  <span className="eyebrow">Loyalty</span>
                  <h2 className="acc-pane-title mt-4">Flying <em>Blue</em></h2>
                  <p className="acc-pane-lead">Earn 5 miles per dollar spent at the duty-free counter. Redeem at any time against your tax-free order.</p>
                  <div className="acc-stats-grid">
                    <div className="acc-stat-card">
                      <div className="eyebrow">Tier</div>
                      <div className="acc-stat-val">Silver</div>
                      <div className="acc-stat-sub">3,800 XP to Gold</div>
                    </div>
                    <div className="acc-stat-card">
                      <div className="eyebrow">Miles</div>
                      <div className="acc-stat-val" style={{ color: "var(--kq-red)" }}>184,200</div>
                      <div className="acc-stat-sub">Worth ~$1,842 in store</div>
                    </div>
                  </div>
                  <div className="acc-miles-history">
                    <h3 className="acc-section-label">Recent activity</h3>
                    {[
                      { label: "KQ102 · Duty-free purchase", date: "02 May 2026", miles: "+5,500" },
                      { label: "KQ100 · Duty-free purchase", date: "18 Mar 2026", miles: "+10,990" },
                      { label: "KQ204 · Duty-free purchase", date: "09 Jan 2026", miles: "+3,130" },
                      { label: "Tier bonus — Silver status", date: "01 Jan 2026", miles: "+5,000" },
                    ].map((r, i) => (
                      <div key={i} className="miles-row">
                        <div>
                          <div className="miles-row-label">{r.label}</div>
                          <div className="miles-row-date">{r.date}</div>
                        </div>
                        <span className="miles-row-miles">{r.miles}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* DETAILS */}
              {pane === "details" && (
                <div>
                  <span className="eyebrow">Account</span>
                  <h2 className="acc-pane-title mt-4">Personal <em>details</em></h2>
                  <p className="acc-pane-lead">For your boarding-pass verification at collection.</p>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">First name</label>
                      <input className="form-input" defaultValue="Wanjiku" />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Last name</label>
                      <input className="form-input" defaultValue="Mwangi" />
                    </div>
                  </div>
                  <div className="form-group" style={{ marginTop: "var(--s-4)" }}>
                    <label className="form-label">Email</label>
                    <input className="form-input" type="email" defaultValue={USER.email} />
                  </div>
                  <div className="form-group" style={{ marginTop: "var(--s-4)" }}>
                    <label className="form-label">Mobile</label>
                    <input className="form-input" defaultValue="+254 712 345 678" />
                  </div>
                  <button className="btn btn-red" style={{ marginTop: "var(--s-6)" }}>Save changes</button>
                </div>
              )}

              {/* ADDRESSES */}
              {pane === "addresses" && (
                <div>
                  <span className="eyebrow">Account</span>
                  <h2 className="acc-pane-title mt-4">Pickup &amp; <em>billing</em></h2>
                  <p className="acc-pane-lead">Default collection points. Most travelers pick in-flight delivery.</p>
                  <div className="acc-stats-grid">
                    <div className="acc-stat-card">
                      <div className="eyebrow">Default collection</div>
                      <h4 style={{ fontFamily: "var(--font-serif)", fontSize: "var(--fs-xl)", margin: "var(--s-2) 0" }}>In-flight delivery</h4>
                      <p style={{ color: "var(--text-mut)", fontSize: "var(--fs-sm)" }}>Delivered to your seat by Kenya Airways cabin crew after take-off.</p>
                      <button className="btn btn-sm btn-ghost" style={{ marginTop: "var(--s-4)" }}>Change</button>
                    </div>
                    <div className="acc-stat-card">
                      <div className="eyebrow">Billing address</div>
                      <h4 style={{ fontFamily: "var(--font-serif)", fontSize: "var(--fs-xl)", margin: "var(--s-2) 0" }}>Nairobi, KE</h4>
                      <p style={{ color: "var(--text-mut)", fontSize: "var(--fs-sm)" }}>
                        Riverside Drive, Westlands<br />Nairobi 00100, Kenya
                      </p>
                      <button className="btn btn-sm btn-ghost" style={{ marginTop: "var(--s-4)" }}>Edit</button>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      </section>
    </SiteChrome>
  );
}
