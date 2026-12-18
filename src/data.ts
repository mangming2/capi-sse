// 페이지 내용은 전부 여기서 고치면 됨.

export const name = "쎄종"; // 친구 이름 (받침 있음 → 조사 "을")
export const tagline = "선글라스 뒤엔 언제나 평온. 오늘도 느긋하게 사는 중.";

// 카피바라 도감 카드
export const dex = {
  no: "001",
  kind: "온천형 카피바라 (사람 아종)",
  habitat: "따뜻한 이불 속, 가끔 온천",
  height: "카피바라보다 큼",
  likes: ["따뜻한 물", "낮잠", "맛있는 거", "가느다란 선글라스"],
  skill: "어떤 상황에서도 표정 안 바뀌기",
  note: "처음 보면 무심해 보이지만, 옆에 있으면 다들 편해진다. 동물들이 카피바라 등에 올라타는 이유와 같다.",
};

// 카피바라 vs 친구 — 닮은 점
export const versus = [
  { what: "표정", capy: "언제나 무표정한 평온", friend: "선글라스 뒤 무념무상" },
  { what: "멘탈", capy: "악어 옆에서도 태연", friend: "마감 앞에서도 태연" },
  { what: "인싸력", capy: "모든 동물이 친구", friend: "만나면 다들 편해짐" },
  { what: "온천", capy: "유자 띄우고 반신욕", friend: "뜨끈한 거 좋아함" },
  { what: "속도", capy: "느긋하게 걷기", friend: "느긋하게 답장하기" },
];

// 카피바라 지수 (0~100)
export const stats = [
  { label: "평온함", value: 98 },
  { label: "느긋함", value: 95 },
  { label: "옆에 있으면 편해짐", value: 100 },
  { label: "선글라스 소화력", value: 97 },
  { label: "당황할 확률", value: 3 },
];

export const ticker = ["평온", "무념무상", "유자 온천", "느긋함", "낮잠", "선글라스", "칠링", "카피바라"];

// 목격 제보 — 섹션 사이사이에 폴라로이드로 들어감 (public/photos/*.webp, npm run photos)
export const sightings = [
  {
    src: "/photos/home.webp", w: 900, h: 1200,
    place: "자택 거실",
    title: "안경 버전 포착",
    text: "선글라스를 벗어도 평온함은 그대로. 의자에 앉은 채로 한참 미동도 없었다고 함.",
  },
  {
    src: "/photos/bed.webp", w: 878, h: 700,
    place: "이불 속 (주 서식지)",
    title: "기분 좋은 카피바라",
    text: "눈에 별이 들어간 희귀 장면. 따뜻한 곳에 누우면 이런 표정이 나옴. 엄지 두 개 추가 획득.",
  },
  {
    src: "/photos/shades.webp", w: 900, h: 1200,
    place: "현관 앞",
    title: "공식 프로필 촬영",
    text: "선글라스 장착, 감정 표현 0%. 카피바라 협회 증명사진 기준을 완벽하게 충족.",
  },
] as const;

// 사진첩 — 흩어진 폴라로이드, 누르면 크게 (public/photos/album/NN.webp, npm run album)
export const album = [
  { id: "07", w: 800, h: 600, cap: "먹을 때만 표정이 생김", tag: "먹방형" },
  { id: "02", w: 800, h: 502, cap: "초콜릿 공장 취업 성공", tag: "합성형" },
  { id: "01", w: 800, h: 800, cap: "주황 텐트에서 보호색 실험 중", tag: "패션형" },
  { id: "04", w: 800, h: 1065, cap: "최애랑 같이 낮잠", tag: "서식지형" },
  { id: "03", w: 800, h: 770, cap: "닭갈비 앞에서도 무표정", tag: "평온형" },
  { id: "06", w: 666, h: 1100, cap: "생일선물로 받은 옷. 찐따의 호흡 제 1형", tag: "코스프레형" },
  { id: "05", w: 750, h: 760, cap: "회의 1시간 56분째, 그래도 평온", tag: "재택형" },
  { id: "09", w: 800, h: 1067, cap: "생일 기념 벌크업", tag: "근육형" },
  { id: "08", w: 800, h: 1422, cap: "그렇게 여우가 된다 (카피바라임)", tag: "변신형" },
] as const;
