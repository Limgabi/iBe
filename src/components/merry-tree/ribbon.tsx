import { ReactNode } from "react";

/** 평면 리본 (단색 + 양 끝 V 홈 + 흰 점선 박음질) */
export default function Ribbon({ children }: { children: ReactNode }) {
  return (
    <div className="relative bg-[#D2403A] px-7.5 py-2 text-[13px] font-bold text-white [clip-path:polygon(0_0,100%_0,calc(100%-11px)_50%,100%_100%,0_100%,11px_50%)]">
      <span
        className="pointer-events-none absolute inset-x-3.5 inset-y-0.75 border-y-[1.5px] border-dashed border-white/55"
        aria-hidden="true"
      />
      {children}
    </div>
  );
}
