"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { Download, Eraser, Pencil, Sparkles, Stamp, Undo2 } from "lucide-react";
import { toast } from "sonner";
import { GooglyEyes } from "./GooglyEyes";

const BRUSH_COLORS = [
  { id: "lime", label: "Acid Lime", hex: "#b8f21d", glow: "rgba(184,242,29,0.55)" },
  { id: "neon", label: "Hot Lime", hex: "#d8ff5a", glow: "rgba(216,255,90,0.58)" },
  { id: "paper", label: "Paper White", hex: "#f4f6f0", glow: "rgba(244,246,240,0.38)" },
  { id: "coral", label: "Coral Pop", hex: "#ff5a36", glow: "rgba(255,90,54,0.48)" },
  { id: "sky", label: "Cyan Spark", hex: "#38bdf8", glow: "rgba(56,189,248,0.48)" },
];

const BRUSH_SIZES = [
  { id: "sm", label: "S", width: 4 },
  { id: "md", label: "M", width: 9 },
  { id: "lg", label: "L", width: 17 },
];

type StampId =
  | "star"
  | "sparkle"
  | "bolt"
  | "cursor"
  | "target"
  | "chip"
  | "rocket"
  | "gamepad"
  | "coffee"
  | "code"
  | "bug";

const STAMPS: Array<{ id: StampId; label: string; color: string }> = [
  { id: "star", label: "Starburst", color: "#b8f21d" },
  { id: "sparkle", label: "Sparkle", color: "#f4f6f0" },
  { id: "bolt", label: "Bolt", color: "#d8ff5a" },
  { id: "cursor", label: "Cursor", color: "#b8f21d" },
  { id: "target", label: "Crosshair", color: "#ff5a36" },
  { id: "chip", label: "Chip", color: "#38bdf8" },
  { id: "rocket", label: "Rocket", color: "#b8f21d" },
  { id: "gamepad", label: "Gamepad", color: "#d8ff5a" },
  { id: "coffee", label: "Coffee", color: "#f4f6f0" },
  { id: "code", label: "</>", color: "#b8f21d" },
  { id: "bug", label: "Bug", color: "#ff5a36" },
];

type ActionItem =
  | {
      kind: "stroke";
      color: string;
      glow: string;
      width: number;
      points: Array<{ x: number; y: number }>; // normalized 0..1 coords!
    }
  | {
      kind: "stamp";
      stampId: StampId;
      color: string;
      x: number; // normalized 0..1
      y: number; // normalized 0..1
      scale: number;
      rot: number;
    };

