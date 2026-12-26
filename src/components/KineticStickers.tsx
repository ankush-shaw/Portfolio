"use client";

/**
 * Chunky 3D-extruded retro/tactile stickers inspired by joseadrianbuctuanon.dev
 * Tailored to Ankush Shaw's Obsidian (var(--ink)) + Vermilion (var(--acc)) + Warm Cream (var(--paper)) palette.
 * Pure inline SVG = infinite crispness, true transparency, zero emoji OS mismatches, zero extra fetches.
 */

interface StickerProps {
  className?: string;
  invert?: boolean; // true when sitting on Vermilion var(--acc) background
}

/** Helper: renders crisp extruded pixel rectangles from a 2D ASCII grid */
function PixelVoxelGrid({
  grid,
  cell = 8,
  depth = 5,
  frontFill,
  sideFill,
  outline = "var(--ink)",
  highlightFill,
  highlightCells = [],
}: {
  grid: string[];
  cell?: number;
  depth?: number;
  frontFill: string;
  sideFill: string;
  outline?: string;
  highlightFill?: string;
  highlightCells?: Array<[number, number]>;
}) {
  const filled: Array<[number, number]> = [];
  grid.forEach((row, r) => {
    for (let c = 0; c < row.length; c++) {
      if (row[c] === "#") filled.push([c, r]);
    }
  });
  const hlSet = new Set(highlightCells.map(([c, r]) => `${c},${r}`));

  return (
    <g strokeLinejoin="round">
      {/* 1. Deep shadow outline / back extrusion silhouette */}
      {filled.map(([c, r]) => (
        <rect
          key={`b-${c}-${r}`}
          x={c * cell + depth}
          y={r * cell + depth}
          width={cell + 1.5}
          height={cell + 1.5}
          rx={1.5}
          fill={outline}
          stroke={outline}
          strokeWidth={3.4}
        />
      ))}
      {/* 2. Shaded 3D extrusion side */}
      {filled.map(([c, r]) => (
        <rect
          key={`s-${c}-${r}`}
          x={c * cell + depth}
          y={r * cell + depth}
          width={cell + 0.4}
          height={cell + 0.4}
          rx={1}
          fill={sideFill}
        />
      ))}
      {/* 3. Front outer bold ink border */}
      {filled.map(([c, r]) => (
        <rect
          key={`o-${c}-${r}`}
          x={c * cell}
          y={r * cell}
          width={cell + 0.4}
          height={cell + 0.4}
          rx={1}
          fill={outline}
          stroke={outline}
          strokeWidth={3.4}
        />
      ))}
      {/* 4. Crisp front face */}
      {filled.map(([c, r]) => (
        <rect
          key={`f-${c}-${r}`}
          x={c * cell}
          y={r * cell}
          width={cell + 0.3}
          height={cell + 0.3}
          rx={0.6}
          fill={highlightFill && hlSet.has(`${c},${r}`) ? highlightFill : frontFill}
        />
      ))}
    </g>
  );
}

/** 1. HUGE Chunky 3D Pixel Cursor Arrow (nod to jab.dev) */
export function StickerCursor3D({ className = "", invert = false }: StickerProps) {
  const grid = [
    "#.........",
    "##........",
    "###.......",
    "####......",
    "#####.....",
    "######....",
    "#######...",
    "########..",
    "#####.....",
    "##.###....",
    "#...###...",
    ".....###..",
    "......##..",
  ];

  return (
    <svg
      viewBox="-8 -8 106 132"
      aria-hidden="true"
      className={`overflow-visible drop-shadow-[0_18px_22px_rgba(0,0,0,0.34)] ${className}`}
    >
      <PixelVoxelGrid
        grid={grid}
        cell={8}
        depth={6}
        frontFill={invert ? "var(--acc-warm)" : "var(--acc)"}
        sideFill={invert ? "var(--paper-2)" : "var(--acc-deep)"}
        highlightFill={invert ? "#FFFFFF" : "var(--acc-soft)"}
        highlightCells={[
          [0, 0], [0, 1], [1, 1], [1, 2], [1, 3], [2, 3], [2, 4], [2, 5],
        ]}
        outline="var(--ink)"
      />
    </svg>
  );
}

