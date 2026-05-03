import { Suspense } from "react";
import { SiteChrome } from "@/components/SiteChrome";
import { ProductDetail } from "@/components/ProductDetail";

export default function ProductPage() {
  return (
    <SiteChrome>
      <Suspense>
        <ProductDetail />
      </Suspense>
    </SiteChrome>
  );
}
