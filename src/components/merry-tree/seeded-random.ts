/**
 * 고정 시드 난수 생성기
 * - 장식용 랜덤 배치(눈송이, 별 등)를 서버/클라이언트 렌더에서 같게 만들기 위해 사용
 */
export function createSeededRandom(seed: number) {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}
