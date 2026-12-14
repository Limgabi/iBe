import { getMerryTreeButtonClassName } from "@/src/components/merry-tree/merry-tree-button";
import OrnamentImage from "@/src/components/merry-tree/ornament-image";
import { PlacedOrnament } from "@/src/components/merry-tree/tree-slots";
import Link from "next/link";

interface ReceiveDockProps {
  /** 트리에 달린 오너먼트 수 */
  total: number;
  /** 연 순서대로 정렬된 오너먼트 */
  opened: PlacedOrnament[];
}

/** 받는 사람 하단 카드: 연 개수 + 연 순서대로 미니 아이콘 + (다 열면) [나도 트리 꾸미기] + 안내 문구 */
export default function ReceiveDock({ total, opened }: ReceiveDockProps) {
  const count = opened.length;
  const isAllOpened = count === total;

  return (
    <div className="sticky bottom-0 z-30 w-full px-4 pt-2.5 pb-4.5">
      <div className="rounded-3xl bg-white/88 px-3.5 pt-3.5 pb-3 shadow-[0_12px_30px_rgba(120,60,30,0.14),inset_0_0_0_1px_rgba(255,255,255,0.9)] backdrop-blur-[14px]">
        <div className="mx-0.5 mb-3 flex items-center justify-between">
          <span className="text-[14px] font-semibold text-[#806A5E]">
            <b className="mr-0.5 text-[20px] font-extrabold text-[#D2403A]">
              {count}
            </b>
            / {total}개 열어 봤어요
          </span>
          <span className="flex gap-1" aria-hidden="true">
            {Array.from({ length: total }, (_, idx) => {
              const ornament = opened[idx];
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

        {isAllOpened && (
          <Link
            href="/merry-tree"
            className={getMerryTreeButtonClassName({
              block: true,
              className: "animate-merry-fade-in",
            })}
          >
            나도 트리 꾸미기
          </Link>
        )}

        <p
          aria-live="polite"
          className="mt-2.5 min-h-4 text-center text-[12px] text-[#806A5E]"
        >
          {isAllOpened
            ? "모든 소원을 열어 봤어요. 트리에 불이 켜졌어요 ✨"
            : "반짝이는 오너먼트를 눌러 보세요"}
        </p>
      </div>
    </div>
  );
}
