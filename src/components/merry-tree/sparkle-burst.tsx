import { CSSProperties } from 'react';

const COLORS = ['#FFD15C', '#FF8A7A', '#FFFFFF', '#9BF0BF'];
const COUNT = 10;

interface SparkleBurstProps {
  /** 트리 영역 기준 % 좌표 */
  x: number;
  y: number;
}

/**
 * 오너먼트를 달 때 그 자리에서 퍼지는 반짝이 10개
 * - 다시 재생하려면 key 를 바꿔서 새로 마운트
 */
export default function SparkleBurst({ x, y }: SparkleBurstProps) {
  return (
    <div
      className="pointer-events-none absolute z-10 h-0 w-0"
      style={{ left: `${x}%`, top: `${y}%` }}
      aria-hidden="true"
    >
      {Array.from({ length: COUNT }, (_, idx) => (
        <i
          key={idx}
          className="absolute -left-1 -top-1 h-2 w-2 animate-merry-burst rounded-xs"
          style={
            {
              '--angle': `${idx * (360 / COUNT)}deg`,
              background: COLORS[idx % COLORS.length],
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
