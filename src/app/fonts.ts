import { Jua } from "next/font/google";
import localFont from "next/font/local";

export const pretendard = localFont({
  src: "../assets/fonts/PretendardVariable.woff2",
  display: "swap",
});

export const meongiB = localFont({
  src: "../assets/fonts/Cafe24Meongi-B-v1.0.woff2",
  display: "swap",
});

/**
 * 멍이체 B 파일에 한글 글리프가 없어, 멍이체 B 타이틀 스타일의 한글 문구에 사용
 * (Merry Tree 시안과 동일한 대체 폰트)
 */
export const jua = Jua({
  weight: "400",
  display: "swap",
  preload: false,
});