/** 2. HUGE Chunky 3D Pixel Lightning Bolt */
export function StickerLightning3D({ className = "", invert = false }: StickerProps) {
  const grid = [
    "....####",
    "...####.",
    "..####..",
    ".####...",
    "#######.",
    ".######.",
    "...####.",
    "..####..",
    "..###...",
    ".###....",
    ".##.....",
    "#.......",
  ];

  return (
    <svg
      viewBox="-8 -8 92 124"
      aria-hidden="true"
      className={`overflow-visible drop-shadow-[0_18px_24px_rgba(0,0,0,0.34)] ${className}`}
    >
      <PixelVoxelGrid
        grid={grid}
        cell={8}
        depth={6}
        frontFill={invert ? "var(--acc-warm)" : "var(--acc)"}
        sideFill={invert ? "var(--paper-2)" : "var(--acc-deep)"}
        highlightFill={invert ? "#FFFFFF" : "var(--acc-soft)"}
        highlightCells={[
          [4, 0], [5, 0], [3, 1], [2, 2], [1, 3], [0, 4], [1, 4], [2, 4],
        ]}
        outline="var(--ink)"
      />
    </svg>
  );
}

/** 3. Chunky 3D-Extruded Pixel `</>` Code Tag */
export function StickerCodeTag3D({ className = "", invert = false }: StickerProps) {
  const grid = [
    "......##.....",
    "..#...##...#.",
    ".##..##...##.",
    "##...##....##",
    ".##.##....##.",
    "..#.##...#...",
    "....#........",
  ];

  return (
    <svg
      viewBox="-8 -8 128 80"
      aria-hidden="true"
      className={`overflow-visible drop-shadow-[0_14px_22px_rgba(0,0,0,0.32)] ${className}`}
    >
      <PixelVoxelGrid
        grid={grid}
        cell={7.5}
        depth={5}
        frontFill={invert ? "var(--acc-warm)" : "var(--acc)"}
        sideFill={invert ? "var(--paper-2)" : "var(--acc-deep)"}
        highlightFill={invert ? "#FFFFFF" : "var(--acc-soft)"}
        highlightCells={[
          [6, 0], [7, 0], [2, 1], [11, 1], [1, 2], [11, 2],
        ]}
        outline="var(--ink)"
      />
    </svg>
  );
}

/** 4. Chunky Black-Outlined 3D Sparkle Sticker */
export function StickerSparkle3D({ className = "", invert = false }: StickerProps) {
  const outerFill = invert ? "var(--acc-warm)" : "var(--paper)";
  const innerFill = invert ? "var(--ink)" : "var(--acc)";
  const edgeShade = invert ? "var(--paper-2)" : "#B5ABA0";

  return (
    <svg
      viewBox="0 0 112 112"
      aria-hidden="true"
      className={`overflow-visible drop-shadow-[0_14px_20px_rgba(0,0,0,0.28)] ${className}`}
    >
      {/* 3D bottom-right offset extrusion */}
      <path
        d="M60 12 C64 42 74 52 104 56 C74 60 64 70 60 100 C56 70 46 60 16 56 C46 52 56 42 60 12 Z"
        fill="var(--ink)"
        stroke="var(--ink)"
        strokeWidth="7"
        strokeLinejoin="round"
      />
      <path
        d="M58 10 C62 40 72 50 102 54 C72 58 62 68 58 98 C54 68 44 58 14 54 C44 50 54 40 58 10 Z"
        fill={edgeShade}
      />
      {/* Main front sticker body */}
      <path
        d="M52 8 C56 38 66 48 96 52 C66 56 56 66 52 96 C48 66 38 56 8 52 C38 48 48 38 52 8 Z"
        fill={outerFill}
        stroke="var(--ink)"
        strokeWidth="6.5"
        strokeLinejoin="round"
      />
      {/* Inner faceted accent core */}
      <path
        d="M52 24 C55 41 63 49 80 52 C63 55 55 63 52 80 C49 63 41 55 24 52 C41 49 49 41 52 24 Z"
        fill={innerFill}
        stroke="var(--ink)"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      {/* Glossy top-left specular gleam */}
      <path
        d="M44 38 L50 31 L48 42 Z"
        fill="#FFFFFF"
        opacity="0.88"
      />
      {/* Tiny orbiting mini star */}
      <circle cx="88" cy="22" r="5" fill={invert ? "var(--ink)" : "var(--acc)"} stroke="var(--ink)" strokeWidth="2.5" />
    </svg>
  );
}

