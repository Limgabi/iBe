import { meongiB } from "@/src/app/fonts";
import InquiryButton from "@/src/components/common/inquiry/inquiry-button";
import { getMerryTreeButtonClassName } from "@/src/components/merry-tree/merry-tree-button";
import Pill from "@/src/components/merry-tree/pill";
import Ribbon from "@/src/components/merry-tree/ribbon";
import TreeStage from "@/src/components/merry-tree/tree-stage";
import Link from "next/link";

export default function Home() {
  return (
    <div className="relative z-10 flex min-h-screen animate-merry-fade-in flex-col items-center px-5.5 pt-6.5 pb-18">
      <Pill>iBe-Lucky · 12월 크리스마스</Pill>

      <h1
        className={`${meongiB.className} mt-3.5 select-none text-center text-[60px] font-normal leading-[0.88] text-[#D2403A]`}
      >
        Merry
        <br />
        <span className="text-[#1F5A3D]">Tree</span>
      </h1>

      <div className="mt-3.5">
        <Ribbon>아이비의 크리스마스 트리</Ribbon>
      </div>

      <TreeStage lit priority className="mt-3.5 max-w-67.5" />

      <p className="mt-5.5 text-center text-[14px] leading-[1.65] text-[#806A5E]">
        아이비가 만든 오너먼트로 트리를 꾸미면
        <br />
        오너먼트마다 담긴 <b className="text-[#D2403A]">소원</b>이 하나씩
        열려요.
        <br />
        다 꾸민 트리는 친구에게 선물할 수 있어요!
      </p>

      <Link
        href="/merry-tree/new"
        className={getMerryTreeButtonClassName({ className: "mt-7" })}
      >
        트리 꾸미러 가기
        <svg
          viewBox="0 0 16 16"
          fill="none"
          className="h-4.5 w-4.5"
          aria-hidden="true"
        >
          <path
            d="M6 3.5 10.5 8 6 12.5"
            stroke="#fff"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </Link>

      <InquiryButton />
    </div>
  );
}
