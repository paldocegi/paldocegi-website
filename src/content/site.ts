// src/content/site.ts
import { CONTACT } from "@/content/contact";

export const naverBlogUrl = "https://blog.naver.com/paldocegi";

export const SITE = {
  brand: { name: "팔도세기냉열" },

  seo: {
    title: "팔도세기냉열",
    description: "팔도세기냉열 공식 홈페이지",
  },

  nav: [
    { key: "about", label: "회사 소개", href: "/about" },
    { key: "works", label: "사업영역", href: "/works" },
    { key: "portfolio", label: "프로젝트 포트폴리오", href: "/portfolio" },
    { key: "naverBlog", label: "시공 현장 기록 ↗", href: naverBlogUrl, external: true },
    { key: "contact", label: "문의하기", href: "/contact" },
  ],

  hero: {
    title:
      "30년의 업력, 기술의 차이가 완벽한 시공을 만듭니다.\n냉동기·냉온수기 유지보수의 절대 기준.",
    description:
      "팔도세기냉열은 30년간 오직 냉동공조 한 길만을 걸어온 엔지니어링 전문 기업입니다.\n" +
      "단순한 수리를 넘어 냉동기, 냉온수기 및 산업용 냉각 설비의 수명을 연장하고 효율을 극대화하는 최적의 솔루션을 제공합니다.\n" +
      "숙련된 기술력과 전국 네트워크를 바탕으로 긴급 보수부터 정기 점검까지, 귀사의 설비가 365일 멈추지 않도록 가장 든든한 파트너가 되어 드리겠습니다.",
    cta: {
      label: "문의하기",
      href: "/contact",
      icon: "arrow",
    },
    secondaryCta: {
      label: "사업영역",
      href: "/works",
      icon: "arrow",
    },
  },

  navSections: [
    {
      key: "about",
      type: "about_kpi_cards",
      title: "30년의 현장 경험, 숫자로 증명하는 유지보수의 깊이.",
      mobileTitle: "30년의 현장 경험,\n숫자로 증명하는\n유지보수의 깊이.",
      description:
        "일반 정비를 넘어, 설비의 수명을 결정짓는 정밀정비에 집중합니다.\n" +
        "30년의 기록은 단순히 숫자가 아닌, 귀사의 설비를 안정적으로 운영하겠다는 책임감의 무게입니다.",
      kpiCards: [
        {
          key: "totalConstruction",
          title: "누적 시공",
          valueText: "4500+",
          subText: "(연평균 150회)",
          chartType: "chart",
        },
        {
          key: "maintenance",
          title: "일반정비 (세관)",
          valueText: "2400+",
          subText: "(연평균 80회)",
          chartType: "mixGraph",
        },
        {
          key: "overhaul",
          title: "정밀정비 (오버홀)",
          valueText: "600+",
          subText: "(연평균 20회)",
          chartType: "accentGraph",
        },
      ] as const,
      cta: {
        label: "자세히 보기",
        href: "/about",
        icon: "arrow",
      },
    },

    {
      key: "works",
      type: "works_grid",
      title: "공조냉동 설비 전 영역 유지보수 솔루션",
      description: "• Overhaul\n" + "• Maintenance\n" + "• Turnkey Engineering & Replacement",
      items: [
        {
          key: "turboHighLow",
          title: "고·저압 터보냉동기",
          image: "/images/nav-cards/works/turbo-high-low.jpg",
        },
        {
          key: "screwChiller",
          title: "스크류 냉동기",
          image: "/images/nav-cards/works/screw-chiller.png",
        },
        {
          key: "absorptionChillerHeater",
          title: "흡수식 냉동기\n흡수식 냉온수기",
          image: "/images/nav-cards/works/absorption-chiller-heater.jpg",
        },
        {
          key: "coolingTower",
          title: "냉각탑",
          image: "/images/nav-cards/works/cooling-tower.png",
        },
        {
          key: "airConditioningHeatingFCU",
          title: "항온항습기\n냉난방기\nFCU",
          image: "/images/nav-cards/works/aircon-heating-fcu.png",
        },
        {
          key: "replacementTurnkey",
          title: "공조기\n판형열교환기\n기계 설비",
          image: "/images/nav-cards/works/replacement-turnkey.png",
        },
      ] as const,
    },

    {
      key: "portfolio",
      type: "portfolio_split",
      title: "대한민국 전역.\n모든 산업 현장이 우리의 포트폴리오입니다.",
      description:
        "• Public: 발전소, 공공기관, 철도·교통공사\n" +
        "• Private: 대형 민간 빌딩 및 제조 산업 현장\n\n" +
        "장소와 환경을 가리지 않는 전문 엔지니어링 서비스로 전국 어디서나\n" +
        "최상의 설비 상태를 유지합니다.",
      image: "/images/nav-cards/portfolio/portfolio.jpeg",
      cta: {
        label: "자세히 보기",
        href: "/portfolio",
        icon: "arrow",
      },
    },

    {
      key: "contact",
      type: "contact_cards",
      items: [
        {
          key: "inquiry",
          icon: "/images/nav-cards/contact/contact_icon.png",
          text: "[일반 문의 / 사업 제휴 / 견적 문의]",
          href: CONTACT.sections.inquiry.cta.href,
        },
        {
          key: "location",
          icon: "/images/nav-cards/contact/location_icon.png",
          text: "[LOCATION]",
          href: "/contact#location",
        },
      ] as const,
    },
  ],

  logoMarquee: {
    title: "팔도세기냉열은 세상의 모든 냉동기/냉온수기를 정비합니다",
    mobileTitle: "팔도세기냉열은 세상의\n모든 냉동기/냉온수기를 정비합니다",
    items: [
      { key: "lg", name: "LG전자", image: "/images/logos/lg.png" },
      { key: "ls", name: "LS", image: "/images/logos/ls.png" },
      { key: "kiturami", name: "귀뚜라미 범양", image: "/images/logos/kiturami-bumyang.png" },
      { key: "century", name: "센추리", image: "/images/logos/century.png" },
      { key: "carrier", name: "캐리어", image: "/images/logos/carrier.gif" },
      { key: "trane", name: "트레인", image: "/images/logos/trane.png" },
      { key: "york", name: "존슨콘트롤즈(요크)", image: "/images/logos/york.png" },
      { key: "ebara", name: "에바라", image: "/images/logos/ebara.png" },
      { key: "samjoong", name: "삼중테크", image: "/images/logos/samjoong-tech.png" },
      { key: "shinsung", name: "신성엔지니어링", image: "/images/logos/shinsung-engineering.png" },
      { key: "hyundai-aircon", name: "현대공조", image: "/images/logos/hyundai-aircon.png" },
      { key: "world-energy", name: "월드에너지", image: "/images/logos/world-energy.png" },
      { key: "world-enc", name: "월드이엔씨", image: "/images/logos/world-enc.png" },
    ],
  },

  footer: {
    brandName: "팔도세기냉열",
    companyName: "팔도세기냉열",
    companyInfo: [
      { label: "대표이사", value: "이해권" },
      { label: "사업자번호", value: "130-36-98385" },
    ],
    addresses: [
      { label: "본사", value: "14548 경기도 부천시 원미구 소향로 203, B동 1216호" },
      { label: "지사", value: "21014 인천광역시 계양구 다남로 249번길 18" },
      { label: "공장", value: "18574 경기도 화성시 장안면 돌서지길 62-13" },
    ],
    contacts: [
      { label: "TEL", value: "032-655-7088" },
      { label: "EMAIL", value: "paldocegi@daum.net" },
    ],
    policyLinks: [
      { label: "이용약관", href: "/terms" },
      { label: "개인정보처리방침", href: "/privacy" },
    ],
    socialLinks: [
      {
        key: "naverBlog",
        label: "네이버 블로그",
        href: naverBlogUrl,
        icon: "/images/footer/naver-blog.png",
      },
    ],
    copyright: "©2026 팔도세기냉열. All rights reserved.",
  },
} as const;

