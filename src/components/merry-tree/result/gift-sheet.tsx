"use client";

import { useToast } from "@/src/components/common/toast/toast";
import BottomSheet from "@/src/components/merry-tree/bottom-sheet";
import { TREE_RESULTS } from "@/src/components/merry-tree/data/results";
import { getTreeResultId } from "@/src/components/merry-tree/get-tree-result";
import {
  createGiftId,
  getGiftUrl,
  saveGift,
  SENDER_MAX_LENGTH,
  SHARE_THUMBNAIL_SIZE,
  SHARE_THUMBNAIL_URL,
} from "@/src/components/merry-tree/gift";
import MerryTreeButton from "@/src/components/merry-tree/merry-tree-button";
import PlacedOrnaments from "@/src/components/merry-tree/placed-ornaments";
import TreeStage from "@/src/components/merry-tree/tree-stage";
import {
  getPlacedOrnaments,
  TreeSlots,
} from "@/src/components/merry-tree/tree-slots";
import { useId, useRef, useState } from "react";

interface SavedGift {
  sender: string;
  giftId: string;
}

interface GiftSheetProps {
  open: boolean;
  slots: TreeSlots;
  onClose: () => void;
}

/** 트리 선물하기 시트: 보내는 사람 입력 → 카카오톡 공유 / 링크 복사 */
export default function GiftSheet({ open, slots, onClose }: GiftSheetProps) {
  const { showToast } = useToast();
  const inputId = useId();

  const [sender, setSender] = useState("");
  const [error, setError] = useState("");
  // 같은 이름으로 여러 번 공유하면 같은 선물 링크를 다시 사용
  const savedGiftRef = useRef<SavedGift | null>(null);

  const resultId = getTreeResultId(slots);
  const ornamentCount = getPlacedOrnaments(slots).length;

  /**
   * 선물 링크 준비
   * - 문서 id 를 먼저 만들어 바로 링크를 쓰고, 저장은 동시에 진행
   *   (저장을 기다린 뒤 공유·복사하면 브라우저가 사용자 동작이 아니라고 보고 막을 수 있음)
   */
  const prepareGift = (): SavedGift | null => {
    const trimmedSender = sender.trim();
    if (!trimmedSender) {
      setError("보내는 사람 이름을 입력해 주세요");
      return null;
    }

    if (savedGiftRef.current?.sender === trimmedSender) {
      return savedGiftRef.current;
    }

    const savedGift = { sender: trimmedSender, giftId: createGiftId() };
    savedGiftRef.current = savedGift;

    saveGift(savedGift.giftId, { sender: trimmedSender, slots }).catch(
      (saveError) => {
        console.error("Failed to save merry tree gift:", saveError);
        if (savedGiftRef.current === savedGift) savedGiftRef.current = null;
        showToast("선물을 저장하지 못했어요. 다시 시도해 주세요", 2400);
      },
    );

    return savedGift;
  };

  const handleShareKakao = () => {
    if (!window.Kakao?.isInitialized?.()) {
      showToast("카카오톡 공유를 불러오지 못했어요");
      return;
    }

    const savedGift = prepareGift();
    if (!savedGift) return;

    const giftUrl = getGiftUrl(savedGift.giftId);
    const link = { mobileWebUrl: giftUrl, webUrl: giftUrl };

    window.Kakao.Share.sendDefault({
      objectType: "feed",
      content: {
        title: "Merry Tree | 트리 선물이 도착했어요!",
        description: `${savedGift.sender}님이 크리스마스 트리를 보냈어요`,
        imageUrl: SHARE_THUMBNAIL_URL,
        imageWidth: SHARE_THUMBNAIL_SIZE.width,
        imageHeight: SHARE_THUMBNAIL_SIZE.height,
        link,
      },
      buttons: [{ title: "소원 열어 보기", link }],
    });
  };

  const handleCopyLink = async () => {
    const savedGift = prepareGift();
    if (!savedGift) return;

    try {
      await navigator.clipboard.writeText(getGiftUrl(savedGift.giftId));
      showToast("링크를 복사했어요");
    } catch {
      showToast("링크를 복사하지 못했어요");
    }
  };

  const handleClose = () => {
    setError("");
    onClose();
  };

  return (
    <BottomSheet
      open={open}
      title="트리 선물하기"
      description="받는 사람이 오너먼트를 하나씩 열어 소원을 확인해요"
      onClose={handleClose}
    >
      <div className="mb-4 flex items-center gap-3 rounded-2xl bg-[#FFF8EF] px-3 py-2.5">
        <div className="relative h-13 w-13 flex-none overflow-hidden rounded-xl bg-[linear-gradient(180deg,#183B31,#0E2620)]">
          <TreeStage lit className="absolute! inset-x-1.5 top-1 w-auto!">
            <PlacedOrnaments slots={slots} animated={false} />
          </TreeStage>
        </div>
        <div>
          <p className="text-[14px] font-extrabold">
            {resultId && TREE_RESULTS[resultId].name}
          </p>
          <p className="mt-0.5 text-[12px] text-[#806A5E]">
            오너먼트 {ornamentCount}개 · 소원 {ornamentCount}개
          </p>
        </div>
      </div>

      <div>
        <label htmlFor={inputId} className="mb-2 block text-[13px] font-bold">
          보내는 사람
        </label>
        <input
          id={inputId}
          value={sender}
          maxLength={SENDER_MAX_LENGTH}
          placeholder={`이름을 입력해 주세요 (최대 ${SENDER_MAX_LENGTH}자)`}
          aria-invalid={!!error}
          onChange={(e) => {
            setSender(e.target.value);
            if (error) setError("");
          }}
          className="w-full rounded-[14px] bg-[#FFF8EF] px-4 py-3.75 text-[15px] shadow-[inset_0_0_0_1.5px_#EEDFCF] outline-none transition-shadow duration-150 placeholder:text-[#B3A296] focus:bg-white focus:shadow-[inset_0_0_0_2px_#D2403A]"
        />
        <p className="mt-1.5 min-h-3.5 text-[12px] text-[#D2403A]">{error}</p>
      </div>

      <div className="mt-1 flex flex-col gap-2.5">
        <MerryTreeButton variant="kakao" block onClick={handleShareKakao}>
          <svg viewBox="0 0 18 18" className="h-4.5 w-4.5" aria-hidden="true">
            <path
              d="M9 2.5c-4 0-7.2 2.5-7.2 5.6 0 2 1.3 3.7 3.3 4.7l-.7 2.6c-.1.3.2.5.4.3l3.1-2.1c.4 0 .7.1 1.1.1 4 0 7.2-2.5 7.2-5.6S13 2.5 9 2.5Z"
              fill="#191919"
            />
          </svg>
          카카오톡으로 보내기
        </MerryTreeButton>
        <MerryTreeButton variant="ghost" block onClick={handleCopyLink}>
          링크 복사
        </MerryTreeButton>
      </div>
    </BottomSheet>
  );
}
