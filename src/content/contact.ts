// src/content/contact.ts
type Office = {
  name: string;
  address: string;
  tel?: string;
  fax?: string;
  mapImage: string;
  mapHref?: string;
};

export const CONTACT = {
  sections: {
    inquiry: {
      badge: "Contact",
      title:
        "팔도세기냉열의 혁신은 고객과의 소통에서 시작됩니다.\n견적 문의부터 전략적 사업 제휴까지, 귀하의 환경에 맞는\n최적의 솔루션을 제시해 드립니다.",
      inquiryLabel: "일반 문의 / 사업 제휴 / 견적 문의",
      cta: {
        label: "문의하기",
        href: "https://docs.google.com/forms/d/e/1FAIpQLSePoiqT42wxi0N-lnW8UdGMJ19P3CP3V67Tg8KAMyxqrO9WUA/viewform?usp=dialog",
        target: "_blank",
      },
    },

    location: {
      badge: "Location",
      offices: [
        {
          name: "팔도세기냉열 / 본사",
          address: "경기도 부천시 원미구 소향로 203, 메트로팰리스1-b동 1216호",
          tel: "032-655-7088",
          fax: "032-655-7086",
          mapImage: "/images/contact/location-head-office.png",
          mapHref: "https://map.naver.com/v5/search/경기도 부천시 원미구 소향로 203",
        },
        {
          name: "팔도세기냉열 / 인천지사",
          address: "인천광역시 계양구 다남로249번길 18",
          mapImage: "/images/contact/location-incheon.png",
          mapHref: "https://map.naver.com/v5/search/인천광역시 계양구 다남로249번길 18",
        },
        {
          name: "팔도세기냉열 / 화성공장",
          address: "경기도 화성시 장안면 돌서지길 62-13",
          mapImage: "/images/contact/location-hwaseong.png",
          mapHref: "https://map.naver.com/v5/search/경기도 화성시 장안면 돌서지길 62-13",
        },
      ] as Office[],
    },
  },
} as const;

export type ContactContent = typeof CONTACT;
export type ContactInquirySection = typeof CONTACT.sections.inquiry;
export type ContactLocationSection = typeof CONTACT.sections.location;
export type ContactOffice = ContactLocationSection["offices"][number];
