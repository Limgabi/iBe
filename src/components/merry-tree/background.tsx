/**
 * Merry Tree 공통 배경 장식
 * - 흐린 원(bokeh), 바닥 눈 언덕, 눈 내림
 * - 눈송이 값은 고정 시드로 만들어 서버/클라이언트 렌더 결과가 같도록 함
 */

const BOKEH = [
  { size: 140, left: -40, top: 90, color: "#FFD9C7" },
  { size: 110, right: -30, top: 40, color: "#FFE7B0" },
  { size: 90, right: 20, top: 330, color: "#F9C9C0" },
  { size: 120, left: -20, top: 460, color: "#D8EED9" },
];

const SNOW_COUNT = 30;

function createSeededRandom(seed: number) {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

const SNOWFLAKES = (() => {
  const random = createSeededRandom(1225);
  return Array.from({ length: SNOW_COUNT }, () => {
    const size = 3 + random() * 5;
    return {
      left: `${(random() * 100).toFixed(1)}%`,
      size: `${size.toFixed(1)}px`,
      duration: `${(8 + random() * 9).toFixed(1)}s`,
      delay: `${(-random() * 14).toFixed(1)}s`,
      opacity: Number((0.55 + random() * 0.45).toFixed(2)),
    };
  });
})();

export default function MerryTreeBackground() {
  return (
    <>
      <div
        className="pointer-events-none absolute inset-0 z-0"
        aria-hidden="true"
      >
        {BOKEH.map(({ size, color, ...position }, idx) => (
          <i
            key={idx}
            className="absolute rounded-full opacity-55 blur-[18px]"
            style={{
              width: size,
              height: size,
              background: color,
              ...position,
            }}
          />
        ))}
      </div>

      <svg
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-30 w-full"
        viewBox="0 0 390 120"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 62 Q70 30 150 52 T300 46 T390 56 V120 H0 Z"
          fill="#F1F4F7"
        />
        <path d="M0 82 Q90 52 190 74 T390 70 V120 H0 Z" fill="#FFFFFF" />
      </svg>

      <div
        className="pointer-events-none absolute inset-0 z-40 overflow-hidden"
        aria-hidden="true"
      >
        {SNOWFLAKES.map((flake, idx) => (
          <i
            key={idx}
            className="absolute -top-2.5 animate-merry-snow-fall rounded-full bg-white shadow-[0_0_4px_rgba(170,140,120,0.35)]"
            style={{
              left: flake.left,
              width: flake.size,
              height: flake.size,
              opacity: flake.opacity,
              animationDuration: flake.duration,
              animationDelay: flake.delay,
            }}
          />
        ))}
      </div>
    </>
  );
}
