// src/components/sections/nav/NavSectionRenderer.tsx
import type { NavSectionItem } from "@/content/site";
import AboutKpiSection from "./about/AboutKpiSection";
import WorksGridSection from "./works/WorksGridSection";
import PortfolioSplitSection from "./portfolio/PortfolioSplitSection";
import ContactSection from "./contact/ContactSection";

export default function NavSectionRenderer({ item }: { item: NavSectionItem }) {
  switch (item.type) {
    case "about_kpi_cards":
      return <AboutKpiSection item={item} />;

    case "works_grid":
      return <WorksGridSection item={item} />;

    case "portfolio_split":
      return <PortfolioSplitSection item={item} />;

    case "contact_cards":
      return <ContactSection item={item} />;

    default:
      return null;
  }
}