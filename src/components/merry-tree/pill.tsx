import { ReactNode } from "react";

/** 화면 상단 알약 라벨 (예: STEP 1 · 트리 꾸미기) */
export default function Pill({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(210,64,58,0.18)] bg-white/75 px-3 py-1.5 text-[12px] font-bold text-[#D2403A] backdrop-blur-md">
      <span className="h-1.5 w-1.5 rounded-full bg-[#D2403A]" />
      {children}
    </span>
  );
}
