import ReceiveFlow from "@/src/components/merry-tree/receive/receive-flow";
import getThemeMetadata from "@/src/utils/get-theme-metadata";
import { Metadata } from "next";

const TITLE = "iBe - 트리 선물이 도착했어요 | Merry Tree";
const DESCRIPTION = "반짝이는 오너먼트를 눌러 담긴 소원을 열어 보세요";

const themeMetadata = getThemeMetadata({ theme: "merry-tree" });

export const metadata: Metadata = {
  ...themeMetadata,
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    ...themeMetadata.openGraph,
    title: TITLE,
    description: DESCRIPTION,
  },
  // 개인 선물 링크라 검색 결과에 노출하지 않음
  robots: { index: false, follow: false },
};

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <ReceiveFlow giftId={id} />;
}
