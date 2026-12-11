import { ORNAMENT_IMAGES } from "@/src/components/merry-tree/data/ornament-images";
import { OrnamentId } from "@/src/components/merry-tree/data/ornaments";
import Image from "next/image";

interface HangingOrnamentProps {
  id: OrnamentId;
  /** 흔들림 시작 시점을 자리마다 다르게 하기 위한 슬롯 순번 */
  slotIndex: number;
  /** 흔들리며 자리 잡는 애니메이션 사용 여부 */
  animated?: boolean;
  className?: string;
}

/**
 * 트리에 단 오너먼트 (위쪽 금색 실 포함)
 * - 부모(슬롯) 지름의 140%, 정사각 1:1
 */
export default function HangingOrnament({
  id,
  slotIndex,
  animated = true,
  className = "",
}: HangingOrnamentProps) {
  return (
    <span
      className={[
        "pointer-events-none relative block aspect-square w-[140%] flex-none origin-[50%_-10%] drop-shadow-[0_4px_4px_rgba(0,0,0,0.28)]",
        animated && "animate-merry-hang",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={
        animated
          ? { animationDelay: `0s, ${(0.9 + slotIndex * 0.37).toFixed(2)}s` }
          : undefined
      }
    >
      <i className="absolute left-1/2 top-[-20%] h-[34%] w-[1.5px] -translate-x-1/2 bg-[linear-gradient(#F6DE98,#D2A955)]" />
      <Image
        src={ORNAMENT_IMAGES[id]}
        alt=""
        fill
        sizes="80px"
        draggable={false}
        className="select-none object-contain"
      />
    </span>
  );
}