/* -------------------- */
/*        Types         */
/* -------------------- */
export type Brand = typeof SITE.brand;
export type SeoContent = typeof SITE.seo;
export type NavItem = (typeof SITE.nav)[number];
export type HeroContent = typeof SITE.hero;

export type NavSectionItem = (typeof SITE.navSections)[number];

export type AboutKpiSection = Extract<NavSectionItem, { type: "about_kpi_cards" }>;
export type AboutKpiCards = AboutKpiSection["kpiCards"];
export type AboutKpiCard = AboutKpiCards[number];
export type AboutKpiChartType = AboutKpiCard["chartType"];

export type WorksGridSection = Extract<NavSectionItem, { type: "works_grid" }>;
export type WorksGridItem = WorksGridSection["items"][number];

export type PortfolioSplitSection = Extract<NavSectionItem, { type: "portfolio_split" }>;

export type LogoMarqueeSection = typeof SITE.logoMarquee;
export type LogoItem = LogoMarqueeSection["items"][number];
export type FooterContent = typeof SITE.footer;

export type CtaIconType = "arrow" | "none";
export type Cta = {
  label: string;
  href: string;
  icon?: CtaIconType;
};

export type ContactSection = Extract<NavSectionItem, { type: "contact_cards" }>;

export type ContactCardItem = ContactSection["items"][number];
