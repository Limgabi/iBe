import { TreeSlots } from "@/src/components/merry-tree/tree-slots";
import { db } from "@/src/lib/firebase";
import { collection, doc, serverTimestamp, setDoc } from "firebase/firestore";

/** 선물 트리 Firestore 컬렉션 */
export const MERRY_TREE_COLLECTION = "merry-trees";

/** 보내는 사람 이름 최대 길이 */
export const SENDER_MAX_LENGTH = 10;

export interface MerryTreeGift {
  sender: string;
  /** 슬롯별 오너먼트 id 와 단 순서 (6칸, 빈칸은 null) */
  slots: TreeSlots;
}

/**
 * 선물 문서 id 미리 만들기
 * - 네트워크 요청 없이 바로 id 를 받을 수 있어, 저장을 기다리지 않고 링크를 만들 수 있음
 */
export function createGiftId() {
  return doc(collection(db, MERRY_TREE_COLLECTION)).id;
}

/** 선물 트리 저장 */
export async function saveGift(giftId: string, gift: MerryTreeGift) {
  await setDoc(doc(db, MERRY_TREE_COLLECTION, giftId), {
    sender: gift.sender,
    slots: gift.slots.map((slot) =>
      slot ? { id: slot.id, at: slot.at } : null,
    ),
    createdAt: serverTimestamp(),
  });
}

/**
 * 서비스 주소
 * - 로컬·미리보기 배포에서 공유해도 운영 주소로 연결되도록 고정
 * - 카카오 공유 썸네일은 카카오 서버가 직접 가져가야 해서 공개 주소여야 함
 */
const SITE_URL = "https://ibe-lucky.vercel.app";

/** 받는 사람 화면 링크 */
export function getGiftUrl(giftId: string) {
  return `${SITE_URL}/merry-tree/gift/${giftId}`;
}

/** 카카오톡 공유 카드 썸네일 */
export const SHARE_THUMBNAIL_URL = `${SITE_URL}/merry-tree/share-thumbnail.png`;

/**
 * 카카오톡 공유 카드 썸네일 표시 비율
 * - 화이트데이와 같은 375:242 (원본 이미지 1500×984)
 * - 지정하지 않으면 카카오톡이 임의 비율로 잘라 보여 줄 수 있음
 */
export const SHARE_THUMBNAIL_SIZE = { width: 375, height: 242 };
