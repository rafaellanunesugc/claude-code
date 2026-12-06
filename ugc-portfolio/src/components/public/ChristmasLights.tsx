const BULB_COLORS = ["#FBF4E9", "#D4B690", "#BE9568", "#E8D6C0", "#A97A4A"];
const BULB_COUNT = 13;
const WIDTH = 1300;
const STEP = WIDTH / (BULB_COUNT - 1);
const WIRE_Y = 6;
const DIP_Y = 38;

function buildWirePath() {
  let d = `M 0 ${WIRE_Y}`;
  for (let i = 0; i < BULB_COUNT; i++) {
    const x = i * STEP;
    const prevMid = x - STEP / 2;
    d += ` Q ${prevMid} ${WIRE_Y} ${x} ${DIP_Y}`;
    const nextMid = x + STEP / 2;
    d += ` Q ${nextMid} ${WIRE_Y} ${nextMid + STEP / 2} ${WIRE_Y}`;
  }
  return d;
}

export function ChristmasLights({ className }: { className?: string }) {
  const wirePath = buildWirePath();

  return (
    <div className={className} aria-hidden="true">
      <svg
        viewBox={`0 0 ${WIDTH} 64`}
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        <path
          d={wirePath}
          fill="none"
          stroke="#3F2916"
          strokeOpacity={0.35}
          strokeWidth={1.5}
        />
        {Array.from({ length: BULB_COUNT }).map((_, i) => {
          const x = i * STEP;
          const color = BULB_COLORS[i % BULB_COLORS.length];
          const delay = (i * 0.41) % 1.6;
          const duration = 1.0 + (i % 3) * 0.3;
          return (
            <g key={i} transform={`translate(${x}, ${DIP_Y})`}>
              <line x1={0} y1={-6} x2={0} y2={0} stroke="#3F2916" strokeOpacity={0.4} strokeWidth={1.5} />
              <circle
                r={13}
                fill={color}
                className="xmas-bulb-glow"
                style={{ animationDelay: `${delay}s`, animationDuration: `${duration}s` }}
              />
              <circle
                r={6}
                fill={color}
                className="xmas-bulb"
                style={{ animationDelay: `${delay}s`, animationDuration: `${duration}s` }}
              />
            </g>
          );
        })}
      </svg>

      <style>{`
        .xmas-bulb {
          transform-origin: center;
          transform-box: fill-box;
          animation-name: xmas-twinkle;
          animation-iteration-count: infinite;
          animation-timing-function: ease-in-out;
        }
        .xmas-bulb-glow {
          transform-origin: center;
          transform-box: fill-box;
          filter: blur(3px);
          animation-name: xmas-twinkle-glow;
          animation-iteration-count: infinite;
          animation-timing-function: ease-in-out;
        }
        @keyframes xmas-twinkle {
          0%, 20% { opacity: 1; }
          50% { opacity: 0.12; }
          80%, 100% { opacity: 1; }
        }
        @keyframes xmas-twinkle-glow {
          0%, 20% { opacity: 0.55; transform: scale(1); }
          50% { opacity: 0.08; transform: scale(0.7); }
          80%, 100% { opacity: 0.55; transform: scale(1); }
        }
        @media (prefers-reduced-motion: reduce) {
          .xmas-bulb, .xmas-bulb-glow {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}
