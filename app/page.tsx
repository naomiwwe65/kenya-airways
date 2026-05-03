import { ProductCard } from "@/components/ProductCard";
import { SiteChrome } from "@/components/SiteChrome";
import { products } from "@/lib/products";
import { HeroAnimated } from "@/components/gsap/HeroAnimated";
import { BrandTicker } from "@/components/gsap/BrandTicker";
import { ScrollReveal } from "@/components/gsap/ScrollReveal";
import { AnimatedProductGrid } from "@/components/gsap/AnimatedProductGrid";
import { CategoryCardAnimated } from "@/components/gsap/CategoryCardAnimated";
import { PageLoader } from "@/components/gsap/PageLoader";

export default function Home() {
  const featured = ["p-dior-sauvage", "p-tomford-noir", "e-iphone15pro", "e-sony-1000xm5"]
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);

  return (
    <>
      <PageLoader />
      <SiteChrome active="home">
        <HeroAnimated />

        <BrandTicker />

        <div className="taxfree-strip">
          <span>Free in-flight delivery · </span>
          <b>0% VAT · 0% Duty · 0% Surprises</b>
          <span> · Pre-order up to 48 hrs before take-off</span>
        </div>

        {/* Collections */}
        <section>
          <div className="container">
            <ScrollReveal className="section-head">
              <div>
                <span className="eyebrow">The Edit</span>
                <h2 className="mt-4">
                  Two collections,
                  <br />
                  one tax-free counter.
                </h2>
              </div>
              <p className="lead">
                Curated each quarter by our duty-free buyers in Nairobi, Paris
                and Dubai, every bottle and every device priced free of Kenyan
                VAT and import duty when purchased in transit.
              </p>
            </ScrollReveal>

            <div className="cat-split">
              <CategoryCardAnimated
                href="/perfumes"
                num="01"
                title="Fragrance"
                label="Volume I"
                img="https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=1400&auto=format&fit=crop"
              />
              <CategoryCardAnimated
                href="/electronics"
                num="02"
                title="Technology"
                label="Volume II"
                img="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=1400&auto=format&fit=crop"
              />
            </div>
          </div>
        </section>

        {/* Bestsellers */}
        <section
          style={{
            background: "var(--bg-elev)",
            borderTop: "1px solid var(--border)",
            borderBottom: "1px solid var(--border)",
          }}
        >
          <div className="container">
            <ScrollReveal className="section-head">
              <div>
                <span className="eyebrow">Bestsellers · Edition 02</span>
                <h2 className="mt-4">
                  Most ordered{" "}
                  <em style={{ fontStyle: "italic", color: "var(--kq-red)" }}>
                    on board
                  </em>
                </h2>
              </div>
            </ScrollReveal>

            <AnimatedProductGrid>
              {featured.map((product) =>
                product ? <ProductCard key={product.id} product={product} /> : null
              )}
            </AnimatedProductGrid>
          </div>
        </section>
      </SiteChrome>
    </>
  );
}