function drawStampShape(
  ctx: CanvasRenderingContext2D,
  stampId: StampId,
  color: string,
  sizePx: number
) {
  const s = sizePx;
  ctx.save();
  ctx.lineJoin = "round";
  ctx.lineCap = "round";

  // Bold chunky drop extrusion for retro sticker look
  const drawPath = () => {
    ctx.beginPath();
    switch (stampId) {
      case "star": {
        const pts = 12;
        for (let i = 0; i < pts * 2; i++) {
          const r = i % 2 === 0 ? s * 0.52 : s * 0.27;
          const a = (i * Math.PI) / pts - Math.PI / 2;
          const x = Math.cos(a) * r;
          const y = Math.sin(a) * r;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        break;
      }
      case "sparkle": {
        ctx.moveTo(0, -s * 0.52);
        ctx.quadraticCurveTo(s * 0.09, -s * 0.09, s * 0.52, 0);
        ctx.quadraticCurveTo(s * 0.09, s * 0.09, 0, s * 0.52);
        ctx.quadraticCurveTo(-s * 0.09, s * 0.09, -s * 0.52, 0);
        ctx.quadraticCurveTo(-s * 0.09, -s * 0.09, 0, -s * 0.52);
        ctx.closePath();
        break;
      }
      case "bolt": {
        ctx.moveTo(s * 0.1, -s * 0.52);
        ctx.lineTo(-s * 0.34, s * 0.05);
        ctx.lineTo(s * 0.02, s * 0.05);
        ctx.lineTo(-s * 0.14, s * 0.54);
        ctx.lineTo(s * 0.34, -s * 0.06);
        ctx.lineTo(-s * 0.02, -s * 0.06);
        ctx.closePath();
        break;
      }
      case "cursor": {
        ctx.moveTo(-s * 0.24, -s * 0.48);
        ctx.lineTo(-s * 0.24, s * 0.42);
        ctx.lineTo(0, s * 0.22);
        ctx.lineTo(s * 0.16, s * 0.52);
        ctx.lineTo(s * 0.32, s * 0.44);
        ctx.lineTo(s * 0.16, s * 0.15);
        ctx.lineTo(s * 0.42, s * 0.12);
        ctx.closePath();
        break;
      }
      case "target": {
        ctx.arc(0, 0, s * 0.44, 0, Math.PI * 2);
        break;
      }
      case "chip": {
        ctx.roundRect(-s * 0.34, -s * 0.34, s * 0.68, s * 0.68, s * 0.12);
        break;
      }
      case "rocket": {
        ctx.moveTo(0, -s * 0.54);
        ctx.quadraticCurveTo(s * 0.32, -s * 0.16, s * 0.24, s * 0.36);
        ctx.lineTo(s * 0.4, s * 0.48);
        ctx.lineTo(s * 0.14, s * 0.44);
        ctx.lineTo(0, s * 0.58);
        ctx.lineTo(-s * 0.14, s * 0.44);
        ctx.lineTo(-s * 0.4, s * 0.48);
        ctx.lineTo(-s * 0.24, s * 0.36);
        ctx.quadraticCurveTo(-s * 0.32, -s * 0.16, 0, -s * 0.54);
        ctx.closePath();
        break;
      }
      case "gamepad": {
        ctx.roundRect(-s * 0.52, -s * 0.28, s * 1.04, s * 0.56, s * 0.26);
        break;
      }
      case "coffee": {
        ctx.roundRect(-s * 0.34, -s * 0.28, s * 0.62, s * 0.66, s * 0.12);
        break;
      }
      case "code": {
        ctx.roundRect(-s * 0.52, -s * 0.3, s * 1.04, s * 0.6, s * 0.26);
        break;
      }
      case "bug": {
        ctx.ellipse(0, 0, s * 0.42, s * 0.32, 0, 0, Math.PI * 2);
        break;
      }
    }
  };

  // Back shadow extrusion
  ctx.save();
  ctx.translate(4, 5);
  drawPath();
  ctx.fillStyle = "rgba(0,0,0,0.6)";
  ctx.fill();
  ctx.restore();

  // Outer crisp stroke + vivid fill
  drawPath();
  ctx.shadowColor = color;
  ctx.shadowBlur = 16;
  ctx.fillStyle = color;
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.lineWidth = Math.max(2.5, s * 0.06);
  ctx.strokeStyle = "#0f120e";
  ctx.stroke();

  // Extra inner detail lines for crosshair & chip
  if (stampId === "target") {
    ctx.strokeStyle = "#0f120e";
    ctx.lineWidth = Math.max(3, s * 0.1);
    ctx.beginPath();
    ctx.moveTo(-s * 0.48, 0);
    ctx.lineTo(s * 0.48, 0);
    ctx.moveTo(0, -s * 0.48);
    ctx.lineTo(0, s * 0.48);
    ctx.stroke();
  } else if (stampId === "chip") {
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    for (let i = -1; i <= 1; i++) {
      const p = i * s * 0.19;
      ctx.beginPath();
      ctx.moveTo(p, -s * 0.34);
      ctx.lineTo(p, -s * 0.5);
      ctx.moveTo(p, s * 0.34);
      ctx.lineTo(p, s * 0.5);
      ctx.moveTo(-s * 0.34, p);
      ctx.lineTo(-s * 0.5, p);
      ctx.moveTo(s * 0.34, p);
      ctx.lineTo(s * 0.5, p);
      ctx.stroke();
    }
    ctx.fillStyle = "#0f120e";
    ctx.beginPath();
    ctx.roundRect(-s * 0.16, -s * 0.16, s * 0.32, s * 0.32, 3);
    ctx.fill();
  } else if (stampId === "rocket") {
    ctx.fillStyle = "#0f120e";
    ctx.beginPath();
    ctx.arc(0, -s * 0.08, s * 0.12, 0, Math.PI * 2);
    ctx.fill();
  } else if (stampId === "gamepad") {
    ctx.fillStyle = "#0f120e";
    ctx.fillRect(-s * 0.28, -s * 0.12, s * 0.09, s * 0.24);
    ctx.fillRect(-s * 0.355, -s * 0.045, s * 0.24, s * 0.09);
    ctx.beginPath();
    ctx.arc(s * 0.22, -s * 0.05, s * 0.065, 0, Math.PI * 2);
    ctx.arc(s * 0.32, s * 0.08, s * 0.065, 0, Math.PI * 2);
    ctx.fill();
  } else if (stampId === "coffee") {
    ctx.strokeStyle = color;
    ctx.lineWidth = Math.max(3, s * 0.08);
    ctx.beginPath();
    ctx.arc(s * 0.3, s * 0.05, s * 0.16, -Math.PI * 0.5, Math.PI * 0.5);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-s * 0.08, -s * 0.36);
    ctx.quadraticCurveTo(s * 0.02, -s * 0.46, -s * 0.06, -s * 0.56);
    ctx.stroke();
  } else if (stampId === "code") {
    ctx.fillStyle = "#0f120e";
    ctx.font = `700 ${Math.round(s * 0.34)}px monospace`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("</>", 0, s * 0.02);
  } else if (stampId === "bug") {
    ctx.strokeStyle = color;
    ctx.lineWidth = Math.max(2.5, s * 0.06);
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(side * s * 0.38, -s * 0.12);
      ctx.lineTo(side * s * 0.54, -s * 0.2);
      ctx.moveTo(side * s * 0.42, 0);
      ctx.lineTo(side * s * 0.58, 0);
      ctx.moveTo(side * s * 0.38, s * 0.12);
      ctx.lineTo(side * s * 0.54, s * 0.2);
      ctx.stroke();
    }
    ctx.fillStyle = "#0f120e";
    ctx.beginPath();
    ctx.arc(-s * 0.14, -s * 0.04, s * 0.07, 0, Math.PI * 2);
    ctx.arc(s * 0.14, -s * 0.04, s * 0.07, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function paintBoardBackdrop(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.fillStyle = "#0f120e";
  ctx.fillRect(0, 0, w, h);

  // Subtle dark graffiti dot grid
  ctx.fillStyle = "rgba(244, 246, 240, 0.085)";
  const step = 28;
  for (let x = step / 2; x < w; x += step) {
    for (let y = step / 2; y < h; y += step) {
      ctx.beginPath();
      ctx.arc(x, y, 1.35, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

/**
 * Interactive Neon Graffiti & Sticker Canvas
 * - Vector command stack (normalized coords) = razor sharp on resize, instant Undo, crisp PNG export
 * - Freehand glowing neon strokes (mouse & touch)
 * - 6 chunky retro sticker stamps with pop rotation
 * - Tiny GooglyEyes mascot watches you draw from the header!
 */
export function DoodleCanvas({ embedded = false }: { embedded?: boolean }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const actionsRef = useRef<ActionItem[]>([]);
  const drawingRef = useRef(false);
  const activeStrokeRef = useRef<Extract<ActionItem, { kind: "stroke" }> | null>(null);

  const [tool, setTool] = useState<"draw" | "stamp">("draw");
  const [colorIdx, setColorIdx] = useState(0);
  const [sizeIdx, setSizeIdx] = useState(1);
  const [stampId, setStampId] = useState<StampId>("star");
  const [actionCount, setActionCount] = useState(0);

  const redraw = useCallback(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = wrap.clientWidth;
    const h = wrap.clientHeight;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    paintBoardBackdrop(ctx, w, h);

    const drawList = activeStrokeRef.current
      ? [...actionsRef.current, activeStrokeRef.current]
      : actionsRef.current;

    for (const item of drawList) {
      if (item.kind === "stroke") {
        if (item.points.length === 0) continue;
        ctx.save();
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.strokeStyle = item.color;
        ctx.lineWidth = item.width;
        ctx.shadowColor = item.glow;
        ctx.shadowBlur = item.width * 1.45;
        ctx.beginPath();
        const p0 = item.points[0];
        ctx.moveTo(p0.x * w, p0.y * h);
        if (item.points.length === 1) {
          ctx.lineTo(p0.x * w + 0.1, p0.y * h + 0.1);
        } else {
          for (let i = 1; i < item.points.length - 1; i++) {
            const curr = item.points[i];
            const next = item.points[i + 1];
            const midX = ((curr.x + next.x) / 2) * w;
            const midY = ((curr.y + next.y) / 2) * h;
            ctx.quadraticCurveTo(curr.x * w, curr.y * h, midX, midY);
          }
          const last = item.points[item.points.length - 1];
          ctx.lineTo(last.x * w, last.y * h);
        }
        ctx.stroke();
        ctx.restore();
      } else {
        ctx.save();
        ctx.translate(item.x * w, item.y * h);
        ctx.rotate((item.rot * Math.PI) / 180);
        drawStampShape(ctx, item.stampId, item.color, item.scale);
        ctx.restore();
      }
    }
  }, []);

  useEffect(() => {
    redraw();
    const wrap = wrapRef.current;
    if (!wrap) return;
    const ro = new ResizeObserver(redraw);
    ro.observe(wrap);
    return () => ro.disconnect();
  }, [redraw]);

  const getNormPos = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)),
      y: Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height)),
    };
  };

  const onPointerDown = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    const pos = getNormPos(e);

    if (tool === "stamp") {
      const def = STAMPS.find((s) => s.id === stampId) ?? STAMPS[0];
      actionsRef.current.push({
        kind: "stamp",
        stampId: def.id,
        color: BRUSH_COLORS[colorIdx].hex,
        x: pos.x,
        y: pos.y,
        scale: 58 + Math.round(Math.random() * 14),
        rot: Math.round((Math.random() - 0.5) * 28),
      });
      setActionCount(actionsRef.current.length);
      redraw();
      return;
    }

    e.currentTarget.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    const col = BRUSH_COLORS[colorIdx];
    activeStrokeRef.current = {
      kind: "stroke",
      color: col.hex,
      glow: col.glow,
      width: BRUSH_SIZES[sizeIdx].width,
      points: [pos],
    };
    redraw();
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current || !activeStrokeRef.current) return;
    const pos = getNormPos(e);
    const pts = activeStrokeRef.current.points;
    const prev = pts[pts.length - 1];
    // Thin out near-duplicate samples for silky curves & tiny memory
    if (!prev || Math.hypot(pos.x - prev.x, pos.y - prev.y) > 0.0025) {
      pts.push(pos);
      redraw();
    }
  };

  const onPointerUp = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current || !activeStrokeRef.current) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    actionsRef.current.push(activeStrokeRef.current);
    activeStrokeRef.current = null;
    drawingRef.current = false;
    setActionCount(actionsRef.current.length);
    redraw();
  };

  const handleUndo = () => {
    if (actionsRef.current.length === 0) return;
    actionsRef.current.pop();
    setActionCount(actionsRef.current.length);
    redraw();
  };

  const handleClear = () => {
    if (actionsRef.current.length === 0) return;
    actionsRef.current = [];
    setActionCount(0);
    redraw();
    toast("Canvas wiped clean ✨");
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    try {
      const url = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.download = "ankush-doodle.png";
      link.href = url;
      link.click();
      toast.success("Downloaded ankush-doodle.png");
    } catch {
      toast.error("Could not export doodle");
    }
  };

  const content = (
    <>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <GooglyEyes size="sm" />
            <div>
              <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-acc-text">
                <Sparkles className="h-3.5 w-3.5" /> Graffiti Wall
              </p>
              <h2 className="mt-0.5 font-display text-3xl font-bold tracking-[-0.04em] text-ink sm:text-4xl">
                Leave a neon{" "}
                <span className="font-serif italic font-light text-acc-text">
                  doodle.
                </span>
              </h2>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleUndo}
              disabled={actionCount === 0}
              className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-white px-3.5 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink transition hover:border-ink disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              <Undo2 className="h-3.5 w-3.5" /> Undo
            </button>
            <button
              type="button"
              onClick={handleClear}
              disabled={actionCount === 0}
              className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-white px-3.5 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink transition hover:border-ink disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              <Eraser className="h-3.5 w-3.5" /> Clear
            </button>
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 rounded-full bg-acc px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-acc-fg transition hover:bg-ink hover:text-paper cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" /> Save PNG
            </button>
          </div>
        </div>

        {/* Dark Neon Canvas Frame */}
        <div className="mt-6 overflow-hidden rounded-[26px] border-2 border-ink bg-ink shadow-[0_24px_60px_-28px_rgba(15,18,14,0.45)]">
          {/* Toolbar inside board */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 bg-white/[0.03] px-4 py-3 sm:px-5">
            {/* Mode Switch */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setTool("draw")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] transition cursor-pointer ${
                  tool === "draw"
                    ? "bg-acc text-acc-fg"
                    : "border border-white/15 text-paper/75 hover:border-white/40 hover:text-paper"
                }`}
              >
                <Pencil className="h-3 w-3" /> Draw
              </button>
              <button
                type="button"
                onClick={() => setTool("stamp")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] transition cursor-pointer ${
                  tool === "stamp"
                    ? "bg-acc text-acc-fg"
                    : "border border-white/15 text-paper/75 hover:border-white/40 hover:text-paper"
                }`}
              >
                <Stamp className="h-3 w-3" /> Stickers
              </button>
            </div>

            {/* Color Swatches */}
            <div className="flex items-center gap-2">
              {BRUSH_COLORS.map((c, i) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setColorIdx(i)}
                  aria-label={c.label}
                  style={{ backgroundColor: c.hex }}
                  className={`h-6 w-6 rounded-full transition-transform cursor-pointer ${
                    colorIdx === i
                      ? "scale-115 ring-2 ring-paper ring-offset-2 ring-offset-ink"
                      : "opacity-80 hover:scale-105 hover:opacity-100"
                  }`}
                />
              ))}
            </div>

            {/* Brush Size or Stamp Picker */}
            {tool === "draw" ? (
              <div className="flex items-center gap-1.5">
                {BRUSH_SIZES.map((b, i) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setSizeIdx(i)}
                    aria-label={`Brush size ${b.label}`}
                    className={`flex h-7 w-7 items-center justify-center rounded-full border font-mono text-[10px] font-semibold transition cursor-pointer ${
                      sizeIdx === i
                        ? "border-acc bg-acc text-acc-fg"
                        : "border-white/18 text-paper/70 hover:border-white/45"
                    }`}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-1.5">
                {STAMPS.map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setStampId(st.id)}
                    className={`rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] transition cursor-pointer ${
                      stampId === st.id
                        ? "border-acc bg-acc text-acc-fg font-bold"
                        : "border-white/18 text-paper/75 hover:border-white/45"
                    }`}
                  >
                    {st.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Drawing Surface */}
          <div ref={wrapRef} className="relative h-[320px] w-full sm:h-[380px]">
            {actionCount === 0 && (
              <p className="pointer-events-none absolute inset-0 flex items-center justify-center px-6 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-paper/35">
                {tool === "draw"
                  ? "Draw anything with your mouse or finger"
                  : "Tap anywhere to stamp neon stickers"}
              </p>
            )}
            <canvas
              ref={canvasRef}
              data-cursor="paint"
              data-cursor-color={BRUSH_COLORS[colorIdx].hex}
              data-cursor-size={tool === "draw" ? Math.max(10, BRUSH_SIZES[sizeIdx].width + 3) : 18}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              style={{ touchAction: "none" }}
              className="block h-full w-full cursor-none"
            />
          </div>
        </div>
    </>
  );

  if (embedded) return content;

  return (
    <section
      aria-label="Neon doodle and sticker wall"
      className="border-t border-ink/10 bg-paper pb-20 pt-6 sm:pb-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {content}
      </div>
    </section>
  );
}
