import { ORNAMENT_IMAGES } from "@/src/components/merry-tree/data/ornament-images";
import { OrnamentId } from "@/src/components/merry-tree/data/ornaments";
import Image from "next/image";

interface OrnamentImageProps {
  id: OrnamentId;
  /** 표시 크기(px). next/image 해상도 선택에 사용 */
  size: number;
  className?: string;
}

/** 오너먼트 이미지 (정사각 1:1) */
export default function OrnamentImage({
  id,
  size,
  className = "",
}: OrnamentImageProps) {
  return (
    <Image
      src={ORNAMENT_IMAGES[id]}
      alt=""
      width={size}
      height={size}
      draggable={false}
      className={`block aspect-square select-none object-contain ${className}`}
    />
  );
}
