'use client';

import MerryTreeButton from '@/src/components/merry-tree/merry-tree-button';
import Pill from '@/src/components/merry-tree/pill';
import GiftSheet from '@/src/components/merry-tree/result/gift-sheet';
import ResultCard from '@/src/components/merry-tree/result/result-card';
import { TreeSlots } from '@/src/components/merry-tree/tree-slots';
import { toPng } from 'html-to-image';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

const CAPTURE_WIDTH = 346;
const IMAGE_FILE_NAME = 'merry-tree-2026.png';

interface ResultStepProps {
  slots: TreeSlots;
  onRedo: () => void;
}

/** ③ 결과 카드 (꾸미기 완료) */
export default function ResultStep({ slots, onRedo }: ResultStepProps) {
  const captureCardRef = useRef<HTMLDivElement>(null);
  const [cardImageUrl, setCardImageUrl] = useState<string | null>(null);
  const [isGiftSheetOpen, setIsGiftSheetOpen] = useState(false);

  // 결과 카드를 이미지로 만들어 두고, 꾹 눌러 저장 / [이미지 저장] 에 사용
  useEffect(() => {
    let isMounted = true;

    const generateCardImage = async () => {
      if (!captureCardRef.current) return;

      try {
        await document.fonts.ready;
        await new Promise((resolve) => window.setTimeout(resolve, 200));

        const dataUrl = await toPng(captureCardRef.current, {
          cacheBust: true,
          // next/image 주소(/_next/image?url=...)는 쿼리만 다르기 때문에
          // 쿼리까지 캐시 키에 포함하지 않으면 모든 이미지가 처음 받은 이미지로 바뀜
          includeQueryParams: true,
          pixelRatio: Math.min(window.devicePixelRatio || 1, 2),
        });

        if (isMounted) setCardImageUrl(dataUrl);
      } catch (error) {
        console.error('Failed to generate merry tree card image:', error);
      }
    };

    void generateCardImage();

    return () => {
      isMounted = false;
    };
  }, [slots]);

  const handleSaveImage = async () => {
    if (!cardImageUrl) return;

    // data URL 을 바로 내려받으면 Safari 등에서 파일 이름이 「다운로드」로 바뀌므로
    // Blob URL 로 바꾸고, 문서에 붙인 링크로 내려받아야 지정한 파일 이름이 유지됨
    const blob = await (await fetch(cardImageUrl)).blob();
    const blobUrl = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = IMAGE_FILE_NAME;
    document.body.appendChild(link);
    link.click();
    link.remove();

    window.setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
  };

  return (
    <>
      <div className="relative z-10 flex min-h-screen animate-merry-fade-in flex-col items-center px-5.5 pt-6.5 pb-5">
        <Pill>STEP 2 · 꾸미기 완료</Pill>
        <h2 className="mt-3 text-center text-[22px] leading-[1.38] font-extrabold tracking-[-0.03em]">
          트리가 <em className="text-[#D2403A] not-italic">완성</em>됐어요!
        </h2>

        <div className="mt-3.5 w-full">
          {cardImageUrl ? (
            <Image
              src={cardImageUrl}
              alt="나의 2026 Merry Tree 결과 카드"
              width={CAPTURE_WIDTH * 2}
              height={CAPTURE_WIDTH * 3}
              unoptimized
              draggable={false}
              className="h-auto w-full rounded-[26px] shadow-[0_18px_40px_rgba(120,60,30,0.16),0_0_0_1px_rgba(238,223,207,0.8)]"
            />
          ) : (
            <ResultCard slots={slots} />
          )}
        </div>

        <p className="mt-3.5 text-center text-[12px] text-[#806A5E]">
          이미지를 꾹 눌러 저장해 보세요!
        </p>

        <div className="mt-3.5 flex w-full flex-col gap-2.5">
          <MerryTreeButton
            variant="green"
            block
            onClick={() => setIsGiftSheetOpen(true)}
          >
            <svg
              viewBox="0 0 18 18"
              fill="none"
              className="h-4.5 w-4.5"
              aria-hidden="true"
            >
              <rect
                x="2.5"
                y="7"
                width="13"
                height="9"
                rx="1.5"
                stroke="#fff"
                strokeWidth="1.6"
              />
              <path
                d="M1.8 4.6h14.4v2.6H1.8z"
                stroke="#fff"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path
                d="M9 4.6V16M9 4.6C7.6 2 4.8 1.9 4.8 3.6S7.5 4.6 9 4.6Zm0 0c1.4-2.6 4.2-2.7 4.2-1S10.5 4.6 9 4.6Z"
                stroke="#fff"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            </svg>
            친구에게 트리 선물하기
          </MerryTreeButton>

          <div className="flex gap-2">
            <MerryTreeButton
              variant="ghost"
              onClick={handleSaveImage}
              disabled={!cardImageUrl}
              className="flex-1 py-3.5! text-[15px]!"
            >
              이미지 저장
            </MerryTreeButton>
            <MerryTreeButton
              variant="ghost"
              onClick={onRedo}
              className="flex-1 py-3.5! text-[15px]!"
            >
              다시 꾸미기
            </MerryTreeButton>
          </div>
        </div>

        {/* 이미지 캡처용 카드 (화면 밖, 고정 폭) */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed top-0 -left-2499.75 opacity-0"
          style={{ width: CAPTURE_WIDTH }}
        >
          <div ref={captureCardRef}>
            <ResultCard slots={slots} className="shadow-none!" />
          </div>
        </div>
      </div>

      {/* 배경 눈(z-40)보다 위에 오도록 z-10 영역 밖에 둠 */}
      <GiftSheet
        open={isGiftSheetOpen}
        slots={slots}
        onClose={() => setIsGiftSheetOpen(false)}
      />
    </>
  );
}
