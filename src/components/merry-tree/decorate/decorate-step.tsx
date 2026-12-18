"use client";

import { OrnamentId } from "@/src/components/merry-tree/data/ornaments";
import { SLOT_POSITIONS } from "@/src/components/merry-tree/data/slots";
import DecorateDock from "@/src/components/merry-tree/decorate/decorate-dock";
import OrnamentSheet from "@/src/components/merry-tree/decorate/ornament-sheet";
import OrnamentSlot from "@/src/components/merry-tree/decorate/ornament-slot";
import WishToast from "@/src/components/merry-tree/decorate/wish-toast";
import Pill from "@/src/components/merry-tree/pill";
import SparkleBurst from "@/src/components/merry-tree/sparkle-burst";
import TreeStage from "@/src/components/merry-tree/tree-stage";
import {
  getPlacedOrnaments,
  placeOrnament,
  removeOrnament,
  TreeSlots,
} from "@/src/components/merry-tree/tree-slots";
import { useEffect, useRef, useState } from "react";

const WISH_TOAST_MS = 2800;

interface DecorateStepProps {
  slots: TreeSlots;
  onChangeSlots: (slots: TreeSlots) => void;
  onComplete: () => void;
  /** 꾸미기 완료 후 불 켜짐 연출 중 */
  lit?: boolean;
}

/** ② 트리 꾸미기 */
export default function DecorateStep({
  slots,
  onChangeSlots,
  onComplete,
  lit = false,
}: DecorateStepProps) {
  // 시트가 닫히는 동안에도 내용이 유지되도록 고른 자리와 열림 여부를 따로 관리
  const [sheetSlotIndex, setSheetSlotIndex] = useState(0);
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  const [toast, setToast] = useState<{
    open: boolean;
    id: OrnamentId | null;
    message: string;
  }>({ open: false, id: null, message: "" });
  const toastTimerRef = useRef<number | null>(null);

  const [burst, setBurst] = useState<{ key: number; slotIndex: number } | null>(
    null,
  );

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const hideToast = () => {
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    setToast((prev) => ({ ...prev, open: false }));
  };

  const showToast = (id: OrnamentId, message: string) => {
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    setToast({ open: true, id, message });
    toastTimerRef.current = window.setTimeout(hideToast, WISH_TOAST_MS);
  };

  const handleOpenSheet = (slotIndex: number) => {
    hideToast();
    setSheetSlotIndex(slotIndex);
    setIsSheetOpen(true);
  };

  const handleSubmit = (id: OrnamentId, message: string) => {
    setIsSheetOpen(false);

    const nextSlots = placeOrnament(slots, sheetSlotIndex, id, message);
    if (nextSlots === slots) return;

    onChangeSlots(nextSlots);
    // 문구만 고쳐도 반짝이가 다시 재생되도록 매번 새 key 사용
    setBurst((prev) => ({
      key: (prev?.key ?? 0) + 1,
      slotIndex: sheetSlotIndex,
    }));
    showToast(id, message);
  };

  const handleRemove = () => {
    setIsSheetOpen(false);
    onChangeSlots(removeOrnament(slots, sheetSlotIndex));
  };

  const handleComplete = () => {
    hideToast();
    onComplete();
  };

  return (
    <>
      <div className="relative z-10 flex min-h-screen animate-merry-fade-in flex-col items-center">
        <div className="flex w-full flex-col items-center px-5.5 pt-6.5">
          {/* 불이 켜지면 같은 자리에서 제목을 불 켜짐 문구로 바꿈 (트리 위치 고정) */}
          <div className="grid w-full">
            <div
              aria-hidden={lit}
              className={[
                "col-start-1 row-start-1 flex flex-col items-center transition-opacity duration-300",
                lit ? "opacity-0" : "opacity-100",
              ].join(" ")}
            >
              <Pill>STEP 1 · 트리 꾸미기</Pill>
              <h2 className="mt-3 text-center text-[22px] leading-[1.38] font-extrabold tracking-[-0.03em]">
                빈 자리를 눌러
                <br />
                <em className="text-[#D2403A] not-italic">오너먼트</em>를 달아
                주세요
              </h2>
            </div>

            <div
              aria-live="polite"
              className={[
                "pointer-events-none col-start-1 row-start-1 flex flex-col items-center justify-center text-center transition-all delay-150 duration-500",
                lit ? "translate-y-0 opacity-100" : "translate-y-2.5 opacity-0",
              ].join(" ")}
            >
              {lit && (
                <>
                  <p className="text-[22px] leading-[1.38] font-extrabold tracking-[-0.03em] text-[#36241C]">
                    트리에 <em className="text-[#D2403A] not-italic">불</em>이
                    켜졌어요 ✨
                  </p>
                  <p className="mt-1 text-[13px] text-[#806A5E]">
                    나의 트리를 확인하는 중…
                  </p>
                </>
              )}
            </div>
          </div>

          <TreeStage lit={lit} priority className="mt-3.5 max-w-75">
            {slots.map((placed, idx) => (
              <OrnamentSlot
                key={idx}
                slotIndex={idx}
                placed={placed}
                readonly={lit}
                onClick={() => handleOpenSheet(idx)}
              />
            ))}
            {burst && (
              <SparkleBurst
                key={burst.key}
                x={SLOT_POSITIONS[burst.slotIndex].x}
                y={SLOT_POSITIONS[burst.slotIndex].y}
              />
            )}
          </TreeStage>
        </div>

        <div className="min-h-4 flex-1" />

        <div className={lit ? "invisible w-full" : "w-full"}>
          <DecorateDock
            placed={getPlacedOrnaments(slots)}
            onComplete={handleComplete}
          />
        </div>
      </div>

      {/* 배경 눈(z-40)보다 위에 오도록 z-10 영역 밖에 둠 */}
      <WishToast
        open={toast.open}
        ornamentId={toast.id}
        message={toast.message}
      />

      <OrnamentSheet
        open={isSheetOpen}
        placed={slots[sheetSlotIndex]}
        onSubmit={handleSubmit}
        onRemove={handleRemove}
        onClose={() => setIsSheetOpen(false)}
      />
    </>
  );
}