/** 5. Isometric 3D Retro Desktop PC Sticker (with glowing `</>` screen + blinking cursor!) */
export function StickerRetroPC3D({ className = "" }: StickerProps) {
  return (
    <svg
      viewBox="0 0 156 142"
      aria-hidden="true"
      className={`overflow-visible drop-shadow-[0_20px_24px_rgba(0,0,0,0.45)] ${className}`}
    >
      {/* Monitor body shaded side */}
      <polygon
        points="24,26 88,6 122,22 122,84 58,106 24,88"
        fill="#CFC7B9"
        stroke="var(--ink)"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      {/* Top plane */}
      <polygon
        points="24,26 88,6 122,22 58,42"
        fill="var(--paper)"
        stroke="var(--ink)"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      {/* Right side face */}
      <polygon
        points="122,22 122,84 58,106 58,42"
        fill="#DCD4C7"
        stroke="var(--ink)"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      {/* Front bezel */}
      <polygon
        points="24,26 58,42 58,106 24,88"
        fill="#EAE3D7"
        stroke="var(--ink)"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      {/* Glowing dark CRT screen on front-right angled face */}
      <polygon
        points="66,47 114,31 114,76 66,93"
        fill="#151419"
        stroke="var(--ink)"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      {/* Screen inner vermilion scan glow */}
      <polygon points="69,50 111,36 111,73 69,88" fill="#1F1918" />
      <text
        x="90"
        y="68"
        textAnchor="middle"
        fill="var(--acc)"
        fontSize="16"
        fontWeight="800"
        fontFamily="var(--font-spline-mono), monospace"
        transform="skewY(-18) translate(-11, 31)"
      >
        &lt;/&gt;
      </text>
      {/* Power LED dot */}
      <circle cx="109" cy="83" r="2.6" fill="var(--acc)" />
      {/* Vent slots */}
      <line x1="33" y1="78" x2="50" y2="87" stroke="#9B9285" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="33" y1="84" x2="50" y2="93" stroke="#9B9285" strokeWidth="2.4" strokeLinecap="round" />
      {/* Base stand */}
      <polygon
        points="42,102 96,84 114,92 60,111"
        fill="#BDB4A6"
        stroke="var(--ink)"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {/* Keyboard slab */}
      <polygon
        points="60,120 118,98 144,110 86,133"
        fill="var(--paper)"
        stroke="var(--ink)"
        strokeWidth="4.2"
        strokeLinejoin="round"
      />
      {/* Keyboard key rows */}
      <line x1="76" y1="119" x2="118" y2="103" stroke="#8C8376" strokeWidth="3.5" strokeDasharray="5 3.5" />
      <line x1="84" y1="124" x2="128" y2="107" stroke="#8C8376" strokeWidth="3.5" strokeDasharray="5 3.5" />
      <line x1="94" y1="127" x2="134" y2="111" stroke="var(--acc)" strokeWidth="3" strokeDasharray="9 4" />
    </svg>
  );
}

