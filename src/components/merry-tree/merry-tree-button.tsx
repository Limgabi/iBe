import { ButtonHTMLAttributes } from "react";

export type MerryTreeButtonVariant = "primary" | "green" | "ghost" | "kakao";

const VARIANT_CLASS_NAME: Record<MerryTreeButtonVariant, string> = {
  primary: "bg-[#D2403A] text-white disabled:bg-[#E4D9CD]",
  green: "bg-[#1F5A3D] text-white",
  ghost: "bg-white text-[#36241C] shadow-[inset_0_0_0_1.5px_#EEDFCF]",
  kakao: "bg-[#FEE500] text-[#191919]",
};

/**
 * Merry Tree 버튼 스타일
 * - 단색, 그림자·그라데이션 없는 알약 모양 (16px / 700)
 * - 누를 때 98% 크기 + 투명도 0.9
 * - Link 등 button 이 아닌 요소에도 같은 스타일을 쓰기 위해 className 으로 분리
 */
export function getMerryTreeButtonClassName({
  variant = "primary",
  block = false,
  className = "",
}: {
  variant?: MerryTreeButtonVariant;
  block?: boolean;
  className?: string;
} = {}) {
  return [
    "relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.75 text-[16px] font-bold tracking-[-0.02em] cursor-pointer",
    "transition-[transform,opacity,background-color] duration-150",
    "active:not-disabled:scale-[0.98] active:not-disabled:opacity-90 disabled:cursor-default",
    VARIANT_CLASS_NAME[variant],
    block && "w-full",
    className,
  ]
    .filter(Boolean)
    .join(" ");
}

interface MerryTreeButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: MerryTreeButtonVariant;
  block?: boolean;
}

export default function MerryTreeButton({
  variant = "primary",
  block = false,
  className,
  type = "button",
  ...props
}: MerryTreeButtonProps) {
  return (
    <button
      type={type}
      className={getMerryTreeButtonClassName({ variant, block, className })}
      {...props}
    />
  );
}
