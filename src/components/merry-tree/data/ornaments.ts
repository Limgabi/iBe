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
  /** 오너먼트에 담긴 소원 메시지 */
  message: string;
}

export const ORNAMENTS: Record<OrnamentId, Ornament> = {
  star: {
    id: "star",
    name: "별",
    meaning: "꿈",
    message: "내년엔 마음에 품은 일이 하나 이뤄질 거예요",
  },
  ball: {
    id: "ball",
    name: "방울",
    meaning: "행운",
    message: "생각지 못한 좋은 소식이 굴러들어 와요",
  },
  sock: {
    id: "sock",
    name: "양말",
    meaning: "선물",
    message: "갖고 싶던 걸 받게 되는 해예요",
  },
  candy: {
    id: "candy",
    name: "지팡이 사탕",
    meaning: "달콤함",
    message: "소소하게 웃을 일이 자주 생겨요",
  },
  ginger: {
    id: "ginger",
    name: "진저브레드",
    meaning: "사람",
    message: "좋은 사람이 곁에 남는 해예요",
  },
  bell: {
    id: "bell",
    name: "종",
    meaning: "소식",
    message: "기다리던 연락이 와요",
  },
  snow: {
    id: "snow",
    name: "눈사람",
    meaning: "쉼",
    message: "잘 쉬는 게 가장 큰 성과가 되는 해예요",
  },
  gift: {
    id: "gift",
    name: "선물 상자",
    meaning: "깜짝",
    message: "예상 밖의 기회가 열려요",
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
