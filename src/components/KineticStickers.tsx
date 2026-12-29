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

/** Helper: builds one merged SVG path string from grid rects (cuts 220+ DOM nodes -> 4-5 paths!) */
function buildVoxelPath(
  cells: Array<[number, number]>,
  cell: number,
  size: number,
  offset: number
): string {
  const s = Number(size.toFixed(2));
  let d = "";
  for (let i = 0; i < cells.length; i++) {
    const x = Number((cells[i][0] * cell + offset).toFixed(2));
    const y = Number((cells[i][1] * cell + offset).toFixed(2));
    d += `M${x} ${y}h${s}v${s}h-${s}z`;
  }
  return d;
}

/** Helper: renders crisp extruded pixel geometry from a 2D ASCII grid (4-5 SVG paths total) */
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
  const hlSet = new Set(highlightCells.map(([c, r]) => `${c},${r}`));
  const baseFront: Array<[number, number]> = [];
  const hlFront: Array<[number, number]> = [];

  grid.forEach((row, r) => {
    for (let c = 0; c < row.length; c++) {
      if (row[c] === "#") {
        const pt: [number, number] = [c, r];
        filled.push(pt);
        if (highlightFill && hlSet.has(`${c},${r}`)) hlFront.push(pt);
        else baseFront.push(pt);
      }
    }
  });

  const backOutlineD = buildVoxelPath(filled, cell, cell + 1.5, depth);
  const sideFillD = buildVoxelPath(filled, cell, cell + 0.4, depth);
  const frontOutlineD = buildVoxelPath(filled, cell, cell + 0.4, 0);
  const frontBaseD = buildVoxelPath(baseFront, cell, cell + 0.3, 0);
  const frontHlD = hlFront.length > 0 ? buildVoxelPath(hlFront, cell, cell + 0.3, 0) : "";

  return (
    <g strokeLinejoin="round">
      {/* 1. Deep shadow outline / back extrusion silhouette */}
      <path d={backOutlineD} fill={outline} stroke={outline} strokeWidth={3.4} />
      {/* 2. Shaded 3D extrusion side */}
      <path d={sideFillD} fill={sideFill} />
      {/* 3. Front outer bold ink border */}
      <path d={frontOutlineD} fill={outline} stroke={outline} strokeWidth={3.4} />
      {/* 4. Crisp front face */}
      <path d={frontBaseD} fill={frontFill} />
      {/* 5. Optional specular highlight cells */}
      {frontHlD && <path d={frontHlD} fill={highlightFill} />}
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

/** 8. Chunky 3D Rocket Sticker (shipping ideas fast!) */
export function StickerRocket3D({ className = "", invert = false }: StickerProps) {
  return (
    <svg
      viewBox="0 0 116 132"
      aria-hidden="true"
      className={`overflow-visible drop-shadow-[0_18px_22px_rgba(0,0,0,0.34)] ${className}`}
    >
      <path
        d="M44 96 Q58 130 72 96 Z"
        fill={invert ? "#FF5A36" : "var(--acc)"}
        stroke="var(--ink)"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path d="M51 96 Q58 116 65 96 Z" fill={invert ? "var(--acc-warm)" : "#FFFFFF"} />
      <path
        d="M36 74 L14 96 L36 96 Z"
        fill={invert ? "var(--ink)" : "var(--acc-deep)"}
        stroke="var(--ink)"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path
        d="M80 74 L102 96 L80 96 Z"
        fill={invert ? "var(--ink)" : "var(--acc-deep)"}
        stroke="var(--ink)"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path
        d="M58 12 C80 28 84 62 80 96 L36 96 C32 62 36 28 58 12 Z"
        fill={invert ? "var(--paper-2)" : "var(--acc-warm)"}
        stroke="var(--ink)"
        strokeWidth="5.5"
        strokeLinejoin="round"
      />
      <path
        d="M58 16 C43 32 39 62 42 93 L58 93 Z"
        fill={invert ? "#FFFFFF" : "var(--paper)"}
        opacity="0.82"
      />
      <path
        d="M46 32 Q58 24 70 32 L66 19 Q58 13 50 19 Z"
        fill={invert ? "var(--ink)" : "var(--acc)"}
      />
      <circle cx="58" cy="58" r="13" fill="var(--ink)" />
      <circle cx="58" cy="58" r="8" fill={invert ? "var(--acc)" : "#38BDF8"} />
      <circle cx="55" cy="55" r="2.8" fill="#FFFFFF" opacity="0.9" />
    </svg>
  );
}

/** 9. Chunky 3D Retro Gamepad Sticker */
export function StickerGamepad3D({ className = "", invert = false }: StickerProps) {
  return (
    <svg
      viewBox="0 0 136 96"
      aria-hidden="true"
      className={`overflow-visible drop-shadow-[0_18px_22px_rgba(0,0,0,0.34)] ${className}`}
    >
      <rect
        x="16"
        y="24"
        width="108"
        height="58"
        rx="28"
        fill={invert ? "var(--paper-2)" : "var(--acc-deep)"}
        stroke="var(--ink)"
        strokeWidth="6"
      />
      <rect
        x="12"
        y="18"
        width="108"
        height="58"
        rx="28"
        fill={invert ? "var(--acc-warm)" : "var(--acc)"}
        stroke="var(--ink)"
        strokeWidth="5.5"
      />
      <rect x="34" y="34" width="10" height="26" rx="3" fill="var(--ink)" />
      <rect x="26" y="42" width="26" height="10" rx="3" fill="var(--ink)" />
      <rect x="60" y="45" width="7" height="4" rx="2" fill="var(--ink)" opacity="0.65" />
      <rect x="70" y="45" width="7" height="4" rx="2" fill="var(--ink)" opacity="0.65" />
      <circle cx="96" cy="40" r="6" fill="var(--ink)" />
      <circle cx="85" cy="52" r="6" fill="#FF5A36" stroke="var(--ink)" strokeWidth="2.5" />
      <circle cx="97" cy="53" r="2.2" fill="#FFFFFF" opacity="0.6" />
    </svg>
  );
}

/** 10. Chunky 3D Headphones Sticker (late-night coding vibe) */
export function StickerHeadphones3D({ className = "", invert = false }: StickerProps) {
  return (
    <svg
      viewBox="0 0 120 116"
      aria-hidden="true"
      className={`overflow-visible drop-shadow-[0_18px_22px_rgba(0,0,0,0.34)] ${className}`}
    >
      <path
        d="M24 64 C24 14 96 14 96 64"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="16"
        strokeLinecap="round"
      />
      <path
        d="M24 64 C24 14 96 14 96 64"
        fill="none"
        stroke={invert ? "var(--acc-warm)" : "var(--paper)"}
        strokeWidth="7"
        strokeLinecap="round"
      />
      <rect
        x="12"
        y="54"
        width="26"
        height="42"
        rx="12"
        fill={invert ? "var(--ink)" : "var(--acc)"}
        stroke="var(--ink)"
        strokeWidth="5"
      />
      <rect x="26" y="59" width="8" height="32" rx="4" fill={invert ? "var(--paper)" : "var(--ink)"} />
      <rect
        x="82"
        y="54"
        width="26"
        height="42"
        rx="12"
        fill={invert ? "var(--ink)" : "var(--acc)"}
        stroke="var(--ink)"
        strokeWidth="5"
      />
      <rect x="86" y="59" width="8" height="32" rx="4" fill={invert ? "var(--paper)" : "var(--ink)"} />
      <circle cx="20" cy="68" r="3" fill={invert ? "var(--acc)" : "#FFFFFF"} />
      <circle cx="100" cy="68" r="3" fill={invert ? "var(--acc)" : "#FFFFFF"} />
    </svg>
  );
}

/** 11. Chunky 3D Pixel Bug / Invader Sticker */
export function StickerBug3D({ className = "", invert = false }: StickerProps) {
  const grid = [
    "..#.....#..",
    "...#...#...",
    "..#######..",
    ".##.###.##.",
    "###########",
    "#.#######.#",
    "#.#.....#.#",
    "...##.##...",
  ];

  return (
    <svg
      viewBox="-8 -8 106 84"
      aria-hidden="true"
      className={`overflow-visible drop-shadow-[0_18px_22px_rgba(0,0,0,0.34)] ${className}`}
    >
      <PixelVoxelGrid
        grid={grid}
        cell={8}
        depth={5}
        frontFill={invert ? "var(--ink)" : "var(--acc)"}
        sideFill={invert ? "#2A3027" : "var(--acc-deep)"}
        highlightFill={invert ? "#3A4436" : "var(--acc-soft)"}
        highlightCells={[
          [2, 2], [3, 2], [4, 2], [5, 2], [6, 2],
        ]}
        outline="var(--ink)"
      />
    </svg>
  );
}

/** 12. Chunky 3D Starburst Sticker */
export function StickerStar3D({ className = "", invert = false }: StickerProps) {
  const path =
    "M50 4 L58 24 L76 10 L71 31 L93 27 L79 44 L98 50 L79 56 L93 73 L71 69 L76 90 L58 76 L50 96 L42 76 L24 90 L29 69 L7 73 L21 56 L2 50 L21 44 L7 27 L29 31 L24 10 L42 24 Z";
  return (
    <svg
      viewBox="-4 -4 112 112"
      aria-hidden="true"
      className={`overflow-visible drop-shadow-[0_14px_18px_rgba(0,0,0,0.3)] ${className}`}
    >
      <path d={path} transform="translate(5 6)" fill="var(--ink)" stroke="var(--ink)" strokeWidth="4" strokeLinejoin="round" />
      <path d={path} fill={invert ? "var(--acc-warm)" : "var(--acc)"} stroke="var(--ink)" strokeWidth="4.5" strokeLinejoin="round" />
    </svg>
  );
}

/** 13. Chunky 3D Mini Terminal Badge (>_ ) */
export function StickerTerminal3D({ className = "" }: StickerProps) {
  return (
    <svg
      viewBox="0 0 120 96"
      aria-hidden="true"
      className={`overflow-visible drop-shadow-[0_14px_18px_rgba(0,0,0,0.32)] ${className}`}
    >
      <rect x="14" y="18" width="96" height="68" rx="16" fill="var(--acc-deep)" stroke="var(--ink)" strokeWidth="5" />
      <rect x="8" y="12" width="96" height="68" rx="16" fill="var(--ink)" stroke="var(--ink)" strokeWidth="5" />
      <circle cx="24" cy="28" r="4" fill="#FF5A36" />
      <circle cx="37" cy="28" r="4" fill="var(--acc)" />
      <circle cx="50" cy="28" r="4" fill="#38BDF8" />
      <path d="M24 47 L38 56 L24 65" fill="none" stroke="var(--acc)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="47" y1="65" x2="68" y2="65" stroke="var(--paper)" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

/** 14. Chunky 3D Hackathon Winner Crown Sticker */
export function StickerCrown3D({ className = "" }: StickerProps) {
  return (
    <svg
      viewBox="0 0 124 96"
      aria-hidden="true"
      className={`overflow-visible drop-shadow-[0_14px_18px_rgba(0,0,0,0.3)] ${className}`}
    >
      <path
        d="M18 74 L12 30 L40 50 L62 16 L84 50 L112 30 L106 74 Z"
        transform="translate(4 5)"
        fill="var(--acc-deep)"
        stroke="var(--ink)"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path
        d="M18 74 L12 30 L40 50 L62 16 L84 50 L112 30 L106 74 Z"
        fill="var(--acc)"
        stroke="var(--ink)"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <rect x="18" y="66" width="88" height="14" rx="6" fill="var(--acc-warm)" stroke="var(--ink)" strokeWidth="4.5" />
      <circle cx="62" cy="16" r="6" fill="var(--paper)" stroke="var(--ink)" strokeWidth="4" />
      <circle cx="12" cy="30" r="5" fill="#FF5A36" stroke="var(--ink)" strokeWidth="3.5" />
      <circle cx="112" cy="30" r="5" fill="#FF5A36" stroke="var(--ink)" strokeWidth="3.5" />
    </svg>
  );
}

/** 15. Chunky 3D Pixel Heart Sticker */
export function StickerHeart3D({ className = "" }: StickerProps) {
  const grid = [
    ".##.##.",
    "#######",
    "#######",
    ".#####.",
    "..###..",
    "...#...",
  ];
  return (
    <svg
      viewBox="-8 -8 92 80"
      aria-hidden="true"
      className={`overflow-visible drop-shadow-[0_14px_18px_rgba(0,0,0,0.3)] ${className}`}
    >
      <PixelVoxelGrid
        grid={grid}
        cell={10}
        depth={5}
        frontFill="#FF5A36"
        sideFill="#C93516"
        highlightFill="#FF9B82"
        highlightCells={[[1, 1], [2, 1], [1, 2]]}
        outline="var(--ink)"
      />
    </svg>
  );
}

/** 16. Chunky 3D Ringed Planet Sticker */
export function StickerPlanet3D({ className = "" }: StickerProps) {
  return (
    <svg
      viewBox="0 0 132 100"
      aria-hidden="true"
      className={`overflow-visible drop-shadow-[0_14px_18px_rgba(0,0,0,0.3)] ${className}`}
    >
      <ellipse cx="66" cy="50" rx="56" ry="18" transform="rotate(-18 66 50)" fill="none" stroke="var(--ink)" strokeWidth="13" />
      <ellipse cx="66" cy="50" rx="56" ry="18" transform="rotate(-18 66 50)" fill="none" stroke="var(--acc)" strokeWidth="6" />
      <circle cx="66" cy="50" r="30" fill="#38BDF8" stroke="var(--ink)" strokeWidth="5.5" />
      <path d="M40 46 Q66 36 92 46" fill="none" stroke="var(--acc-warm)" strokeWidth="5" opacity="0.65" />
      <circle cx="54" cy="36" r="5" fill="#FFFFFF" opacity="0.7" />
      <path d="M16 66 Q68 88 118 35" fill="none" stroke="var(--ink)" strokeWidth="12" strokeLinecap="round" />
      <path d="M16 66 Q68 88 118 35" fill="none" stroke="var(--acc)" strokeWidth="5.5" strokeLinecap="round" />
    </svg>
  );
}

/** 17. Chunky 3D Camera Sticker */
export function StickerCamera3D({ className = "" }: StickerProps) {
  return (
    <svg
      viewBox="0 0 124 98"
      aria-hidden="true"
      className={`overflow-visible drop-shadow-[0_14px_18px_rgba(0,0,0,0.3)] ${className}`}
    >
      <rect x="40" y="10" width="38" height="16" rx="6" fill="var(--acc)" stroke="var(--ink)" strokeWidth="5" />
      <rect x="14" y="24" width="100" height="62" rx="16" fill="var(--paper-2)" stroke="var(--ink)" strokeWidth="5" />
      <rect x="8" y="20" width="100" height="62" rx="16" fill="var(--acc-warm)" stroke="var(--ink)" strokeWidth="5" />
      <circle cx="58" cy="51" r="20" fill="var(--ink)" />
      <circle cx="58" cy="51" r="12" fill="var(--acc)" />
      <circle cx="53" cy="46" r="4" fill="#FFFFFF" />
      <circle cx="92" cy="34" r="5" fill="#FF5A36" stroke="var(--ink)" strokeWidth="2.5" />
    </svg>
  );
}

/** 18. Chunky 3D Web Globe Sticker */
export function StickerGlobe3D({ className = "" }: StickerProps) {
  return (
    <svg
      viewBox="0 0 104 104"
      aria-hidden="true"
      className={`overflow-visible drop-shadow-[0_14px_18px_rgba(0,0,0,0.3)] ${className}`}
    >
      <circle cx="55" cy="55" r="40" fill="var(--acc-deep)" stroke="var(--ink)" strokeWidth="5" />
      <circle cx="50" cy="50" r="40" fill="var(--acc)" stroke="var(--ink)" strokeWidth="5" />
      <ellipse cx="50" cy="50" rx="18" ry="40" fill="none" stroke="var(--ink)" strokeWidth="4" />
      <line x1="10" y1="50" x2="90" y2="50" stroke="var(--ink)" strokeWidth="4" />
      <path d="M18 32 Q50 42 82 32" fill="none" stroke="var(--ink)" strokeWidth="3.5" />
      <path d="M18 68 Q50 58 82 68" fill="none" stroke="var(--ink)" strokeWidth="3.5" />
    </svg>
  );
}

/** 19. Chunky 3D Battery Charged Sticker */
export function StickerBattery3D({ className = "" }: StickerProps) {
  return (
    <svg
      viewBox="0 0 126 78"
      aria-hidden="true"
      className={`overflow-visible drop-shadow-[0_14px_18px_rgba(0,0,0,0.3)] ${className}`}
    >
      <rect x="108" y="25" width="12" height="28" rx="4" fill="var(--ink)" />
      <rect x="12" y="14" width="98" height="54" rx="13" fill="var(--paper-2)" stroke="var(--ink)" strokeWidth="5" />
      <rect x="8" y="10" width="98" height="54" rx="13" fill="var(--paper)" stroke="var(--ink)" strokeWidth="5" />
      <rect x="18" y="20" width="22" height="34" rx="5" fill="var(--acc)" stroke="var(--ink)" strokeWidth="3" />
      <rect x="46" y="20" width="22" height="34" rx="5" fill="var(--acc)" stroke="var(--ink)" strokeWidth="3" />
      <rect x="74" y="20" width="22" height="34" rx="5" fill="var(--acc)" stroke="var(--ink)" strokeWidth="3" />
    </svg>
  );
}
