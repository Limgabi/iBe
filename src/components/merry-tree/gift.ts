import {
  isOrnamentId,
  ORNAMENTS,
  WISH_MAX_LENGTH,
} from "@/src/components/merry-tree/data/ornaments";
import { SLOT_COUNT } from "@/src/components/merry-tree/data/slots";
import {
  PlacedOrnament,
  TreeSlots,
} from "@/src/components/merry-tree/tree-slots";
import { db } from "@/src/lib/firebase";
import {
  collection,
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";

/** 선물 트리 Firestore 컬렉션 */
export const MERRY_TREE_COLLECTION = "merry-trees";

/** 보내는 사람 이름 최대 길이 */
export const SENDER_MAX_LENGTH = 10;

export interface MerryTreeGift {
  sender: string;
  /** 슬롯별 오너먼트 id · 단 순서 · 적은 소원 (6칸, 빈칸은 null) */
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
      slot ? { id: slot.id, at: slot.at, message: slot.message } : null,
    ),
    createdAt: serverTimestamp(),
  });
}

function parseSlot(value: unknown): PlacedOrnament | null | undefined {
  if (value === null) return null;
  if (typeof value !== "object") return undefined;

  const { id, at, message } = value as Record<string, unknown>;
  if (!isOrnamentId(id) || typeof at !== "number") return undefined;

  // 소원을 직접 적기 전에 만든 선물: 오너먼트 기본 소원으로 대체
  if (message === undefined) {
    return { id, at, message: ORNAMENTS[id].message };
  }

  if (
    typeof message !== "string" ||
    !message.trim() ||
    message.length > WISH_MAX_LENGTH
  ) {
    return undefined;
  }
  return { id, at, message };
}

/** 저장된 문서가 선물 트리 모양인지 확인하고 변환 (아니면 null) */
function parseGift(data: Record<string, unknown>): MerryTreeGift | null {
  const { sender, slots } = data;
  if (typeof sender !== "string" || !sender.trim()) return null;
  if (!Array.isArray(slots) || slots.length !== SLOT_COUNT) return null;

  const parsedSlots = slots.map(parseSlot);
  if (parsedSlots.some((slot) => slot === undefined)) return null;
  if (parsedSlots.every((slot) => slot === null)) return null;

  return { sender, slots: parsedSlots as TreeSlots };
}

/**
 * 선물 트리 불러오기
 * - 문서가 없거나 모양이 잘못됐으면 null
 * - 네트워크 오류 등은 그대로 throw
 */
export async function getGift(giftId: string): Promise<MerryTreeGift | null> {
  const snapshot = await getDoc(doc(db, MERRY_TREE_COLLECTION, giftId));
  if (!snapshot.exists()) return null;
  return parseGift(snapshot.data());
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
