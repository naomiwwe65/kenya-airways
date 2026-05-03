import Link from "next/link";
import { SiteChrome } from "@/components/SiteChrome";

export default function Page() {
  return (
    <SiteChrome>
      <section className="empty-cart">
        <span className="editorial-num">KQ-DF-7281</span>
        <h2>Your duty-free order is confirmed</h2>
        <p>We will have your order ready for collection on your Kenya Airways flight.</p>
        <Link href="/" className="btn btn-red">Back home</Link>
      </section>
    </SiteChrome>
  );
}
