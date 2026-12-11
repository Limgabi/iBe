import {
  MIN_ORNAMENT_COUNT,
  SLOT_COUNT,
} from "@/src/components/merry-tree/data/slots";
import MerryTreeButton from "@/src/components/merry-tree/merry-tree-button";
import OrnamentImage from "@/src/components/merry-tree/ornament-image";
import { PlacedOrnament } from "@/src/components/merry-tree/tree-slots";

interface DecorateDockProps {
  /** 단 순서대로 정렬된 오너먼트 */
  placed: PlacedOrnament[];
  onComplete: () => void;
}

function getHelperText(count: number) {
  if (count < MIN_ORNAMENT_COUNT) {
    return `${MIN_ORNAMENT_COUNT - count}개 더 달면 완료할 수 있어요`;
  }
  if (count < SLOT_COUNT) return "더 달아도 좋고, 지금 완료해도 좋아요";
  return "트리가 가득 찼어요! 불을 켜 볼까요?";
}

/** 꾸미기 하단 카드: 진행 개수 + 미니 아이콘 + [꾸미기 완료] + 안내 문구 */
export default function DecorateDock({ placed, onComplete }: DecorateDockProps) {
  const count = placed.length;
  const isFull = count === SLOT_COUNT;

  return (
    <div className="sticky bottom-0 z-30 w-full px-4 pt-2.5 pb-4.5">
      <div className="rounded-3xl bg-white/88 px-3.5 pt-3.5 pb-3 shadow-[0_12px_30px_rgba(120,60,30,0.14),inset_0_0_0_1px_rgba(255,255,255,0.9)] backdrop-blur-[14px]">
        <div className="mx-0.5 mb-3 flex items-center justify-between">
          <span className="text-[14px] font-semibold text-[#806A5E]">
            <b className="mr-0.5 text-[20px] font-extrabold text-[#D2403A]">
              {count}
            </b>
            / {SLOT_COUNT}개 달았어요
          </span>
          <span className="flex gap-1" aria-hidden="true">
            {Array.from({ length: SLOT_COUNT }, (_, idx) => {
              const ornament = placed[idx];
              return (
                <i
                  key={idx}
                  className={[
                    "flex h-6.5 w-6.5 items-center justify-center rounded-full",
                    ornament
                      ? "bg-white shadow-[inset_0_0_0_1.5px_#F3C9C0]"
                      : "bg-[#FFF8EF] shadow-[inset_0_0_0_1.5px_#EEDFCF]",
                  ].join(" ")}
                >
                  {ornament && (
                    <OrnamentImage
                      id={ornament.id}
                      size={20}
                      className="h-5 w-5"
                    />
                  )}
                </i>
              );
            })}
          </span>
        </div>

        <MerryTreeButton
          block
          disabled={count < MIN_ORNAMENT_COUNT}
          onClick={onComplete}
          className={isFull ? "animate-merry-pulse" : ""}
        >
          꾸미기 완료
        </MerryTreeButton>

        <p className="mt-2.5 min-h-4 text-center text-[12px] text-[#806A5E]">
          {getHelperText(count)}
        </p>
      </div>
    </div>
  );
}
