// src/app/portfolio/page.tsx

import PortfolioClientsSection from "@/components/portfolio/PortfolioClientsSection";
import PortfolioGallerySection from "@/components/portfolio/PortfolioGallerySection";
import { PORTFOLIO } from "@/content/portfolio";

export default function PortfolioPage() {
  return (
    <>
      <PortfolioClientsSection item={PORTFOLIO.clients} />
      <PortfolioGallerySection item={PORTFOLIO.gallery} />
    </>
  );
}
