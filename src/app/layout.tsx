import type { Metadata } from "next";
import "./globals.css";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { SITE } from "@/content/site";
import { COLORS } from "@/styles/colors";
import { pretendard } from "@/styles/fonts";

export const metadata: Metadata = {
  title: SITE.seo.title,
  description: SITE.seo.description,
};

const rootStyle = {
  "--color-accent": COLORS.accent,
  "--color-brand": COLORS.brandGray,
  "--color-black": COLORS.black,
  "--color-darkgray": COLORS.darkGray,
} as React.CSSProperties;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={pretendard.variable}>
      <body className="antialiased font-sans" style={rootStyle}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
