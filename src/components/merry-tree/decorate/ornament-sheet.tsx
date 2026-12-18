"use client";

import BottomSheet from "@/src/components/merry-tree/bottom-sheet";
import {
  ORNAMENT_LIST,
  OrnamentId,
  ORNAMENTS,
  WISH_MAX_LENGTH,
} from "@/src/components/merry-tree/data/ornaments";
import MerryTreeButton from "@/src/components/merry-tree/merry-tree-button";
import OrnamentImage from "@/src/components/merry-tree/ornament-image";
import { PlacedOrnament } from "@/src/components/merry-tree/tree-slots";
import { useState } from "react";

interface OrnamentSheetProps {
  open: boolean;
  /** 지금 고른 자리에 달려 있는 오너먼트 (빈 자리면 null) */
  placed: PlacedOrnament | null;
  onSubmit: (id: OrnamentId, message: string) => void;
  onRemove: () => void;
  onClose: () => void;
}

type SheetStep = "pick" | "write";

/**
 * 오너먼트 달기 바텀 시트
 * - 빈 자리: 1단계 오너먼트 고르기 → 2단계 소원 적기
 * - 단 자리: 바로 소원 적기 (문구 수정 · 다른 오너먼트 · 떼어내기)
 */
export default function OrnamentSheet({
  open,
  placed,
  onSubmit,
  onRemove,
  onClose,
}: OrnamentSheetProps) {
  const [step, setStep] = useState<SheetStep>("pick");
  const [pickedId, setPickedId] = useState<OrnamentId | null>(null);
  const [draft, setDraft] = useState("");

  // 시트를 열 때마다 고른 자리 기준으로 처음 상태를 다시 잡음 (닫히는 동안에는 내용 유지)
  const [prevOpen, setPrevOpen] = useState(open);
  if (open !== prevOpen) {
    setPrevOpen(open);
    if (open) {
      setStep(placed ? "write" : "pick");
      setPickedId(placed?.id ?? null);
      setDraft(placed?.message ?? "");
    }
  }

  const isEditing = placed !== null;

  const handlePick = (id: OrnamentId) => {
    setPickedId(id);
    setStep("write");
  };

  const handleSubmit = () => {
    const message = draft.trim();
    if (!pickedId || !message) return;
    onSubmit(pickedId, message);
  };

  return (
    <BottomSheet
      open={open}
      title={step === "pick" ? "어떤 오너먼트를 달까요?" : "소원을 적어 주세요"}
      description="고른 오너먼트에 소원을 직접 적어 달아요"
      hideHeader={step === "write"}
      onClose={onClose}
    >
      {step === "pick" || !pickedId ? (
        <PickStep currentId={placed?.id ?? null} onPick={handlePick} />
      ) : (
        <WriteStep
          ornamentId={pickedId}
          draft={draft}
          isEditing={isEditing}
          onChangeDraft={setDraft}
          onBack={() => setStep("pick")}
          onSubmit={handleSubmit}
          onRemove={onRemove}
        />
      )}
    </BottomSheet>
  );
}

