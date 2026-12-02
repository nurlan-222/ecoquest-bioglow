import { cn, treeCount, treeProgress } from "@/lib/utils";
import { TREE_COST } from "@/lib/constants";

type TreeSpot = {
  x: number;
  y: number;
  s: number;
  type: "pine" | "round";
  delay: string;
};

const TREES: TreeSpot[] = [
  { x: 82, y: 312, s: 0.82, type: "pine", delay: "-0.4s" },
  { x: 145, y: 330, s: 1.08, type: "round", delay: "-1.3s" },
  { x: 225, y: 314, s: 0.74, type: "pine", delay: "-2.6s" },
  { x: 292, y: 336, s: 1.22, type: "round", delay: "-0.8s" },
  { x: 372, y: 316, s: 0.9, type: "pine", delay: "-3.2s" },
  { x: 442, y: 334, s: 1.14, type: "round", delay: "-1.9s" },
  { x: 522, y: 312, s: 0.8, type: "pine", delay: "-2.9s" },
  { x: 582, y: 332, s: 1.02, type: "round", delay: "-0.2s" },
  { x: 110, y: 356, s: 0.64, type: "round", delay: "-3.7s" },
  { x: 338, y: 362, s: 0.6, type: "pine", delay: "-1.6s" },
  { x: 496, y: 364, s: 0.66, type: "round", delay: "-2.2s" },
  { x: 206, y: 368, s: 0.56, type: "pine", delay: "-0.9s" },
];

function RoundTree() {
  return (
    <g>
      <rect x="-3.5" y="-34" width="7" height="34" rx="3" fill="#7a5636" />
      <path
        d="M0-34c-4-9-2-16 4-20"
        stroke="#7a5636"
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="-14" cy="-52" r="17" fill="#2f9e63" />
      <circle cx="13" cy="-50" r="16" fill="#38b374" />
      <circle cx="0" cy="-64" r="19" fill="#45c383" />
      <circle cx="-7" cy="-44" r="13" fill="#2c8f5b" />
      <circle cx="5" cy="-72" r="8" fill="#7bdd9f" opacity="0.55" />
    </g>
  );
}

function PineTree() {
  return (
    <g>
      <rect x="-3" y="-28" width="6" height="28" rx="2.5" fill="#6d4a2c" />
      <path d="M0-92 20-56H-20Z" fill="#1f8a58" />
      <path d="M0-76 25-36H-25Z" fill="#27a066" />
      <path d="M0-60 30-18H-30Z" fill="#2fae70" />
      <path d="M0-70 9-56H-9Z" fill="#8ce0a8" opacity="0.45" />
    </g>
  );
}

function Sapling({ progress }: { progress: number }) {
  const ratio = Math.min(1, Math.max(0.12, progress / TREE_COST));
  const scale = 0.55 + ratio * 0.75;

  return (
    <g transform="translate(320 366)">
      <g
        className="animate-sway"
        style={{ transformOrigin: "0px 0px", animationDelay: "-1.4s" }}
        transform={`scale(${scale})`}
      >
        <ellipse cx="0" cy="2" rx="26" ry="7" fill="#0a3d2d" opacity="0.12" />
        <path
          d="M0 0c0-16 1-30 4-44"
          stroke="#3f7d3a"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M3-28c-12-2-18-10-19-20 12 0 19 7 21 17"
          fill="#4ec07c"
        />
        <path
          d="M4-40c10-3 15-11 15-21-11 1-17 8-18 17"
          fill="#6fd394"
        />
        <path
          d="M3-16c-9 0-15-5-17-13 9-1 15 3 18 9"
          fill="#2f9e63"
        />
        <circle cx="4" cy="-46" r="3" fill="#b7e46a" />
      </g>
    </g>
  );
}

