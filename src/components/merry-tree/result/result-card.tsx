import { meongiB } from '@/src/app/fonts';
import { ORNAMENTS } from '@/src/components/merry-tree/data/ornaments';
import { TREE_RESULTS } from '@/src/components/merry-tree/data/results';
import {
  getResultChips,
  getTreeResultId,
} from '@/src/components/merry-tree/get-tree-result';
import OrnamentImage from '@/src/components/merry-tree/ornament-image';
import PlacedOrnaments from '@/src/components/merry-tree/placed-ornaments';
import { createSeededRandom } from '@/src/components/merry-tree/seeded-random';
import TreeStage from '@/src/components/merry-tree/tree-stage';
import { TreeSlots } from '@/src/components/merry-tree/tree-slots';

const STARS = (() => {
  const random = createSeededRandom(2026);
  return Array.from({ length: 22 }, () => ({
    left: `${(random() * 100).toFixed(1)}%`,
    top: `${(random() * 70).toFixed(1)}%`,
    opacity: Number((0.3 + random() * 0.6).toFixed(2)),
  }));
})();

interface ResultCardProps {
  slots: TreeSlots;
  className?: string;
}

/**
 * ③ 결과 카드 (이미지 저장 범위)
 * - 윗부분: 밤하늘 + 별 + 불 켜진 트리 + 단 오너먼트
 * - 아랫부분: 결과 유형 이름 + 칩 + 메시지
 * - 이미지로 캡처하기 때문에 오너먼트 흔들림 애니메이션은 사용하지 않음
 */
export default function ResultCard({ slots, className = '' }: ResultCardProps) {
  const resultId = getTreeResultId(slots);
  if (!resultId) return null;

  const result = TREE_RESULTS[resultId];
  const chips = getResultChips(slots);

  return (
    <div
      className={`w-full rounded-[26px] bg-white p-2.5 shadow-[0_18px_40px_rgba(120,60,30,0.16),0_0_0_1px_rgba(238,223,207,0.8)] ${className}`}
    >
      <div className="relative overflow-hidden rounded-[18px] bg-[radial-gradient(120%_80%_at_50%_10%,#24503F_0%,#183B31_45%,#0E2620_100%)] px-3 pt-3.5">
        <div aria-hidden="true">
          {STARS.map((star, idx) => (
            <i
              key={idx}
              className="absolute h-0.5 w-0.5 rounded-full bg-white"
              style={star}
            />
          ))}
        </div>

        <div className="relative z-10 flex items-center justify-between text-[11px] font-bold tracking-[0.08em] text-[#F6E6B8]">
          <span
            className={`${meongiB.className} text-[15px] font-normal tracking-[0.02em]`}
          >
            Merry Tree
          </span>
          <span>2026 · iBe-Lucky</span>
        </div>

        <TreeStage lit className="relative z-10 mx-auto mt-1 -mb-1.5 max-w-47.5">
          <PlacedOrnaments slots={slots} animated={false} />
        </TreeStage>

        <svg
          className="relative z-20 -mx-3 block h-6.5 w-[calc(100%+24px)]"
          viewBox="0 0 300 26"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0 14 Q75 0 150 10 T300 8 V26 H0 Z" fill="#fff" />
        </svg>
      </div>

      <div className="px-2.5 pt-4 pb-2.5 text-center">
        <p className="text-[13px] font-semibold text-[#806A5E]">나의 2026 트리는</p>
        <p className="mt-2 mb-3 text-[26px] leading-tight font-extrabold tracking-[-0.03em] break-keep text-[#1F5A3D]">
          {result.name}
        </p>

        <div className="mb-3 flex flex-wrap justify-center gap-1.5">
          {chips.map(({ id, count }) => (
            <span
              key={id}
              className="inline-flex items-center gap-1 rounded-full bg-[#FFF8EF] py-0.75 pr-2.5 pl-1 text-[12px] font-bold shadow-[inset_0_0_0_1px_#EEDFCF]"
            >
              {/* 단 개수만큼 아이콘을 겹쳐서 표시 */}
              <span className="inline-flex">
                {Array.from({ length: count }, (_, idx) => (
                  <OrnamentImage
                    key={idx}
                    id={id}
                    size={20}
                    className={`h-5 w-5 ${idx > 0 ? '-ml-1.75' : ''}`}
                  />
                ))}
              </span>
              {ORNAMENTS[id].meaning}
            </span>
          ))}
        </div>

        <p className="rounded-[14px] bg-[linear-gradient(180deg,#FFF8EE,#FDF0E3)] px-4.5 pt-4 pb-3.5 text-[15px] leading-[1.6] font-semibold tracking-[-0.02em] break-keep">
          {result.message}
        </p>

        <p className="mt-3 text-[11px] font-semibold text-[#B3A296]">
          ibe-lucky.vercel.app
        </p>
      </div>
    </div>
  );
}
