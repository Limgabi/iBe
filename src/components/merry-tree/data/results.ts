import {
  ORNAMENTS,
  OrnamentId,
} from "@/src/components/merry-tree/data/ornaments";

/** 결과 유형: 가장 많이 단 오너먼트 id 또는 골고루(mixed) */
export type TreeResultId = OrnamentId | "mixed";

export interface TreeResult {
  id: TreeResultId;
  /** 결과 유형 이름 (예: 꿈이 이뤄지는 트리) */
  name: string;
  /** 결과 카드 메시지 */
  message: string;
}

const RESULT_NAMES: Record<OrnamentId, string> = {
  star: "꿈이 이뤄지는 트리",
  ball: "행운이 굴러오는 트리",
  sock: "선물이 쏟아지는 트리",
  candy: "달콤한 하루 트리",
  ginger: "사람 복 가득 트리",
  bell: "반가운 소식 트리",
  snow: "포근한 쉼 트리",
  gift: "깜짝 기회 트리",
};

export const TREE_RESULTS: Record<TreeResultId, TreeResult> = {
  ...(Object.fromEntries(
    Object.values(ORNAMENTS).map(({ id, message }) => [
      id,
      { id, name: RESULT_NAMES[id], message },
    ]),
  ) as Record<OrnamentId, TreeResult>),
  mixed: {
    id: "mixed",
    name: "골고루 빛나는 트리",
    message: "좋은 일이 한 가지가 아니라 골고루 찾아오는 해예요",
  },
};
