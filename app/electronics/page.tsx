import { SiteChrome } from "@/components/SiteChrome";
import { CategoryPage } from "@/components/CategoryPage";

export default function ElectronicsPage() {
  return (
    <SiteChrome active="electronics">
      <CategoryPage category="electronics" />
    </SiteChrome>
  );
}
