import { OrnamentId } from "@/src/components/merry-tree/data/ornaments";
import { SLOT_COUNT } from "@/src/components/merry-tree/data/slots";

export interface PlacedOrnament {
  id: OrnamentId;
  /** 단 순서 (클수록 나중에 단 것) */
  at: number;
  /** 사용자가 이 오너먼트에 적은 소원 */
  message: string;
}

/** 슬롯별 단 오너먼트 (길이 SLOT_COUNT, 빈 자리는 null) */
export type TreeSlots = (PlacedOrnament | null)[];

export function createEmptySlots(): TreeSlots {
  return Array.from({ length: SLOT_COUNT }, () => null);
}

/**
 * 슬롯에 오너먼트 달기 (소원 문구 포함)
 * - 빈 자리에 달거나 다른 오너먼트로 바꾸면 단 순서를 지금 시점(가장 마지막)으로 새로 잡음
 * - 같은 오너먼트의 문구만 고치면 단 순서는 그대로
 */
export function placeOrnament(
  slots: TreeSlots,
  slotIndex: number,
  id: OrnamentId,
  message: string,
): TreeSlots {
  const current = slots[slotIndex];
  if (current?.id === id && current.message === message) return slots;

  const at =
    current?.id === id
      ? current.at
      : Math.max(0, ...slots.map((slot) => slot?.at ?? 0)) + 1;

  return slots.map((slot, idx) =>
    idx === slotIndex ? { id, at, message } : slot,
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
