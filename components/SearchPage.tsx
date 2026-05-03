"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/products";

export function SearchPage() {
  const [q, setQ] = useState("");
  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return products;
    return products.filter((product) => [product.brand, product.name, product.category, ...product.notes].some((value) => value.toLowerCase().includes(needle)));
  }, [q]);
  return (
    <>
      <section className="search-hero">
        <div className="container">
          <span className="eyebrow">Search the catalogue</span>
          <h1 className="mt-4">What are you <em>looking for</em>?</h1>
          <div className="search-input-wrap"><input value={q} onChange={(event) => setQ(event.target.value)} type="search" placeholder="Try 'sauvage', 'sony', 'iphone'..." autoFocus /></div>
          <div className="suggest"><span className="lbl">Popular</span>{["Dior", "Chanel", "iPhone", "Sony", "Aventus", "AirPods"].map((item) => <button key={item} onClick={() => setQ(item)}>{item}</button>)}</div>
        </div>
      </section>
      <section className="results"><div className="container"><div className="result-meta">{q ? `Results for "${q}"` : "All"} · {list.length} items</div><div className="product-grid">{list.map((product) => <ProductCard key={product.id} product={product} />)}</div></div></section>
    </>
  );
}
