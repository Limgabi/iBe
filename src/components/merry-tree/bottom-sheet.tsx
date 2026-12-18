import { ReactNode } from "react";

interface BottomSheetProps {
  open: boolean;
  title: string;
  description?: string;
  /** 제목·설명을 시트 안 내용에서 직접 그릴 때 (제목은 접근성 이름으로만 사용) */
  hideHeader?: boolean;
  onClose: () => void;
  children: ReactNode;
}

/**
 * Merry Tree 바텀 시트
 * - 배경(dim)을 누르면 닫힘
 * - 닫힌 동안에는 inert 로 포커스·클릭을 막음
 */
export default function BottomSheet({
  open,
  title,
  description,
  hideHeader = false,
  onClose,
  children,
}: BottomSheetProps) {
  return (
    <>
      <div
        className={[
          "fixed inset-0 z-60 bg-[rgba(40,22,14,0.42)] transition-opacity duration-250",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        ].join(" ")}
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        inert={!open}
        className={[
          "fixed bottom-0 left-1/2 z-61 max-h-[92%] w-full sm:max-w-97.5 -translate-x-1/2 overflow-y-auto rounded-t-[28px] bg-white px-4.5 pt-2.5 pb-5.5",
          "transition-transform duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)]",
          open ? "translate-y-0" : "translate-y-[105%]",
        ].join(" ")}
      >
        <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-[#E7DDD3]" />
        {!hideHeader && (
          <>
            <h3 className="mb-1 text-[19px] font-extrabold tracking-[-0.03em]">
              {title}
            </h3>
            {description && (
              <p className="mb-4 text-[13px] text-[#806A5E]">{description}</p>
            )}
          </>
        )}

        {children}
      </div>
    </>
  );
}