/** 1단계 · 오너먼트 고르기 (4열 × 2행) */
function PickStep({
  currentId,
  onPick,
}: {
  currentId: OrnamentId | null;
  onPick: (id: OrnamentId) => void;
}) {
  return (
    <div className="grid grid-cols-4 gap-2">
      {ORNAMENT_LIST.map(({ id, name, meaning }) => {
        const selected = id === currentId;
        return (
          <button
            key={id}
            type="button"
            onClick={() => onPick(id)}
            aria-pressed={selected}
            className={[
              "relative flex cursor-pointer flex-col items-center gap-0.75 rounded-[18px] px-0.5 pt-3 pb-2.5 text-[#36241C] transition-transform duration-100 active:scale-95",
              selected
                ? "bg-[#FFF5F2] shadow-[inset_0_0_0_2px_#D2403A]"
                : "bg-[#FFF8EF] shadow-[inset_0_0_0_1.5px_#EEDFCF]",
            ].join(" ")}
          >
            {selected && (
              <span className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#D2403A] text-[10px] font-extrabold text-white">
                ✓
              </span>
            )}
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[radial-gradient(circle_at_50%_40%,#fff,#FBEFE2)]">
              <OrnamentImage
                id={id}
                size={38}
                className="h-9.5 w-9.5 drop-shadow-[0_2px_2px_rgba(0,0,0,0.18)]"
              />
            </span>
            <span className="mt-0.75 text-[12px] font-bold">{name}</span>
            <span className="rounded-full bg-[#FDECE8] px-1.75 py-px text-[10.5px] font-bold text-[#D2403A]">
              {meaning}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/** 2단계 · 소원 적기 */
function WriteStep({
  ornamentId,
  draft,
  isEditing,
  onChangeDraft,
  onBack,
  onSubmit,
  onRemove,
}: {
  ornamentId: OrnamentId;
  draft: string;
  isEditing: boolean;
  onChangeDraft: (value: string) => void;
  onBack: () => void;
  onSubmit: () => void;
  onRemove: () => void;
}) {
  const { name, meaning, suggestions } = ORNAMENTS[ornamentId];

  return (
    <>
      <div className="mb-3.5 flex items-center gap-3">
        <span className="flex h-14 w-14 flex-none items-center justify-center rounded-full bg-[radial-gradient(circle_at_50%_40%,#fff,#FBEFE2)] shadow-[inset_0_0_0_1.5px_#EEDFCF]">
          <OrnamentImage
            id={ornamentId}
            size={44}
            className="h-11 w-11 drop-shadow-[0_2px_2px_rgba(0,0,0,0.18)]"
          />
        </span>
        <div>
          <h3 className="text-[19px] font-extrabold tracking-[-0.03em]">
            소원을 적어 주세요
          </h3>
          <span className="mt-1 inline-block rounded-full bg-[#FDECE8] px-2 py-px text-[11px] font-bold text-[#D2403A]">
            {name} · {meaning}
          </span>
        </div>
      </div>

      <div className="relative">
        <textarea
          value={draft}
          onChange={(event) => onChangeDraft(event.target.value)}
          maxLength={WISH_MAX_LENGTH}
          placeholder="이 오너먼트에 담을 소원을 적어 주세요"
          aria-label="소원"
          className="block h-23 w-full resize-none rounded-[14px] bg-[#FFF8EF] px-4 pt-3.5 pb-6.5 text-[15px] leading-normal text-[#36241C] shadow-[inset_0_0_0_1.5px_#EEDFCF] outline-none transition-shadow duration-150 placeholder:text-[#B3A296] focus:bg-white focus:shadow-[inset_0_0_0_2px_#D2403A]"
        />
        <span className="pointer-events-none absolute right-3.5 bottom-2.25 text-[11px] text-[#B3A296]">
          {draft.length}/{WISH_MAX_LENGTH}
        </span>
      </div>

      <p className="mt-3.5 mb-2 text-[12px] font-bold text-[#806A5E]">
        이런 소원은 어때요?
      </p>
      <div className="flex flex-col gap-1.5">
        {suggestions.map((suggestion) => {
          const selected = suggestion === draft;
          return (
            <button
              key={suggestion}
              type="button"
              onClick={() => onChangeDraft(suggestion)}
              aria-pressed={selected}
              className={[
                "cursor-pointer rounded-xl px-3 py-2.5 text-left text-[13px] text-[#36241C]",
                selected
                  ? "bg-[#FFF5F2] shadow-[inset_0_0_0_1.5px_#D2403A]"
                  : "bg-white shadow-[inset_0_0_0_1px_#EEDFCF]",
              ].join(" ")}
            >
              {suggestion}
            </button>
          );
        })}
      </div>

      <div className="mt-3.5 flex gap-2">
        <MerryTreeButton
          variant="ghost"
          onClick={onBack}
          className="flex-1 py-3.5! text-[15px]!"
        >
          다른 오너먼트
        </MerryTreeButton>
        <MerryTreeButton
          onClick={onSubmit}
          disabled={!draft.trim()}
          className="flex-1 py-3.5! text-[15px]!"
        >
          {isEditing ? "수정 완료" : "오너먼트 달기"}
        </MerryTreeButton>
      </div>

      {isEditing && (
        <button
          type="button"
          onClick={onRemove}
          className="mx-auto mt-3 block cursor-pointer text-[13px] text-[#806A5E] underline underline-offset-3"
        >
          이 오너먼트 떼어내기
        </button>
      )}
    </>
  );
}
