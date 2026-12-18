import {
  ORNAMENTS,
  OrnamentId,
} from "@/src/components/merry-tree/data/ornaments";
import OrnamentImage from "@/src/components/merry-tree/ornament-image";

interface WishToastProps {
  open: boolean;
  ornamentId: OrnamentId | null;
  /** 사용자가 적은 소원 */
  message: string;
}

/** 오너먼트를 달 때마다 화면 위에서 내려오는 소원 카드 */
export default function WishToast({
  open,
  ornamentId,
  message,
}: WishToastProps) {
  const ornament = ornamentId ? ORNAMENTS[ornamentId] : null;

  return (
    <div className="pointer-events-none fixed top-0 left-1/2 z-50 w-full sm:max-w-97.5 -translate-x-1/2 overflow-hidden px-3.5 pt-3.5 pb-8">
      <div
        role="status"
        aria-live="polite"
        className={[
          "flex items-center gap-3 rounded-[20px] bg-white/94 px-3.5 py-3 backdrop-blur-md",
          "shadow-[0_14px_30px_rgba(90,40,20,0.2),inset_0_0_0_1px_rgba(255,255,255,0.9)]",
          "transition-transform duration-400 ease-[cubic-bezier(0.2,0.9,0.25,1.15)]",
          // 닫힘 상태에서 그림자까지 화면 밖으로 나가도록 카드 높이의 2배만큼 이동
          open ? "translate-y-0" : "-translate-y-[200%]",
        ].join(" ")}
      >
        {ornament && (
          <>
            <span className="flex h-12.5 w-12.5 flex-none items-center justify-center rounded-2xl bg-[linear-gradient(160deg,#FFF4EA,#FCE4D9)]">
              <OrnamentImage
                id={ornament.id}
                size={38}
                className="h-9.5 w-9.5 drop-shadow-[0_2px_2px_rgba(0,0,0,0.18)]"
              />
            </span>
            <div>
              <p className="text-[12px] font-extrabold text-[#D2403A]">
                {ornament.name} · {ornament.meaning}의 소원
              </p>
              <p className="mt-0.5 text-[14.5px] leading-[1.45] font-semibold tracking-[-0.02em] break-keep">
                {message}
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
