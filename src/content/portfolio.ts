// src/content/portfolio.ts

export const PORTFOLIO = {
  meta: {
    title: "프로젝트 포트폴리오 | LEO Company",
    description: "현장 중심의 기술력 - 대기업·관공서·발전소 다수 수행 실적",
  },

  clients: {
    eyebrow: "CLIENTS",
    title: {
      region: "대한민국 팔도(八道)",
      scope: "전역,",
      condition: "고객이 부르는 곳이라면",
      promise: "어디든 달려갑니다.",
    },
    description:
      "‘팔도세기냉열’은 사명 그대로 전국 모든 산업 현장의 냉동공조 설비를 오랜 시간 책임지겠다는 고객사와의 약속입니다. 대형 빌딩 및 발전소, 핵심 산업 현장까지, 전국 곳곳에서 당사와 든든한 파트너십을 이어가고 있는 주요 거래처입니다.",
    stats: {
      capitalLabel: "수도권 거래처",
      regionalLabel: "지방 주요 거점",
      regionalUnit: "곳",
    },
    countSuffix: "+",
    regionsTitle: "지방 거래처 소재지",
    map: {
      src: "/images/portfolio/korea.svg",
      ariaLabel: "지역별 거래처 수",
      note: "지도 위 숫자는 지역별 거래처 수입니다.",
      notePrefix: "※",
    },
    // x, y는 지도 왼쪽 위를 기준으로 한 마커 중심 위치(%)
    capital: { name: "수도권", count: 60, x: 35, y: 20.5, label: "bottom" },
    regions: [
      { name: "영흥", count: 1, x: 22, y: 26, label: "top" },
      { name: "당진", count: 1, x: 19, y: 33.5, label: "bottom" },
      { name: "보령", count: 1, x: 20, y: 47, label: "left" },
      { name: "태안", count: 1, x: 11, y: 37.5, label: "left" },
      { name: "군산", count: 1, x: 23, y: 57, label: "left" },
      { name: "광주", count: 1, x: 23.5, y: 75.5, label: "left" },
      { name: "제주", count: 1, x: 89, y: 80.5, label: "rightOrBottom" },
      { name: "하동", count: 1, x: 43, y: 80, label: "bottom" },
      { name: "삼천포", count: 1, x: 52, y: 82.5, label: "bottom" },
      { name: "부산", count: 2, x: 70.5, y: 78, label: "left" },
      { name: "대전", count: 1, x: 39, y: 51, label: "right" },
      { name: "세종", count: 1, x: 31.5, y: 46.5, label: "top" },
      { name: "원주", count: 1, x: 48.5, y: 29.5, label: "top" },
      { name: "충주", count: 1, x: 46.5, y: 37.5, label: "right" },
      { name: "동해", count: 1, x: 71, y: 31, label: "right" },
      { name: "울산", count: 1, x: 75.5, y: 70, label: "right" },
    ],
    sectors: [
      { title: "PUBLIC", description: "발전소 · 공공기관 · 철도·교통공사" },
      { title: "PRIVATE", description: "대형 민간 빌딩 및 제조 산업 현장" },
    ],
  },

  hero: {
    eyebrow: "프로젝트 포트폴리오",
    title: "현장 중심의 기술력",
    description: "대기업·관공서·발전소 다수 수행 실적",
  },

  // ✅ 와꾸용: 나중에 프로젝트가 확정되면 갈아끼우기
  projects: [
    {
      key: "p1",
      title: "산업용 냉동설비 유지관리",
      description: "정기 점검 및 긴급 대응 체계 구축",
      tags: ["유지관리", "긴급대응", "정기점검"],
      year: "2025",
    },
    {
      key: "p2",
      title: "냉난방 설비 개선 공사",
      description: "현장 조건 기반 효율 최적화",
      tags: ["시공", "개선", "효율"],
      year: "2024",
    },
    {
      key: "p3",
      title: "설비 오버홀 및 성능 복원",
      description: "제조사 무관 정밀 오버홀 수행",
      tags: ["오버홀", "정밀", "성능복원"],
      year: "2023",
    },
  ],
} as const;

export type PortfolioContent = typeof PORTFOLIO;
export type PortfolioProject = (typeof PORTFOLIO.projects)[number];
