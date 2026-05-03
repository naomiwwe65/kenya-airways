import { SiteChrome } from "@/components/SiteChrome";
import { CategoryPage } from "@/components/CategoryPage";

export default function PerfumesPage() {
  return (
    <SiteChrome active="perfumes">
      <CategoryPage category="perfumes" />
    </SiteChrome>
  );
}
