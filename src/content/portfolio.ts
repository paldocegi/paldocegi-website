// src/content/portfolio.ts
import { naverBlogUrl } from "@/content/site";

// 각 설비 폴더의 01.jpg부터 순서대로 같은 작업 설명을 묶어 관리한다.
function galleryPhotos(
  folder: string,
  groups: { count: number; caption: string }[],
  portraitNumbers: number[] = [],
) {
  return groups
    .flatMap(({ count, caption }) => Array<string>(count).fill(caption))
    .map((caption, index) => ({
      src: `/images/portfolio/${folder}/${String(index + 1).padStart(2, "0")}.jpg`,
      caption,
      portrait: portraitNumbers.includes(index + 1),
    }));
}

export const galleryText = {
  total: (count: number) => `총 ${count}장`,
  position: (current: number, count: number) => `(${count}장 중 ${current}번째)`,
  goTo: (number: number) => `${number}번째 사진 보기`,
  swipeHint: "사진을 좌우로 밀어서 넘길 수 있습니다.",
  paginationLabel: "사진 선택",
  thumbnailsTitle: "전체 사진",
  showAll: "전체 사진 더보기",
  thumbnailLabel: (number: number, caption: string) => `${number}번째 사진, ${caption}`,
};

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

  gallery: {
    eyebrow: "PORTFOLIO",
    title: ["현장이 증명하는 기술력,", "프로젝트 포트폴리오"],
    description:
      "대한민국 전역, 모든 산업 현장이 팔도세기냉열의 포트폴리오입니다. 발전소 · 공공기관 · 철도·교통공사부터 대형 민간 빌딩과 제조 산업 현장까지, 실제 시공 현장의 기록을 소개합니다.",
    mobileDescription:
      "발전소 · 공공기관부터 대형 민간 빌딩과 제조 산업 현장까지, 실제 시공 현장의 기록입니다.",
    categoryLabel: "설비별 시공 사진",
    viewer: {
      open: "원본 전체 보기",
      close: "닫기",
    },
    fieldRecords: {
      eyebrow: "FIELD RECORDS",
      title: "더 많은 현장이 궁금하신가요?",
      description: "최신 시공 현장과 정비 과정을 블로그에서 계속 업데이트하고 있습니다.",
      label: "블로그에서 보기",
      href: naverBlogUrl,
    },
    categories: [
      {
        title: "고압 터보냉동기",
        shortTitle: "고압 터보",
        photos: galleryPhotos("high-pressure", [
          { count: 7, caption: "고압터보냉동기 정밀분해정비 현장" },
        ]),
      },
      {
        title: "저압 터보냉동기",
        shortTitle: "저압 터보",
        photos: galleryPhotos("low-pressure", [
          { count: 22, caption: "저압터보냉동기 정밀분해정비 현장" },
          { count: 7, caption: "저압터보냉동기 증발기, 응축기 튜브 교체 현장" },
        ]),
      },
      {
        title: "스크류 냉동기",
        shortTitle: "스크류",
        photos: galleryPhotos("screw", [
          { count: 11, caption: "스크류냉동기 정밀분해정비 현장" },
          { count: 8, caption: "스크류냉동기 교체 현장" },
        ]),
      },
      {
        title: "흡수식 냉온수기",
        shortTitle: "흡수식",
        photos: galleryPhotos("absorption", [
          { count: 12, caption: "흡수식냉온수기 저온재생기 및 열교환기 교체 현장" },
          { count: 12, caption: "흡수식냉온수기 이온정제 및 저온재생기 튜브 교체 현장" },
          { count: 7, caption: "흡수식 냉온수기 열교환기 교체 현장" },
          { count: 6, caption: "흡수식 냉온수기 교체 현장" },
        ]),
      },
      {
        title: "냉각탑",
        shortTitle: "냉각탑",
        photos: galleryPhotos("cooling-tower", [
          { count: 12, caption: "냉각탑 교체 현장" },
        ]),
      },
      {
        title: "종합 공조 · 주변 설비",
        shortTitle: "종합 공조",
        photos: galleryPhotos("hvac", [
          { count: 3, caption: "항온항습기 교체 현장" },
          { count: 3, caption: "버터플라이밸브 교체 현장" },
          { count: 4, caption: "보일러 교체 현장" },
          { count: 4, caption: "송풍기 교체 및 덕트 수정 현장" },
        ], [12, 13]),
      },
    ],
  },
} as const;

export type PortfolioContent = typeof PORTFOLIO;
