"use client";

import Confetti, {
  ConfettiPiece,
  createConfettiPieces,
} from "@/src/components/merry-tree/confetti";
import DecorateStep from "@/src/components/merry-tree/decorate/decorate-step";
import ResultStep from "@/src/components/merry-tree/result/result-step";
import {
  createEmptySlots,
  TreeSlots,
} from "@/src/components/merry-tree/tree-slots";
import { useEffect, useRef, useState } from "react";

/** 불이 켜진 뒤 결과 화면으로 넘어가기까지 */
const LIGHT_UP_MS = 2100;
/** 컨페티가 다 떨어질 때까지 */
const CONFETTI_MS = 3400;

type FlowStep = "decorate" | "lighting" | "result";

/**
 * 트리 꾸미기 플로우
 * - ② 꾸미기 → (불 켜짐 연출 2.1초) → ③ 결과 카드
 */
export default function MerryTreeFlow() {
  const [slots, setSlots] = useState<TreeSlots>(createEmptySlots);
  const [step, setStep] = useState<FlowStep>("decorate");
  const [confetti, setConfetti] = useState<ConfettiPiece[] | null>(null);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, []);

  const handleComplete = () => {
    setStep("lighting");
    setConfetti(createConfettiPieces());

    timersRef.current.push(
      window.setTimeout(() => {
        setStep("result");
        window.scrollTo({ top: 0 });
      }, LIGHT_UP_MS),
      window.setTimeout(() => setConfetti(null), CONFETTI_MS),
    );
  };

  const handleRedo = () => {
    setSlots(createEmptySlots());
    setStep("decorate");
    window.scrollTo({ top: 0 });
  };

  // TODO(#182): 선물 시트 열기
  const handleGift = () => {};

  return (
    <>
      {step === "result" ? (
        <ResultStep slots={slots} onGift={handleGift} onRedo={handleRedo} />
      ) : (
        <DecorateStep
          slots={slots}
          onChangeSlots={setSlots}
          onComplete={handleComplete}
          lit={step === "lighting"}
        />
      )}

      {confetti && <Confetti pieces={confetti} />}
    </>
  );
}
