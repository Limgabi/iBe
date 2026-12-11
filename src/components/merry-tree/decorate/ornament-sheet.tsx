import BottomSheet from "@/src/components/merry-tree/bottom-sheet";
import {
  ORNAMENT_LIST,
  OrnamentId,
} from "@/src/components/merry-tree/data/ornaments";
import { getMerryTreeButtonClassName } from "@/src/components/merry-tree/merry-tree-button";
import OrnamentImage from "@/src/components/merry-tree/ornament-image";

interface OrnamentSheetProps {
  open: boolean;
  /** 지금 고른 자리에 달려 있는 오너먼트 (빈 자리면 null) */
  currentId: OrnamentId | null;
  onSelect: (id: OrnamentId) => void;
  onRemove: () => void;
  onClose: () => void;
}

/** 오너먼트 선택 바텀 시트 (4열 × 2행) */
export default function OrnamentSheet({
  open,
  currentId,
  onSelect,
  onRemove,
  onClose,
}: OrnamentSheetProps) {
  return (
    <BottomSheet
      open={open}
      title="어떤 오너먼트를 달까요?"
      description="오너먼트마다 담긴 소원이 달라요"
      onClose={onClose}
    >
      <div className="grid grid-cols-4 gap-2">
        {ORNAMENT_LIST.map(({ id, name, meaning }) => {
          const selected = id === currentId;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelect(id)}
              aria-pressed={selected}
              className={[
                "relative flex cursor-pointer flex-col items-center gap-0.75 rounded-[18px] px-0.5 pt-3 pb-2.5 text-[#36241C] transition-transform duration-100 active:scale-95",
                selected
                  ? "bg-[#FFF5F2] shadow-[inset_0_0_0_2px_#D2403A]"
                  : "bg-[#FFF8EF] shadow-[inset_0_0_0_1.5px_#EEDFCF]",
              ].join(" ")}
            >
              {selected && (
                <span className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#D2403A] text-[10px] font-extrabold text-white">
                  ✓
                </span>
              )}
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[radial-gradient(circle_at_50%_40%,#fff,#FBEFE2)]">
                <OrnamentImage
                  id={id}
                  size={38}
                  className="h-9.5 w-9.5 drop-shadow-[0_2px_2px_rgba(0,0,0,0.18)]"
                />
              </span>
              <span className="mt-0.75 text-[12px] font-bold">{name}</span>
              <span className="rounded-full bg-[#FDECE8] px-1.75 py-px text-[10.5px] font-bold text-[#D2403A]">
                {meaning}
              </span>
            </button>
          );
        })}
      </div>

      {currentId && (
        <div className="mt-3.5 flex">
          <button
            type="button"
            onClick={onRemove}
            className={getMerryTreeButtonClassName({
              variant: "ghost",
              block: true,
              className: "py-3.5! text-[15px]!",
            })}
          >
            이 오너먼트 떼어내기
          </button>
        </div>
      )}
    </BottomSheet>
  );
}
