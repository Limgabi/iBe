import { ORNAMENTS } from "@/src/components/merry-tree/data/ornaments";
import {
  SLOT_POSITIONS,
  SLOT_SIZE_PERCENT,
} from "@/src/components/merry-tree/data/slots";
import HangingOrnament from "@/src/components/merry-tree/hanging-ornament";
import { PlacedOrnament } from "@/src/components/merry-tree/tree-slots";

interface OrnamentSlotProps {
  slotIndex: number;
  placed: PlacedOrnament | null;
  onClick: () => void;
  /** 꾸미기 완료 후: 빈 자리는 숨기고 단 오너먼트는 누를 수 없음 */
  readonly?: boolean;
}

/**
 * 트리 위 빈 자리 / 단 오너먼트 버튼
 * - 빈 자리: 반투명 흰 원 + `+` + 위쪽 금색 실, 숨 쉬는 테두리
 * - 단 자리: 흔들리는 오너먼트 (누르면 교체·떼어내기)
 */
export default function OrnamentSlot({
  slotIndex,
  placed,
  onClick,
  readonly = false,
}: OrnamentSlotProps) {
  const { x, y } = SLOT_POSITIONS[slotIndex];

  if (readonly && !placed) return null;

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={readonly}
      aria-label={
        placed
          ? `${ORNAMENTS[placed.id].name} 오너먼트 바꾸기`
          : "빈 자리에 오너먼트 달기"
      }
      className={[
        "absolute flex aspect-square -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full disabled:cursor-default",
        placed
          ? "bg-transparent"
          : "animate-merry-slot-breathe bg-[radial-gradient(circle_at_35%_30%,rgba(255,255,255,0.55),rgba(255,255,255,0.18))] shadow-[inset_0_0_0_2px_rgba(255,241,201,0.85),0_4px_10px_rgba(0,0,0,0.12)]",
      ].join(" ")}
      style={{ left: `${x}%`, top: `${y}%`, width: `${SLOT_SIZE_PERCENT}%` }}
    >
      {placed ? (
        // 같은 자리에 다른 오너먼트를 달면 다시 흔들리며 자리 잡도록 key 지정
        <HangingOrnament
          key={`${placed.id}-${placed.at}`}
          id={placed.id}
          slotIndex={slotIndex}
        />
      ) : (
        <>
          <span className="absolute -top-2.25 left-1/2 h-2.5 w-[1.5px] -translate-x-1/2 bg-[rgba(255,241,201,0.9)]" />
          <svg
            viewBox="0 0 16 16"
            fill="none"
            className="h-[40%] w-[40%]"
            aria-hidden="true"
          >
            <path
              d="M8 3v10M3 8h10"
              stroke="#fff"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </>
      )}
    </button>
  );
}
