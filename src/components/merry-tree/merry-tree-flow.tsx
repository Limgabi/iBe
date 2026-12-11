"use client";

import DecorateStep from "@/src/components/merry-tree/decorate/decorate-step";
import {
  createEmptySlots,
  TreeSlots,
} from "@/src/components/merry-tree/tree-slots";
import { useState } from "react";

/**
 * 트리 꾸미기 플로우
 * - ② 꾸미기 → (불 켜짐 연출) → ③ 결과 카드
 */
export default function MerryTreeFlow() {
  const [slots, setSlots] = useState<TreeSlots>(createEmptySlots);

  // TODO(#181): 꾸미기 완료 연출 및 결과 카드로 이동
  const handleComplete = () => {};

  return (
    <DecorateStep
      slots={slots}
      onChangeSlots={setSlots}
      onComplete={handleComplete}
    />
  );
}
