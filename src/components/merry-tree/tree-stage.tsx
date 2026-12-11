import treeDimImg from "@/src/assets/images/merry-tree/tree-dim.png";
import treeLitImg from "@/src/assets/images/merry-tree/tree-lit.png";
import Image from "next/image";
import { ReactNode } from "react";

interface TreeStageProps {
  /** 불 켜짐 여부 (false → true 로 바뀌면 0.9초 동안 불이 켜짐) */
  lit?: boolean;
  className?: string;
  priority?: boolean;
  /** 트리 위에 올릴 요소 (슬롯, 오너먼트 등). 트리 영역(300:370) 기준 % 좌표로 배치 */
  children?: ReactNode;
}

/**
 * 트리 영역 (300:370)
 * - 금빛 후광 + 바닥 그림자 + tree-dim / tree-lit 이미지를 겹쳐 두고
 *   불 켜짐 시 tree-lit 투명도를 0 → 1 로 전환, 켜진 뒤에는 0.8 ↔ 1 반짝임
 */
export default function TreeStage({
  lit = false,
  className = "",
  priority = false,
  children,
}: TreeStageProps) {
  return (
    <div className={`relative aspect-300/370 w-full ${className}`}>
      <div
        className={[
          "pointer-events-none absolute -inset-x-[14%] top-[-4%] bottom-[8%] transition-opacity duration-900",
          "bg-[radial-gradient(closest-side,rgba(255,224,150,0.85),rgba(255,224,150,0))]",
          lit ? "opacity-100" : "opacity-25",
        ].join(" ")}
      />
      <div className="absolute inset-x-[24%] bottom-[2.5%] h-[5%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(110,60,30,0.3),rgba(110,60,30,0))]" />

      <Image
        src={treeDimImg}
        alt=""
        fill
        sizes="300px"
        priority={priority}
        draggable={false}
        className="pointer-events-none select-none"
      />
      <Image
        src={treeLitImg}
        alt=""
        fill
        sizes="300px"
        priority={priority}
        draggable={false}
        className={[
          "pointer-events-none select-none transition-opacity duration-900",
          lit ? "animate-merry-tree-flicker opacity-100" : "opacity-0",
        ].join(" ")}
      />

      {children}
    </div>
  );
}
