/** 트리 슬롯 개수 (= 최대로 달 수 있는 오너먼트 개수) */
export const SLOT_COUNT = 6;

/** 꾸미기 완료에 필요한 최소 오너먼트 개수 */
export const MIN_ORNAMENT_COUNT = 3;

/**
 * 슬롯 위치 (오너먼트 중심점)
 * - 트리 영역(300:370) 기준 % 좌표
 */
export const SLOT_POSITIONS: readonly { x: number; y: number }[] = [
  { x: 50.0, y: 32.7 }, // 1단 가운데
  { x: 39.7, y: 49.4 }, // 2단 왼쪽
  { x: 59.4, y: 48.7 }, // 2단 오른쪽
  { x: 35.2, y: 65.5 }, // 3단 왼쪽
  { x: 50.7, y: 63.0 }, // 3단 가운데
  { x: 65.9, y: 66.2 }, // 3단 오른쪽
];

/** 슬롯 지름 = 트리 폭의 18% */
export const SLOT_SIZE_PERCENT = 18;

/** 트리에 단 오너먼트 크기 = 슬롯 지름의 140% */
export const HANGING_ORNAMENT_SCALE = 1.4;