export function ForestScene({
  coins,
  className,
  uid = "forest",
}: {
  coins: number;
  className?: string;
  uid?: string;
}) {
  const count = treeCount(coins);
  const progress = treeProgress(coins);
  const visible = Math.min(count, TREES.length);
  const extra = Math.max(0, count - TREES.length);

  return (
    <svg
      viewBox="0 0 640 420"
      role="img"
      aria-label={`Сандық орман: ${count} ағаш өсіп шықты`}
      className={cn("h-auto w-full", className)}
    >
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e7f8ee" />
          <stop offset="55%" stopColor="#f4f9e8" />
          <stop offset="100%" stopColor="#fbfaf4" />
        </linearGradient>
        <linearGradient id={`${uid}-hill1`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#bfe6c6" />
          <stop offset="100%" stopColor="#a6dab1" />
        </linearGradient>
        <linearGradient id={`${uid}-hill2`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8fd4a4" />
          <stop offset="100%" stopColor="#74c68d" />
        </linearGradient>
        <linearGradient id={`${uid}-ground`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5fbd7c" />
          <stop offset="100%" stopColor="#3f9f63" />
        </linearGradient>
        <radialGradient id={`${uid}-sun`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffe9a8" />
          <stop offset="55%" stopColor="#f6c453" />
          <stop offset="100%" stopColor="#f6c453" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="640" height="420" fill={`url(#${uid}-sky)`} />

      <circle cx="510" cy="88" r="86" fill={`url(#${uid}-sun)`} opacity="0.9" />
      <circle cx="510" cy="88" r="34" fill="#f9d67e" />
      <g
        className="animate-spin-slow"
        style={{ transformOrigin: "510px 88px" }}
        opacity="0.5"
      >
        {Array.from({ length: 12 }).map((_, i) => (
          <rect
            key={i}
            x="508.5"
            y="32"
            width="3"
            height="12"
            rx="1.5"
            fill="#e8a72e"
            transform={`rotate(${i * 30} 510 88)`}
          />
        ))}
      </g>

      <g fill="#ffffff" opacity="0.75">
        <ellipse cx="120" cy="82" rx="44" ry="16" />
        <ellipse cx="148" cy="74" rx="30" ry="14" />
        <ellipse cx="95" cy="76" rx="24" ry="11" />
        <ellipse cx="330" cy="52" rx="34" ry="12" />
        <ellipse cx="352" cy="45" rx="22" ry="10" />
      </g>

      <g
        stroke="#0f5138"
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
        opacity="0.55"
      >
        <path d="M240 116c8-8 14-8 20 0 6-8 12-8 20 0" />
        <path d="M400 146c6-6 11-6 16 0 5-6 10-6 16 0" />
      </g>

      <path
        d="M0 268c76-42 138-38 205-8 58 26 118 24 176-6 66-34 128-32 259 16v150H0Z"
        fill={`url(#${uid}-hill1)`}
      />
      <path
        d="M0 306c86-38 160-24 228 4 56 23 112 20 166-4 72-32 148-28 246 14v100H0Z"
        fill={`url(#${uid}-hill2)`}
        opacity="0.85"
      />

      <ellipse cx="320" cy="382" rx="330" ry="58" fill={`url(#${uid}-ground)`} />
      <ellipse cx="320" cy="382" rx="330" ry="58" fill="#04231a" opacity="0.06" />

      <g opacity="0.35" fill="#ffffff">
        <circle cx="90" cy="360" r="3" />
        <circle cx="180" cy="386" r="2.5" />
        <circle cx="420" cy="392" r="2.5" />
        <circle cx="540" cy="368" r="3" />
      </g>

      {TREES.slice(0, visible).map((tree, index) => (
        <g key={index} transform={`translate(${tree.x} ${tree.y}) scale(${tree.s})`}>
          <ellipse
            cx="0"
            cy="3"
            rx={tree.type === "pine" ? 28 : 24}
            ry="6"
            fill="#04231a"
            opacity="0.13"
          />
          <g
            className="animate-sway-slow"
            style={{
              transformOrigin: "0px 0px",
              animationDelay: tree.delay,
            }}
          >
            {tree.type === "pine" ? <PineTree /> : <RoundTree />}
          </g>
        </g>
      ))}

      {count < TREES.length && <Sapling progress={progress} />}

      {extra > 0 && (
        <g>
          <rect
            x="466"
            y="252"
            width="118"
            height="38"
            rx="19"
            fill="#0a3d2d"
            opacity="0.88"
          />
          <text
            x="525"
            y="276"
            textAnchor="middle"
            fill="#dff7e8"
            fontSize="16"
            fontWeight="700"
            fontFamily="var(--font-manrope), sans-serif"
          >
            +{extra} ағаш
          </text>
        </g>
      )}

      <g fill="#b7e46a">
        <path
          className="animate-float"
          d="M166 188c10-6 18-4 22 6-10 5-18 3-22-6Z"
          opacity="0.85"
        />
        <path
          className="animate-float-slow"
          d="M420 196c9-5 16-3 20 5-9 5-16 3-20-5Z"
          opacity="0.7"
        />
        <path
          className="animate-float"
          d="M356 238c8-5 15-3 18 5-8 4-15 2-18-5Z"
          opacity="0.6"
          style={{ animationDelay: "-2.2s" }}
        />
      </g>

      <g fill="#fff8c9">
        <circle className="animate-pulse-soft" cx="260" cy="204" r="2.6" />
        <circle
          className="animate-pulse-soft"
          cx="470"
          cy="220"
          r="2.2"
          style={{ animationDelay: "-1.8s" }}
        />
        <circle
          className="animate-pulse-soft"
          cx="130"
          cy="232"
          r="2"
          style={{ animationDelay: "-3s" }}
        />
      </g>
    </svg>
  );
}

export function TreeStage({ stage }: { stage: 0 | 1 | 2 | 3 }) {
  const heights = [16, 34, 58, 86];
  const canopy = [0, 10, 18, 26];
  const h = heights[stage];
  const c = canopy[stage];

  return (
    <svg viewBox="0 0 100 120" aria-hidden="true" className="h-24 w-auto">
      <ellipse cx="50" cy="110" rx="30" ry="7" fill="#0a3d2d" opacity="0.1" />
      <path
        d={`M50 110V${110 - h}`}
        stroke="#7a5636"
        strokeWidth="5"
        strokeLinecap="round"
      />
      {stage === 0 ? (
        <>
          <path d="M50 100c-10-2-15-8-15-16 10 0 15 6 15 13Z" fill="#4ec07c" />
          <path d="M51 94c8-2 12-7 12-14-8 0-12 5-12 11Z" fill="#6fd394" />
        </>
      ) : (
        <>
          {c > 0 && (
            <>
              <circle cx={50 - c * 0.55} cy={110 - h + c * 0.4} r={c * 0.72} fill="#2f9e63" />
              <circle cx={50 + c * 0.55} cy={110 - h + c * 0.4} r={c * 0.68} fill="#38b374" />
              <circle cx="50" cy={110 - h - c * 0.15} r={c * 0.82} fill="#45c383" />
              <circle cx={50 - c * 0.2} cy={110 - h - c * 0.5} r={c * 0.32} fill="#8ce0a8" opacity="0.6" />
            </>
          )}
          <path
            d={`M50 ${108 - h}c-8-2-12-7-12-14 8 0 12 5 12 11`}
            fill="#4ec07c"
          />
          <path
            d={`M51 ${104 - h}c7-2 11-6 11-12-7 0-11 4-11 9`}
            fill="#6fd394"
          />
        </>
      )}
    </svg>
  );
}
