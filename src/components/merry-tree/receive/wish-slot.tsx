import { ORNAMENTS } from "@/src/components/merry-tree/data/ornaments";
import {
  SLOT_POSITIONS,
  SLOT_SIZE_PERCENT,
} from "@/src/components/merry-tree/data/slots";
import HangingOrnament from "@/src/components/merry-tree/hanging-ornament";
import { PlacedOrnament } from "@/src/components/merry-tree/tree-slots";

interface WishSlotProps {
  slotIndex: number;
  placed: PlacedOrnament;
  opened: boolean;
  onClick: () => void;
}

/**
 * 받는 사람 화면의 오너먼트 버튼
 * - 안 연 오너먼트: 금색 링이 바깥으로 퍼지며 사라짐 (1.5초 반복)
 * - 연 오너먼트: 채도를 살짝 낮추고 오른쪽 위에 초록 ✓
 */
export default function WishSlot({
  slotIndex,
  placed,
  opened,
  onClick,
}: WishSlotProps) {
  const { x, y } = SLOT_POSITIONS[slotIndex];
  const { name } = ORNAMENTS[placed.id];

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`${name} 소원 ${opened ? "다시 보기" : "열어 보기"}`}
      // min-h-0: 오너먼트(140%)가 버튼 높이를 늘리지 않도록 정사각 비율 유지
      className="absolute flex aspect-square min-h-0 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-transparent"
      style={{ left: `${x}%`, top: `${y}%`, width: `${SLOT_SIZE_PERCENT}%` }}
    >
      <HangingOrnament
        id={placed.id}
        slotIndex={slotIndex}
        className={opened ? "saturate-85" : ""}
      />

      {/* 오너먼트(슬롯의 140%)에 가려지지 않도록 오너먼트 뒤에 둠 */}
      {!opened && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1.75 animate-merry-ring rounded-full border-2 border-[rgba(255,220,120,0.95)]"
        />
      )}

      {opened && (
        <span
          aria-hidden="true"
          className="absolute -top-1.5 -right-1.5 z-2 flex h-4.75 w-4.75 items-center justify-center rounded-full border-2 border-white bg-[#3E9466] shadow-[0_2px_4px_rgba(0,0,0,0.2)]"
        >
          <svg viewBox="0 0 10 10" fill="none" className="h-2.5 w-2.5">
            <path
              d="M2 5.2 4.2 7.3 8 3"
              stroke="#fff"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      )}
    </button>
  );
}
