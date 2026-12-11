import { OrnamentId } from "@/src/components/merry-tree/data/ornaments";
import { StaticImageData } from "next/image";

import ballImg from "@/src/assets/images/merry-tree/ornament-ball.png";
import bellImg from "@/src/assets/images/merry-tree/ornament-bell.png";
import candyImg from "@/src/assets/images/merry-tree/ornament-candy.png";
import giftImg from "@/src/assets/images/merry-tree/ornament-gift.png";
import gingerImg from "@/src/assets/images/merry-tree/ornament-ginger.png";
import snowImg from "@/src/assets/images/merry-tree/ornament-snow.png";
import sockImg from "@/src/assets/images/merry-tree/ornament-sock.png";
import starImg from "@/src/assets/images/merry-tree/ornament-star.png";

/** 오너먼트 이미지 (320×320 투명 PNG, 모든 곳에서 같은 이미지를 줄여 사용) */
export const ORNAMENT_IMAGES: Record<OrnamentId, StaticImageData> = {
  star: starImg,
  ball: ballImg,
  sock: sockImg,
  candy: candyImg,
  ginger: gingerImg,
  bell: bellImg,
  snow: snowImg,
  gift: giftImg,
};
