"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import { products, type Category } from "@/lib/products";

const subcats = {
  perfumes: [
    { id: "designer", label: "Designer" },
    { id: "niche", label: "Niche & artisan" }
  ],
  electronics: [
    { id: "smartphones", label: "Smartphones" },
    { id: "laptops", label: "Laptops & tablets" },
    { id: "audio", label: "Audio" },
    { id: "cameras", label: "Cameras" }
  ]
};

export function CategoryPage({ category }: { category: Category }) {
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("featured");
  const isElectronics = category === "electronics";

  const list = useMemo(() => {
    const next = products.filter((product) => product.category === category).filter((product) => {
      if (filter === "all") return true;
      if (filter === "sale") return Boolean(product.was);
      if (filter === "new") return product.tag === "New" || product.tag === "Limited";
      return product.subcat === filter;
    });
    if (sort === "price-asc") next.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") next.sort((a, b) => b.price - a.price);
    if (sort === "name") next.sort((a, b) => a.name.localeCompare(b.name));
    return next;
  }, [category, filter, sort]);

  return (
    <>
      <section className="cat-hero">
        <div className="container">
          <div className="breadcrumb"><a href="/">Home</a> <span>/</span> <span>{isElectronics ? "Electronics" : "Perfumes"}</span></div>
          <div className="grid">
            <div>
              <span className="eyebrow">{isElectronics ? "Volume II · Technology" : "Volume I · Fragrance"}</span>
              <h1 className="mt-4" dangerouslySetInnerHTML={{ __html: isElectronics ? "Tools for <em>the way</em><br/>back home." : "The <em>scent</em><br/>of distance." }} />
            </div>
            <div>
              <p className="lead">{isElectronics ? "Phones, laptops, headphones and cameras from Apple, Samsung, Sony and Canon, at duty-free pricing, ready for in-flight or airside collection." : "Designer houses and niche perfumeries, selected for the duty-free counter and priced free of Kenyan VAT and import duty when collected in transit."}</p>
              <div className="meta-strip">
                <span><b>{isElectronics ? "8" : "12"}</b>{isElectronics ? "technology brands" : "fragrance houses"}</span>
                <span><b>0%</b>VAT & duty</span>
                <span><b>{isElectronics ? "USD 500" : "50ml"}</b>traveller allowance</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="listing">
        <div className="container">
          <div className="listing-head">
            <div className="filter-bar">
              {[{ id: "all", label: "All" }, ...subcats[category], { id: "sale", label: "On sale" }, { id: "new", label: "New arrivals" }].map((chip) => (
                <button key={chip.id} className={`filter-chip ${filter === chip.id ? "active" : ""}`} onClick={() => setFilter(chip.id)}>{chip.label}</button>
              ))}
            </div>
            <div className="right">
              <span className="result-count">{list.length} item{list.length === 1 ? "" : "s"}</span>
              <select className="sort-select" value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort">
                <option value="featured">Sort · Featured</option>
                <option value="price-asc">Price · Low to high</option>
                <option value="price-desc">Price · High to low</option>
                <option value="name">Name · A-Z</option>
              </select>
            </div>
          </div>
          {list.length ? <div className="product-grid">{list.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <div className="empty"><h3>No matches</h3><p>Try clearing your filters.</p></div>}
        </div>
      </section>
    </>
  );
}
