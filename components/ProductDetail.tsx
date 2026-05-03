"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import { addToCart } from "@/lib/cart";
import { findProduct, fmtMoney, products } from "@/lib/products";

export function ProductDetail() {
  const params = useSearchParams();
  const product = findProduct(params.get("id"));
  const [image, setImage] = useState(product.img);
  const [qty, setQty] = useState(1);
  const isPerfume = product.category === "perfumes";
  const related = products.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 4);

  return (
    <>
      <div className="container">
        <div className="breadcrumb"><Link href="/">Home</Link> <span>/</span> <Link href={`/${product.category}`}>{isPerfume ? "Perfumes" : "Electronics"}</Link> <span>/</span> <span>{product.name}</span></div>
        <div className="pdp">
          <div className="gallery">
            <div className="gallery-thumbs">
              {[product.img, product.img2, product.img].map((src, index) => <button key={`${src}-${index}`} className={image === src ? "active" : ""} onClick={() => setImage(src)}><img src={src} alt="" /></button>)}
            </div>
            <div className="gallery-main">
              <img src={image} alt={`${product.brand} ${product.name}`} />
              {product.tag ? <span className="badge">{product.tag}</span> : null}
            </div>
          </div>
          <div className="pdp-info">
            <span className="brand">{product.brand}</span>
            <h1>{product.name}</h1>
            <span className="size">{product.size}</span>
            <div className="rating"><span className="stars">★★★★★</span><span style={{ color: "var(--text-mut)" }}>4.8 · 284 reviews</span></div>
            <div className="pdp-price-row">
              <span className="pdp-price">{fmtMoney(product.price)}</span>
              {product.was ? <span className="pdp-was">{fmtMoney(product.was)}</span> : null}
              {product.was ? <span className="pdp-saving">Save {Math.round((1 - product.price / product.was) * 100)}%</span> : null}
              <span style={{ flex: 1 }} />
              <span className="pdp-tax">tax-free</span>
            </div>
            <p className="pdp-desc">{product.desc}</p>
            <div className="variant-row">
              <span className="lbl">{isPerfume ? "Size" : "Configuration"}</span>
              <div className="variant-grid"><button className="active">{product.size}</button></div>
            </div>
            <div className="pdp-actions">
              <div className="qty">
                <button onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
                <input value={qty} readOnly aria-label="Quantity" />
                <button onClick={() => setQty(Math.min(10, qty + 1))}>+</button>
              </div>
              <button className="btn btn-red btn-lg" style={{ flex: 1 }} onClick={() => addToCart(product.id, qty)}>Add to bag · {fmtMoney(product.price)}</button>
            </div>
            <div className="duty-callout"><span className="ic">⊘</span><p><b>Tax-free for travelers.</b> Available for in-flight purchase on your Kenya Airways flight or pickup at the JKIA airside duty-free desk.</p></div>
            <div className="features">{product.notes.map((note) => <div key={note}>{note}</div>)}</div>
          </div>
        </div>
      </div>
      <section className="related">
        <div className="container">
          <h2>You might also <em>love</em></h2>
          <div className="product-grid">{related.map((item) => <ProductCard key={item.id} product={item} />)}</div>
        </div>
      </section>
    </>
  );
}
