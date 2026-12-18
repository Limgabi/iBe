import {
  OrnamentId,
  ORNAMENTS,
} from "@/src/components/merry-tree/data/ornaments";
import MerryTreeButton from "@/src/components/merry-tree/merry-tree-button";
import OrnamentImage from "@/src/components/merry-tree/ornament-image";
import { useEffect, useRef } from "react";

interface WishModalProps {
  open: boolean;
  /** 닫히는 동안에도 내용이 유지되도록 마지막으로 연 오너먼트를 계속 받음 */
  ornamentId: OrnamentId | null;
  /** 보낸 사람이 이 오너먼트에 적은 소원 */
  message: string;
  /** 열 때마다 큰 오너먼트가 다시 흔들리도록 바뀌는 값 */
  openKey: number;
  sender: string;
  onClose: () => void;
}

/**
 * 받는 사람 메시지 모달
 * - 큰 오너먼트(104px, 흔들리며 등장) → `{이름} · {의미}의 소원` 태그 → 메시지 → From. → [소원 간직하기]
 */
export default function WishModal({
  open,
  ornamentId,
  message,
  openKey,
  sender,
  onClose,
}: WishModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  const ornament = ornamentId ? ORNAMENTS[ornamentId] : null;

  return (
    <>
      <div
        aria-hidden="true"
        className={[
          "fixed inset-0 z-60 bg-[rgba(40,22,14,0.42)] transition-opacity duration-250",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        ].join(" ")}
      />

      <div className="pointer-events-none fixed inset-y-0 left-1/2 z-61 w-full sm:max-w-97.5 -translate-x-1/2">
        <div
          role="dialog"
          aria-modal="true"
          aria-label={ornament ? `${ornament.name}의 소원` : "소원"}
          inert={!open}
          className={[
            "absolute inset-x-5.5 top-[52%] transition-all duration-300 ease-[cubic-bezier(0.2,0.9,0.25,1.1)]",
            open
              ? "pointer-events-auto -translate-y-1/2 scale-100 opacity-100"
              : "-translate-y-[40%] scale-92 opacity-0",
          ].join(" ")}
        >
          {ornament && (
            <>
              <div className="relative z-2 mx-auto -mb-12.5 flex h-28 w-28 items-center justify-center rounded-full bg-[radial-gradient(circle_at_50%_45%,#FFF7E3_0%,#FFE9C2_55%,rgba(255,233,194,0)_72%)]">
                <span
                  key={openKey}
                  className="block origin-[50%_0] animate-merry-pop-swing drop-shadow-[0_6px_6px_rgba(0,0,0,0.25)]"
                >
                  <OrnamentImage
                    id={ornament.id}
                    size={104}
                    className="h-26 w-26"
                  />
                </span>
              </div>

              <div className="rounded-[26px] bg-white px-5.5 pt-15 pb-5 text-center shadow-[0_24px_50px_rgba(40,20,10,0.3)]">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDECE8] px-2.5 py-1 text-[12px] font-extrabold text-[#D2403A]">
                  {ornament.name} · {ornament.meaning}의 소원
                </span>
                <p className="mt-3.5 mb-1.5 text-[20px] leading-normal font-extrabold tracking-[-0.03em] break-keep">
                  {message}
                </p>
                <p className="mb-4.5 text-[12px] text-[#B3A296]">
                  From. {sender}
                </p>
                <MerryTreeButton ref={closeButtonRef} block onClick={onClose}>
                  소원 간직하기
                </MerryTreeButton>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
