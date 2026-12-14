import { CSSProperties } from "react";

const COLORS = ["#E2453A", "#F2C14E", "#3E9466", "#FFFFFF", "#FF9F8F"];
const COUNT = 46;

export interface ConfettiPiece {
  left: number;
  delay: number;
  dx: number;
  rotate: number;
  color: string;
}

/** 컨페티 조각 생성 (이벤트 핸들러에서 호출) */
export function createConfettiPieces(): ConfettiPiece[] {
  return Array.from({ length: COUNT }, () => ({
    left: Math.random() * 100,
    delay: Math.random() * 0.7,
    dx: Math.round(Math.random() * 80 - 40),
    rotate: Math.round(Math.random() * 720 - 360),
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
  }));
}

/** 화면 전체에 떨어지는 컨페티 */
export default function Confetti({ pieces }: { pieces: ConfettiPiece[] }) {
  return (
    <div
      className="pointer-events-none fixed inset-y-0 left-1/2 z-70 w-full sm:max-w-97.5 -translate-x-1/2 overflow-hidden"
      aria-hidden="true"
    >
      {pieces.map((piece, idx) => (
        <i
          key={idx}
          className="absolute -top-3 h-3 w-2 animate-merry-confetti rounded-xs"
          style={
            {
              left: `${piece.left}%`,
              background: piece.color,
              animationDelay: `${piece.delay.toFixed(2)}s`,
              "--dx": `${piece.dx}px`,
              "--rotate": `${piece.rotate}deg`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
