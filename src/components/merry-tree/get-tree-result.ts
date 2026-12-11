import { OrnamentId } from "@/src/components/merry-tree/data/ornaments";
import { TreeResultId } from "@/src/components/merry-tree/data/results";
import {
  getPlacedOrnaments,
  TreeSlots,
} from "@/src/components/merry-tree/tree-slots";

export interface ResultChip {
  id: OrnamentId;
  count: number;
}

/**
 * 오너먼트 종류별 개수 (단 순서대로 처음 등장한 순)
 */
function countByOrnament(slots: TreeSlots): ResultChip[] {
  const counts = new Map<OrnamentId, number>();
  getPlacedOrnaments(slots).forEach(({ id }) => {
    counts.set(id, (counts.get(id) ?? 0) + 1);
  });
  return [...counts].map(([id, count]) => ({ id, count }));
}

/**
 * 결과 유형 계산
 * 1. 가장 많이 단 오너먼트의 결과 유형
 * 2. 동률이면 먼저 단 오너먼트의 결과 유형
 * 3. 4개 이상 달았는데 모두 다른 종류면 골고루(mixed)
 *    (3개를 모두 다르게 달면 규칙 2에 따라 처음 단 오너먼트 유형)
 * - 아무것도 달지 않았으면 null
 */
export function getTreeResultId(slots: TreeSlots): TreeResultId | null {
  const chips = countByOrnament(slots);
  if (chips.length === 0) return null;

  const total = chips.reduce((sum, { count }) => sum + count, 0);
  const max = Math.max(...chips.map(({ count }) => count));

  if (max === 1 && total >= 4) return "mixed";

  // chips 는 처음 단 순서이므로 첫 번째 최댓값이 먼저 단 오너먼트
  return chips.find(({ count }) => count === max)!.id;
}

/**
 * 결과 카드 칩 (종류별 1개, 많이 단 순서 / 같으면 먼저 단 순서)
 */
export function getResultChips(slots: TreeSlots): ResultChip[] {
  // Array.prototype.sort 는 안정 정렬이라 개수가 같으면 처음 단 순서 유지
  return countByOrnament(slots).sort((a, b) => b.count - a.count);
}
