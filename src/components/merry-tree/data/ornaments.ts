export const ORNAMENT_IDS = [
  "star",
  "ball",
  "sock",
  "candy",
  "ginger",
  "bell",
  "snow",
  "gift",
] as const;

export type OrnamentId = (typeof ORNAMENT_IDS)[number];

export interface Ornament {
  id: OrnamentId;
  /** 이름 (예: 별) */
  name: string;
  /** 의미 (예: 꿈) */
  meaning: string;
  /** 기본 소원 메시지 (= 추천 문구 1, 문구가 없는 기존 선물에 사용) */
  message: string;
  /** 소원 적기 단계의 추천 문구 3개 */
  suggestions: readonly [string, string, string];
}

/** 오너먼트에 적는 소원 최대 길이 */
export const WISH_MAX_LENGTH = 40;

export const ORNAMENTS: Record<OrnamentId, Ornament> = {
  star: {
    id: "star",
    name: "별",
    meaning: "꿈",
    message: "내년엔 마음에 품은 일이 하나 이뤄질 거예요",
    suggestions: [
      "내년엔 마음에 품은 일이 하나 이뤄질 거예요",
      "꿈꾸던 일에 한 걸음 더 가까워지길",
      "바라던 소식이 꼭 들려오길 바라요",
    ],
  },
  ball: {
    id: "ball",
    name: "방울",
    meaning: "행운",
    message: "생각지 못한 좋은 소식이 굴러들어 와요",
    suggestions: [
      "생각지 못한 좋은 소식이 굴러들어 와요",
      "하는 일마다 운이 따라 주길",
      "뜻밖의 행운이 자주 찾아오길",
    ],
  },
  sock: {
    id: "sock",
    name: "양말",
    meaning: "선물",
    message: "갖고 싶던 걸 받게 되는 해예요",
    suggestions: [
      "갖고 싶던 걸 받게 되는 해예요",
      "애쓴 만큼 꼭 보상받는 한 해가 되길",
      "기다리던 선물 같은 일이 생기길",
    ],
  },
  candy: {
    id: "candy",
    name: "지팡이 사탕",
    meaning: "달콤함",
    message: "소소하게 웃을 일이 자주 생겨요",
    suggestions: [
      "소소하게 웃을 일이 자주 생겨요",
      "매일 하나씩 달콤한 일이 있길",
      "맛있는 거 많이 먹는 한 해가 되길",
    ],
  },
  ginger: {
    id: "ginger",
    name: "진저브레드",
    meaning: "사람",
    message: "좋은 사람이 곁에 남는 해예요",
    suggestions: [
      "좋은 사람이 곁에 남는 해예요",
      "함께라서 든든한 한 해가 되길",
      "내년에도 우리 자주 만나요",
    ],
  },
  bell: {
    id: "bell",
    name: "종",
    meaning: "소식",
    message: "기다리던 연락이 와요",
    suggestions: [
      "기다리던 연락이 와요",
      "반가운 소식으로 가득한 한 해가 되길",
      "좋은 소식 생기면 제일 먼저 알려 줘요",
    ],
  },
  snow: {
    id: "snow",
    name: "눈사람",
    meaning: "쉼",
    message: "잘 쉬는 게 가장 큰 성과가 되는 해예요",
    suggestions: [
      "잘 쉬는 게 가장 큰 성과가 되는 해예요",
      "아프지 말고 푹 쉬는 한 해가 되길",
      "마음까지 포근한 겨울 보내요",
    ],
  },
  gift: {
    id: "gift",
    name: "선물 상자",
    meaning: "깜짝",
    message: "예상 밖의 기회가 열려요",
    suggestions: [
      "예상 밖의 기회가 열려요",
      "새로운 시작이 즐거운 한 해가 되길",
      "깜짝 놀랄 만큼 좋은 일이 생기길",
    ],
  },
};

/** 선택 시트 노출 순서 (4열 × 2행) */
export const ORNAMENT_LIST: Ornament[] = ORNAMENT_IDS.map(
  (id) => ORNAMENTS[id],
);

export function isOrnamentId(value: unknown): value is OrnamentId {
  return (
    typeof value === "string" &&
    (ORNAMENT_IDS as readonly string[]).includes(value)
  );
}
