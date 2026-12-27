export const WORKS = {
  title: "사업영역",
  sections: [
    {
      id: "turboHighLow",
      layoutType: "machine-table",
      title: "01. 고·저압 터보냉동기 유지보수 및 설계/철거/교체/신설",
      images: ["/images/works/turbo-high-low-1.jpg", "/images/works/turbo-high-low-2.jpg"],

      blocks: [
        {
          type: "split-table",
          title: "일반정비",
          meta: [
            {
              label: "정비 목적",
              value: "냉방 효율 향상 및 전기료 절감",
            },
            {
              label: "정비 주기",
              value: "매년",
            },
          ],
          columns: ["정비 항목", "고압 터보냉동기", "저압 터보냉동기"],
          rows: [
            { label: "응축기 및 증발기 튜브 세관 (브러싱)", left: true, right: true },
            { label: "수실(Water Box) 내부 부식 점검 및 청소", left: true, right: true },
            { label: "냉매/오일/드라이어 필터 등 필터류 교체", left: true, right: true },
            { label: "오일 히터 작동 상태 및 유압 체크", left: true, right: true },
            { label: "오일 산가 및 수분 분석 (산성도 체크)", left: true, right: true },
            { label: "추기 장치(Purge Unit) 작동 및 필터 점검", left: false, right: true },
            { label: "냉매 누설 검사 (Leak Test)", left: true, right: true },
            { label: "냉매 충전량 확인 및 보충", left: true, right: true },
            { label: "각종 센서(압력, 온도) 보정 및 작동 시험", left: true, right: true },
            { label: "조작반 단자 조임 및 전기 계통 청소", left: true, right: true },
            { label: "안전 장치(고압 차단, 냉수 단류 등) 연동 시험", left: true, right: true },
            { label: "파열판(Rupture Disk) 외관 점검", left: false, right: true },
            { label: "안전변 작동여부 검사", left: true, right: false },
          ],
        },

        {
          type: "split-table",
          title: "정밀정비 (Overhaul)",
          meta: [
            {
              label: "정비 목적",
              value: "기계 자체의 수명 연장 및 사고 방지",
            },
            {
              label: "정비 주기",
              value: "가동 시간 기준 (25,000 ~ 30,000시간)",
            },
          ],
          columns: ["정비 항목", "고압 터보냉동기", "저압 터보냉동기"],
          rows: [
            { label: "압축기(Compressor) 완전 분해 및 내부 세척", left: true, right: true },
            { label: "임펠러(Impeller) 균열 및 마모 상태 정밀 점검", left: true, right: true },
            { label: "메인/스러스트 베어링 마모 측정 및 교체", left: true, right: true },
            { label: "가이드 베인(IGV) 구동부 유격 조정 및 정비", left: true, right: true },
            { label: "모터 권선 절연 저항 정밀 측정", left: true, right: true },
            { label: "샤프트 씰(Shaft Seal) 점검 및 교체", left: true, right: true },
            { label: "오일 전량 배출 및 신규 오일 교체", left: true, right: true },
            { label: "모든 플랜지 가스켓 및 O-링 전량 교체", left: true, right: true },
            { label: "질소 가압 시험을 통한 정밀 누설 탐지", left: true, right: true },
            { label: "시스템 내부 수분 제거를 위한 정밀 진공 건조", left: true, right: true },
            { label: "냉매 회수/재생 및 정량 충전", left: true, right: true },
            { label: "커플링(Coupling) 정밀 축 정렬(Alignment)", left: true, right: true },
            { label: "추기 장치 소형 압축기 분해 정비", left: false, right: true },
            { label: "파열판(Rupture Disk) 신품 교체", left: false, right: true },
          ],
        },
      ],
    },
    {
      id: "screwChiller",
      layoutType: "machine-table",
      title: "02. 스크류냉동기 유지보수 및 설계/철거/교체/신설",
      images: ["/images/works/screw-chiller-1.png", "/images/works/screw-chiller-2.png"],

      blocks: [
        {
          type: "merged-table",
          title: "일반정비 및 정밀정비",
          meta: [
            {
              label: "일반 정비",
              items: [
                { label: "정비 목적", value: "냉방 효율 향상 및 전기료 절감" },
                { label: "정비 주기", value: "매년" },
              ],
            },
            {
              label: "정밀 정비",
              items: [
                { label: "정비 목적", value: "기계 자체의 수명 연장 및 사고 방지" },
                { label: "정비 주기", value: "가동 시간 기준 (20,000 ~ 25,000시간)" },
              ],
            },
          ],

          columns: ["정비 항목", "일반정비", "정밀정비"],

          rows: [
            { label: "열교환기(응축기/증발기) 튜브 기계식 세관", left: true, right: true },
            { label: "오일 필터(내부/외부) 신품 교체", left: true, right: true },
            { label: "오일 전량 회수 및 신규 냉동기유 교체", left: true, right: true },
            { label: "냉매 누설 검사(Leak Test) 및 기밀 확인", left: true, right: true },
            { label: "압축기(Compressor) 본체 분해 및 내부 세척", left: false, right: true },
            { label: "수컷/암컷 스크류 로터(Rotor) 마모 점검", left: false, right: true },
            { label: "메인 베어링 및 스러스트 베어링 마모 측정/교체", left: false, right: true },
            { label: "용량제어 슬라이드 밸브(Slide Valve) 작동 점검", left: true, right: true },
            { label: "샤프트 씰(Shaft Seal) 누설 점검 및 교체", left: true, right: true },
            { label: "모터 절연 저항 측정 및 권선 상태 점검", left: true, right: true },
            { label: "안전변 검사", left: true, right: false },
            { label: "드라이어 필터(Filter Drier) 코어 교체", left: true, right: true },
            { label: "각종 가스켓 및 O-링 소모품 전량 교체", left: false, right: true },
            { label: "고/저압 스위치 및 안전밸브 작동 시험", left: true, right: true },
            { label: "조작반 전자접촉기(MC) 및 단자 과열 점검", left: true, right: true },
            { label: "시스템 정밀 진공 건조 및 냉매 정량 충전", left: false, right: true },
            { label: "시운전 및 데이터(유압, 토출온도 등) 분석", left: true, right: true },
          ],
        },
      ],
    },
    {
      id: "absorptionChillerHeater",
      layoutType: "machine-table",
      title: "03. 흡수식 냉동기·냉온수기 유지보수 및 설계/철거/교체/신설",
      images: [
        "/images/works/absorption-chiller-heater-1.jpg",
        "/images/works/absorption-chiller-heater-2.jpg",
      ],

      blocks: [
        {
          type: "split-table",
          title: "일반정비",
          meta: [
            {
              label: "정비 목적",
              value: "당해 연도 운전 효율 향상 및 가동 안정성 확보",
            },
            {
              label: "정비 주기",
              value: "매년",
            },
          ],
          columns: ["정비 항목", "흡수식 냉동기", "흡수식 냉온수기"],
          rows: [
            { label: "추기 장치(Purge) 및 진공 펌프 오일 점검", left: true, right: true },
            { label: "증발기/응축기 튜브 기계식 세관 (브러싱)", left: true, right: true },
            { label: "흡수액(LiBr) 시료 채취 및 성분 분석", left: true, right: true },
            { label: "부식 방지제(Inhibitor) 보강 및 농도 조절", left: true, right: true },
            { label: "냉매 오염도 측정 및 정제(Blow-down)", left: true, right: true },
            { label: "흡수액/냉매 순환펌프 절연 저항 측정", left: true, right: true },
            { label: "버너(Burner) 청소 및 화염 검출기 정비", left: false, right: true },
            { label: "연료 필터 청소 및 노즐 상태 점검", left: false, right: true },
            { label: "연소 상태 점검 및 배기가스 온도 측정", left: false, right: true },
            { label: "자동제어 센서 및 안전장치 연동 테스트", left: true, right: true },
          ],
        },

        {
          type: "split-table",
          title: "정밀정비 (Overhaul)",
          meta: [
            {
              label: "정비 목적",
              value: "기계 자체의 수명 연장 및 결정 해정",
            },
            {
              label: "정비 주기",
              value: "가동 시간 기준 (30,000 ~ 40,000 시간)",
            },
          ],
          columns: ["정비 항목", "흡수식 냉동기", "흡수식 냉온수기"],
          rows: [
            { label: "흡수액/냉매 순환펌프 분해 정비 및 베어링 교체", left: true, right: true },
            {
              label: "흡수액 전량 회수 및 전용 정제기를 통한 불순물 제거",
              left: true,
              right: true,
            },
            { label: "시스템 질소 가압 및 정밀 누설 탐지(Leak Test)", left: true, right: true },
            { label: "고온/저온 재생기 내부 스케일 제거 및 화학 세정", left: true, right: true },
            { label: "고온재생기 연소실 배플 교체", left: false, right: true },
            { label: "버너 시스템 분해 소독 및 소모품 교체", left: false, right: true },
            { label: "가스(유량) 조절 밸브 및 댐퍼 액추에이터 정비", left: false, right: true },
            { label: "본체 노후 밸브, 가스켓, 사이트글라스 전량 교체", left: true, right: true },
            { label: "고성능 진공펌프를 이용한 본체 정밀 진공 건조", left: true, right: true },
            { label: "제어반 내 노후 전자 부품(MC, 릴레이) 교체", left: true, right: true },
            { label: "시운전 실시 및 냉난방 열수지 데이터 분석 보고", left: true, right: true },
          ],
        },
      ],
    },

    {
      id: "coolingTower",
      layoutType: "machine-table",
      title: "04. 냉각탑 유지보수 및 설계/철거/교체/신설",
      images: ["/images/works/cooling-tower-1.jpg", "/images/works/cooling-tower-2.jpg"],

      blocks: [
        {
          type: "simple-table",
          title: "일반정비",
          meta: [
            {
              label: "정비 목적",
              value: "원활한 열교환 환경 조성 및 냉동기 효율 지원",
            },
            {
              label: "정비 주기",
              value: "매년",
            },
          ],
          columns: ["정비 항목", "냉각탑"],
          rows: [
            { label: "냉각탑 하부 수조(Basin) 이물질 제거 및 청소", checked: true },
            { label: "산수기(Sprinkler) 회전 상태 및 노즐 막힘 점검", checked: true },
            { label: "충진재(Filler) 파손 여부 및 스케일 부착 상태 확인", checked: true },
            { label: "냉각팬(Fan) 및 송풍기 진동, 소음 이상 유무 확인", checked: true },
            { label: "구동 벨트(V-Belt) 장력 조절 및 마모 상태 점검", checked: true },
            { label: "감속기(Gear Box) 구리스 주입 및 회전 상태 확인", checked: true },
            { label: "볼탑(Float Valve) 작동 상태 및 급수 밸브 점검", checked: true },
            { label: "스트레이너(Strainer) 청소 및 냉각수 오염도 확인", checked: true },
            { label: "휀(Fan) 컨트롤 테스트", checked: true },
            { label: "냉각탑 외부 케이싱(Casing) 누수 및 부식 점검", checked: true },
          ],
        },

        {
          type: "simple-table",
          title: "정밀정비 (Overhaul)",
          meta: [
            {
              label: "정비 목적",
              value: "구조적 안정성 확보 및 냉각 성능의 근본적 회복",
            },
            {
              label: "정비 주기",
              value: "3~5년",
            },
          ],
          columns: ["정비 항목", "냉각탑"],
          rows: [
            { label: "충진재(Filler) 전량 교체 또는 정밀 화학 세정", checked: true },
            { label: "송풍기 모터 분해 점검 및 베어링 교체", checked: true },
            { label: "감속기(Gear Box) 분해 소독 및 내부 기어/베어링 교체", checked: true },
            { label: "냉각팬(Fan) 밸런싱 작업 및 부식 방지 도장", checked: true },
            { label: "구동 축(Drive Shaft) 정렬(Alignment) 및 커플링 점검", checked: true },
            { label: "산수기(Sprinkler) 및 산수관 분해 정비 및 교체", checked: true },
            { label: "냉각탑 하부 수조 및 내부 구조물 고압 세척 및 방수 보수", checked: true },
            { label: "노후된 구동 벨트(V-Belt) 및 풀리(Pulley) 전량 교체", checked: true },
            { label: "냉각탑 지지대(Steel Structure) 부식 점검 및 방청 도장", checked: true },
            { label: "소음 저감 장치(Silencer) 상태 점검 및 보수", checked: true },
          ],
        },
      ],
    },
    {
      id: "airConditioningHeatingFCU",
      layoutType: "equipment-list",
      title: "05. 항온항습기/냉난방기/FCU 유지보수 및 설계/철거/교체/신설",
      images: ["/images/works/aircon-heating-fcu-1.png"],

      blocks: [
        {
          type: "list",
          items: [
            "항온항습기 유지보수 및 설계/철거/교체/신설",
            "냉난방기 유지보수 및 설계/철거/교체/신설",
            "FCU 유지보수 및 설계/철거/교체/신설",
          ],
        },
      ],
    },
    {
      id: "replacementTurnkey",
      layoutType: "equipment-list",
      title: "06. 기계설비 공사",
      images: [
        "/images/works/replacement-turnkey-1.jpg",
        "/images/works/replacement-turnkey-2.jpg",
      ],

      blocks: [
        {
          type: "list",
          items: [
            "공기조화기 유지보수 (코일 교체 및 설계/철거/교체/신설 외)",
            "판형열교환기 유지보수 (세관, 열판&가스켓 교체 외)",
            "팽창탱크 및 기수 분리탱크 교체",
            "냉수, 냉각수 배관 누수부 보수 및 교체",
            "밸브&배관 누수부 보수 및 교체, 모터 교체, 펌프 교체 외",
          ],
        },
      ],
    },
  ],
} as const;

export type WorksContent = typeof WORKS;
export type WorksPageTitle = typeof WORKS.title;
export type WorkSection = (typeof WORKS.sections)[number];
export type WorkBlock = WorkSection["blocks"][number];
