// src/content/portfolio.ts

export const PORTFOLIO = {
  meta: {
    title: "프로젝트 포트폴리오 | LEO Company",
    description: "현장 중심의 기술력 - 대기업·관공서·발전소 다수 수행 실적",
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