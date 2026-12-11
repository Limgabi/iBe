import { OrnamentId } from "@/src/components/merry-tree/data/ornaments";
import { SLOT_COUNT } from "@/src/components/merry-tree/data/slots";

export interface PlacedOrnament {
  id: OrnamentId;
  /** 단 순서 (클수록 나중에 단 것) */
  at: number;
}

/** 슬롯별 단 오너먼트 (길이 SLOT_COUNT, 빈 자리는 null) */
export type TreeSlots = (PlacedOrnament | null)[];

export function createEmptySlots(): TreeSlots {
  return Array.from({ length: SLOT_COUNT }, () => null);
}

/**
 * 슬롯에 오너먼트 달기
 * - 빈 자리에 달거나 다른 오너먼트로 바꾸면 단 순서를 지금 시점(가장 마지막)으로 새로 잡음
 * - 같은 오너먼트를 다시 고르면 그대로 유지
 */
export function placeOrnament(
  slots: TreeSlots,
  slotIndex: number,
  id: OrnamentId,
): TreeSlots {
  if (slots[slotIndex]?.id === id) return slots;

  const lastAt = Math.max(0, ...slots.map((slot) => slot?.at ?? 0));
  return slots.map((slot, idx) =>
    idx === slotIndex ? { id, at: lastAt + 1 } : slot,
  );
}

/** 슬롯에서 오너먼트 떼어내기 */
export function removeOrnament(slots: TreeSlots, slotIndex: number): TreeSlots {
  return slots.map((slot, idx) => (idx === slotIndex ? null : slot));
}

/** 단 오너먼트를 단 순서대로 반환 */
export function getPlacedOrnaments(slots: TreeSlots): PlacedOrnament[] {
  return slots
    .filter((slot): slot is PlacedOrnament => slot !== null)
    .sort((a, b) => a.at - b.at);
}
