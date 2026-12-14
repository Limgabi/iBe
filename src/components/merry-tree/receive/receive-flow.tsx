"use client";

import LoadingDots from "@/src/components/common/loading/loading-dots";
import { getGift, MerryTreeGift } from "@/src/components/merry-tree/gift";
import MerryTreeButton, {
  getMerryTreeButtonClassName,
} from "@/src/components/merry-tree/merry-tree-button";
import ReceiveStep from "@/src/components/merry-tree/receive/receive-step";
import Link from "next/link";
import { ReactNode, useEffect, useState } from "react";

type LoadState =
  | { status: "loading" }
  | { status: "loaded"; gift: MerryTreeGift }
  | { status: "not-found" }
  | { status: "error" };

function StatusView({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <div className="relative z-10 flex min-h-screen animate-merry-fade-in flex-col items-center justify-center px-5.5 pb-18 text-center">
      <p className="text-[20px] font-extrabold tracking-[-0.03em] text-[#36241C]">
        {title}
      </p>
      {description && (
        <p className="mt-2 text-[14px] leading-[1.65] text-[#806A5E]">
          {description}
        </p>
      )}
      {children}
    </div>
  );
}

/** 선물 링크로 들어온 받는 사람 화면: 선물 트리를 불러와 ④ 화면을 보여 줌 */
export default function ReceiveFlow({ giftId }: { giftId: string }) {
  const [state, setState] = useState<LoadState>({ status: "loading" });
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let ignore = false;

    getGift(giftId)
      .then((gift) => {
        if (ignore) return;
        setState(gift ? { status: "loaded", gift } : { status: "not-found" });
      })
      .catch((error) => {
        if (ignore) return;
        console.error("Failed to fetch merry tree gift:", error);
        setState({ status: "error" });
      });

    return () => {
      ignore = true;
    };
  }, [giftId, retryCount]);

  const handleRetry = () => {
    setState({ status: "loading" });
    setRetryCount((prev) => prev + 1);
  };

  if (state.status === "loading") {
    return (
      <StatusView title="트리 선물을 가져오는 중">
        <span className="mt-5">
          <LoadingDots background="#D2403A" />
        </span>
      </StatusView>
    );
  }

  if (state.status === "not-found") {
    return (
      <StatusView
        title="트리 선물을 찾을 수 없어요"
        description="링크가 올바른지 한 번 더 확인해 주세요"
      >
        <Link
          href="/merry-tree"
          className={getMerryTreeButtonClassName({ className: "mt-7" })}
        >
          나도 트리 꾸미기
        </Link>
      </StatusView>
    );
  }

  if (state.status === "error") {
    return (
      <StatusView
        title="트리 선물을 불러오지 못했어요"
        description="잠시 후 다시 시도해 주세요"
      >
        <MerryTreeButton className="mt-7" onClick={handleRetry}>
          다시 시도
        </MerryTreeButton>
      </StatusView>
    );
  }

  return <ReceiveStep gift={state.gift} />;
}