/** 6. Isometric 3D ESP32 Microchip Sticker (personal nod to Ankush's IoT & systems builds) */
export function StickerMicrochip3D({ className = "" }: StickerProps) {
  return (
    <svg
      viewBox="0 0 132 118"
      aria-hidden="true"
      className={`overflow-visible drop-shadow-[0_18px_22px_rgba(0,0,0,0.34)] ${className}`}
    >
      {/* Metal pins left-bottom */}
      {[0, 1, 2, 3].map((i) => (
        <g key={`pl-${i}`}>
          <line
            x1={24 + i * 11}
            y1={64 + i * 5.5}
            x2={12 + i * 11}
            y2={72 + i * 5.5}
            stroke="var(--ink)"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <line
            x1={24 + i * 11}
            y1={64 + i * 5.5}
            x2={12 + i * 11}
            y2={72 + i * 5.5}
            stroke="#EDE6DC"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>
      ))}
      {/* Metal pins right-bottom */}
      {[0, 1, 2, 3].map((i) => (
        <g key={`pr-${i}`}>
          <line
            x1={74 + i * 11}
            y1={84 - i * 5.5}
            x2={86 + i * 11}
            y2={92 - i * 5.5}
            stroke="var(--ink)"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <line
            x1={74 + i * 11}
            y1={84 - i * 5.5}
            x2={86 + i * 11}
            y2={92 - i * 5.5}
            stroke="#EDE6DC"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>
      ))}
      {/* Chip bottom thickness */}
      <polygon
        points="16,52 66,76 116,52 116,66 66,90 16,66"
        fill="#2B2730"
        stroke="var(--ink)"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      {/* Chip top face */}
      <polygon
        points="16,52 66,28 116,52 66,76"
        fill="#151319"
        stroke="var(--ink)"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      {/* Vermilion glowing inner die */}
      <polygon
        points="42,52 66,40 90,52 66,64"
        fill="var(--acc)"
        stroke="var(--acc-warm)"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Inner core dot */}
      <polygon points="58,52 66,48 74,52 66,56" fill="var(--acc-warm)" />
      {/* Pin-1 indicator */}
      <circle cx="32" cy="52" r="3" fill="var(--acc)" />
    </svg>
  );
}

/** 7. Chunky 3D Retro Coffee Mug Sticker (with curling steam — nod to Animation 2 t=11.29s) */
export function StickerCoffee3D({ className = "" }: StickerProps) {
  return (
    <svg
      viewBox="0 0 116 132"
      aria-hidden="true"
      className={`overflow-visible drop-shadow-[0_18px_22px_rgba(0,0,0,0.32)] ${className}`}
    >
      {/* Rising curly steam */}
      <path
        d="M54 44 C42 36 66 26 52 14 C46 9 50 4 56 6"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path
        d="M54 44 C42 36 66 26 52 14 C46 9 50 4 56 6"
        fill="none"
        stroke="var(--acc-warm)"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {/* Handle back */}
      <path
        d="M84 68 C104 66 108 98 84 102"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="M84 68 C104 66 108 98 84 102"
        fill="none"
        stroke="#EAE1D5"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      {/* Mug body extrusion */}
      <rect
        x="24"
        y="56"
        width="64"
        height="62"
        rx="14"
        fill="#D6C9B8"
        stroke="var(--ink)"
        strokeWidth="5"
      />
      {/* Front highlight slab */}
      <rect
        x="24"
        y="56"
        width="44"
        height="62"
        rx="12"
        fill="var(--acc-warm)"
        stroke="var(--ink)"
        strokeWidth="4.5"
      />
      {/* Subtle vermilion brand stripe */}
      <rect x="30" y="82" width="32" height="10" rx="5" fill="var(--acc)" />
      {/* Mug rim ellipse */}
      <ellipse
        cx="56"
        cy="56"
        rx="32"
        ry="11"
        fill="var(--acc-warm)"
        stroke="var(--ink)"
        strokeWidth="4.8"
      />
      {/* Espresso fill */}
      <ellipse cx="56" cy="57" rx="25" ry="7" fill="#2A1710" />
      <ellipse cx="48" cy="55.5" rx="7" ry="2" fill="#5D3728" opacity="0.7" />
    </svg>
  );
}
