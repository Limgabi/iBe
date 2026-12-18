"use client";

import Confetti, {
  ConfettiPiece,
  createConfettiPieces,
} from "@/src/components/merry-tree/confetti";
import { MerryTreeGift } from "@/src/components/merry-tree/gift";
import Pill from "@/src/components/merry-tree/pill";
import ReceiveDock from "@/src/components/merry-tree/receive/receive-dock";
import WishModal from "@/src/components/merry-tree/receive/wish-modal";
import WishSlot from "@/src/components/merry-tree/receive/wish-slot";
import TreeStage from "@/src/components/merry-tree/tree-stage";
import { useCallback, useEffect, useRef, useState } from "react";

/** 컨페티가 다 떨어질 때까지 */
const CONFETTI_MS = 3400;

/**
 * ④ 받는 사람 화면
 * - 오너먼트를 눌러 소원을 하나씩 열어 봄
 * - 모두 열면 트리에 불이 켜지고 컨페티 + [나도 트리 꾸미기]
 * - 연 상태는 따로 저장하지 않아 링크를 열 때마다 처음부터 (시안 기준)
 */
export default function ReceiveStep({ gift }: { gift: MerryTreeGift }) {
  const { sender, slots } = gift;
  const total = slots.filter(Boolean).length;

  /** 연 슬롯 번호 (연 순서대로) */
  const [openedSlots, setOpenedSlots] = useState<number[]>([]);
  // 모달이 닫히는 동안에도 내용이 유지되도록 연 자리와 열림 여부를 따로 관리
  const [modalSlotIndex, setModalSlotIndex] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalOpenKey, setModalOpenKey] = useState(0);

  const [confetti, setConfetti] = useState<ConfettiPiece[] | null>(null);
  const confettiTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (confettiTimerRef.current) {
        window.clearTimeout(confettiTimerRef.current);
      }
    };
  }, []);

  const isAllOpened = openedSlots.length === total;

  const handleOpen = (slotIndex: number) => {
    setModalSlotIndex(slotIndex);
    setModalOpenKey((prev) => prev + 1);
    setIsModalOpen(true);
  };

  // 모달을 닫을 때 연 것으로 처리 (트리·진행 카드가 모달 뒤에서 미리 바뀌지 않도록)
  const handleClose = useCallback(() => {
    setIsModalOpen(false);
    if (modalSlotIndex === null || openedSlots.includes(modalSlotIndex)) return;

    const nextOpened = [...openedSlots, modalSlotIndex];
    setOpenedSlots(nextOpened);

    if (nextOpened.length === total) {
      setConfetti(createConfettiPieces());
      if (confettiTimerRef.current) {
        window.clearTimeout(confettiTimerRef.current);
      }
      confettiTimerRef.current = window.setTimeout(
        () => setConfetti(null),
        CONFETTI_MS,
      );
    }
  }, [modalSlotIndex, openedSlots, total]);

  return (
    <>
      <div className="relative z-10 flex min-h-screen animate-merry-fade-in flex-col items-center">
        <div
          className="flex w-full flex-col items-center px-5.5 pt-6.5"
          inert={isModalOpen}
        >
          <Pill>트리 선물이 도착했어요</Pill>
          <h2 className="mt-3 text-center text-[22px] leading-[1.38] font-extrabold tracking-[-0.03em] break-keep">
            <em className="text-[#D2403A] not-italic">{sender}</em>님이
            <br />
            크리스마스 트리를 보냈어요
          </h2>
          <p className="mt-1.5 text-center text-[14px] leading-[1.65] text-[#806A5E]">
            반짝이는 오너먼트를 눌러 담긴 소원을 열어 보세요
          </p>

          <TreeStage lit={isAllOpened} priority className="mt-2 max-w-75">
            {slots.map((placed, idx) =>
              placed ? (
                <WishSlot
                  key={idx}
                  slotIndex={idx}
                  placed={placed}
                  opened={openedSlots.includes(idx)}
                  onClick={() => handleOpen(idx)}
                />
              ) : null,
            )}
          </TreeStage>
        </div>

        <div className="min-h-4 flex-1" />

        <div className="w-full" inert={isModalOpen}>
          <ReceiveDock
            total={total}
            opened={openedSlots.map((idx) => slots[idx]!)}
          />
        </div>
      </div>

      {/* 배경 눈(z-40)보다 위에 오도록 z-10 영역 밖에 둠 */}
      <WishModal
        open={isModalOpen}
        ornamentId={
          modalSlotIndex === null ? null : (slots[modalSlotIndex]?.id ?? null)
        }
        message={
          modalSlotIndex === null ? "" : (slots[modalSlotIndex]?.message ?? "")
        }
        openKey={modalOpenKey}
        sender={sender}
        onClose={handleClose}
      />

      {confetti && <Confetti pieces={confetti} />}
    </>
  );
}
