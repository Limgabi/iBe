import {
  SLOT_POSITIONS,
  SLOT_SIZE_PERCENT,
} from "@/src/components/merry-tree/data/slots";
import HangingOrnament from "@/src/components/merry-tree/hanging-ornament";
import { TreeSlots } from "@/src/components/merry-tree/tree-slots";

interface PlacedOrnamentsProps {
  slots: TreeSlots;
  /** 흔들림 애니메이션 사용 여부 (이미지 캡처용이면 false) */
  animated?: boolean;
}

/** 트리 위에 단 오너먼트만 보여 주는 읽기 전용 레이어 (TreeStage 의 children 으로 사용) */
export default function PlacedOrnaments({
  slots,
  animated = true,
}: PlacedOrnamentsProps) {
  return slots.map((placed, idx) => {
    if (!placed) return null;
    const { x, y } = SLOT_POSITIONS[idx];

    return (
      <span
        key={idx}
        className="absolute flex aspect-square -translate-x-1/2 -translate-y-1/2 items-center justify-center"
        style={{ left: `${x}%`, top: `${y}%`, width: `${SLOT_SIZE_PERCENT}%` }}
      >
        <HangingOrnament id={placed.id} slotIndex={idx} animated={animated} />
      </span>
    );
  });
}
