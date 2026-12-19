import { useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import type { Locale, Route, Spot } from "../types";
import { typeColor } from "../constants";
import { getStrings, typeLabel } from "../i18n";
import LakeLandscape from "./LakeLandscape";
import "./seasons.css";

const seasons = ["spring", "summer", "autumn", "winter"] as const;

function hangzhouSeason() {
  const month = Number(new Intl.DateTimeFormat("en-US", {
    month: "numeric", timeZone: "Asia/Shanghai",
  }).format(new Date()));
  if (month < 3 || month === 12) return "winter";
  if (month < 6) return "spring";
  if (month < 9) return "summer";
  return "autumn";
}

interface Transform {
  x: number;
  y: number;
  k: number;
}

interface FocusTarget {
  x: number;
  y: number;
  seq: number;
}

interface Props {
  spots: Spot[];
  locale: Locale;
  selectedId: string | null;
  activeRoute: Route | null;
  onSelect: (id: string) => void;
  focus: FocusTarget | null;
}

const W = 1200;
const H = 900;
const MIN_K = 1;
const MAX_K = 4;

function clampTransform(t: Transform): Transform {
  const k = Math.min(MAX_K, Math.max(MIN_K, t.k));
  const minX = W - W * k;
  const minY = H - H * k;
  return {
    k,
    x: Math.min(0, Math.max(minX, t.x)),
    y: Math.min(0, Math.max(minY, t.y)),
  };
}

const leftLabels = new Set(["quyuan", "santan", "ruan", "yanggong", "chenghuang", "qianwangci", "liulang", "baochu", "guozhuang"]);
const compactBelow = new Set(["lingyin", "su-di", "santan", "longjing"]);
const compactLabels = new Set(["duanqiao", "lingyin", "longjing", "leifeng", "santan", "su-di"]);

export default function WestLakeMap({ spots, locale, selectedId, activeRoute, onSelect, focus }: Props) {
  const t = getStrings(locale);
  const [season, setSeason] = useState(hangzhouSeason);
  const [paused, setPaused] = useState(false);
  const motionLabel = paused ? t.resumeMotion : t.pauseMotion;
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [transform, setTransform] = useState<Transform>({ x: 0, y: 0, k: 1 });
  const transformRef = useRef(transform);
  transformRef.current = transform;

  const [baseScale, setBaseScale] = useState(0.85);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const measure = () => {
      const r = svg.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        setBaseScale(Math.min(r.width / W, r.height / H));
      }
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(svg);
    return () => ro.disconnect();
  }, []);

  const pointers = useRef<Map<number, { x: number; y: number }>>(new Map());
  const gesture = useRef<
    | null
    | { mode: "pan"; start: { x: number; y: number }; t: Transform }
    | { mode: "pinch"; d0: number; p0: { x: number; y: number }; t0: Transform }
  >(null);

  const toSvgPoint = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return { x: 0, y: 0 };
    const pt = svg.createSVGPoint();
    pt.x = clientX;
    pt.y = clientY;
    const ctm = svg.getScreenCTM();
    if (!ctm) return { x: 0, y: 0 };
    const p = pt.matrixTransform(ctm.inverse());
    return { x: p.x, y: p.y };
  };

  // Native wheel listener so preventDefault works (passive: false).
  useEffect(() => {
    const el = svgRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const p = toSvgPoint(e.clientX, e.clientY);
      const factor = e.deltaY < 0 ? 1.14 : 1 / 1.14;
      setTransform((prev) => {
        const k = Math.min(MAX_K, Math.max(MIN_K, prev.k * factor));
        const next = {
          k,
          x: p.x + (prev.x - p.x) * (k / prev.k),
          y: p.y + (prev.y - p.y) * (k / prev.k),
        };
        return clampTransform(next);
      });
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  useEffect(() => {
    if (!focus) {
      setTransform({ x: 0, y: 0, k: 1 });
      return;
    }
    const k = 1.85;
    setTransform(
      clampTransform({
        k,
        x: W / 2 - focus.x * k,
        y: H / 2 - focus.y * k,
      }),
    );
  }, [focus?.seq]);

  const onPointerDown = (e: ReactPointerEvent<SVGSVGElement>) => {
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size === 1) {
      gesture.current = {
        mode: "pan",
        start: toSvgPoint(e.clientX, e.clientY),
        t: transformRef.current,
      };
    } else if (pointers.current.size === 2) {
      const [a, b] = Array.from(pointers.current.values());
      const p0 = toSvgPoint((a.x + b.x) / 2, (a.y + b.y) / 2);
      gesture.current = {
        mode: "pinch",
        d0: Math.hypot(a.x - b.x, a.y - b.y) || 1,
        p0,
        t0: transformRef.current,
      };
    }
  };

  const onPointerMove = (e: ReactPointerEvent<SVGSVGElement>) => {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const g = gesture.current;
    if (!g) return;
    if (g.mode === "pan" && pointers.current.size === 1) {
      const p = toSvgPoint(e.clientX, e.clientY);
      setTransform(
        clampTransform({
          k: g.t.k,
          x: g.t.x + (p.x - g.start.x),
          y: g.t.y + (p.y - g.start.y),
        }),
      );
    } else if (g.mode === "pinch" && pointers.current.size >= 2) {
      const [a, b] = Array.from(pointers.current.values());
      const dist = Math.hypot(a.x - b.x, a.y - b.y) || 1;
      const mid = toSvgPoint((a.x + b.x) / 2, (a.y + b.y) / 2);
      const k = Math.min(MAX_K, Math.max(MIN_K, g.t0.k * (dist / g.d0)));
      setTransform(
        clampTransform({
          k,
          x: mid.x + (g.t0.x - g.p0.x) * (k / g.t0.k),
          y: mid.y + (g.t0.y - g.p0.y) * (k / g.t0.k),
        }),
      );
    }
  };

  const endPointer = (e: ReactPointerEvent<SVGSVGElement>) => {
    pointers.current.delete(e.pointerId);
    if (pointers.current.size === 0) {
      gesture.current = null;
    } else if (pointers.current.size === 1) {
      const [remaining] = Array.from(pointers.current.values());
      gesture.current = {
        mode: "pan",
        start: toSvgPoint(remaining.x, remaining.y),
        t: transformRef.current,
      };
    }
  };

  const zoomBy = (factor: number) => {
    setTransform((prev) => {
      const k = Math.min(MAX_K, Math.max(MIN_K, prev.k * factor));
      const cx = W / 2;
      const cy = H / 2;
      return clampTransform({
        k,
        x: cx + (prev.x - cx) * (k / prev.k),
        y: cy + (prev.y - cy) * (k / prev.k),
      });
    });
  };

  const reset = () => setTransform({ x: 0, y: 0, k: 1 });

  const routeSpots = activeRoute
    ? activeRoute.spots
        .map((id) => spots.find((s) => s.id === id))
        .filter((s): s is Spot => Boolean(s))
    : [];
  const routeIndex = new Map(routeSpots.map((s, i) => [s.id, i]));
  const routePath = routeSpots.map((s) => `${s.x},${s.y}`).join(" ");
  const scale = transform.k * baseScale;
  const compact = scale < (locale === "en" ? 0.72 : 0.6);

  return (
    <div className="map-wrap" data-season={season}>
      <svg
        ref={svgRef}
        className="map-svg"
        data-paused={paused}
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMid meet"
        role="group"
        aria-label={t.mapAria}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endPointer}
        onPointerCancel={endPointer}
      >
        <g transform={`translate(${transform.x} ${transform.y}) scale(${transform.k})`}>
          <LakeLandscape locale={locale} />
          {/* route line */}
          {activeRoute && routeSpots.length > 1 && (
            <g pointerEvents="none">
              <polyline
                points={routePath}
                fill="none"
                stroke="#fbf5e4"
                strokeWidth={7 / (transform.k * baseScale)}
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.85"
              />
              <polyline
                className="route-line"
                points={routePath}
                fill="none"
                stroke="#b23a2a"
                strokeWidth={3 / (transform.k * baseScale)}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={`${9 / (transform.k * baseScale)} ${7 / (transform.k * baseScale)}`}
              />
            </g>
          )}

          {/* markers (inverse-scaled so they stay a constant screen size) */}
          {spots.slice().sort((a, b) => Number(a.id === selectedId) - Number(b.id === selectedId)).map((spot) => {
            const selected = spot.id === selectedId;
            const rIdx = routeIndex.get(spot.id);
            const muted = !!activeRoute && rIdx === undefined && !selected;
            const color = selected || rIdx !== undefined ? "#b63f27" : typeColor(spot.type);
            const left = leftLabels.has(spot.id);
            const below = spot.id === "xiling-qiao" || (compact && compactBelow.has(spot.id));
            const above = spot.id === "yuewang" || (compact && spot.id === "baochu");
            const showLabel = selected || (!muted && (
              !compact || compactLabels.has(spot.id) || (spot.id === "baochu" && scale > 0.38)
            ));
            const radius = rIdx !== undefined || selected ? 12 : compact ? 6 : 8;
            return (
              <g
                key={spot.id}
                transform={`translate(${spot.x} ${spot.y}) scale(${1 / scale})`}
                className={`marker ${selected ? "marker-selected" : ""}`}
                opacity={muted ? 0.48 : 1}
                role="button"
                tabIndex={0}
                aria-label={t.markerAria(spot.name, typeLabel(spot, locale))}
                onPointerDown={(e) => e.stopPropagation()}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(spot.id);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelect(spot.id);
                  }
                }}
              >
                {selected && <circle className="marker-pulse" r="24" fill={color} opacity="0.28" pointerEvents="none" />}
                <circle r={compact ? 13 : 17} fill="transparent" />
                <circle r={radius + 2} cy="1" fill="#173e3c" opacity=".26" />
                <circle r={radius} fill={color} stroke="#fffdf2" strokeWidth="2.4" />
                {rIdx !== undefined ? (
                  <text y="4" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">{rIdx + 1}</text>
                ) : <circle r={radius / 3} fill="#fffdf2" />}
                {showLabel && (
                  <text
                    className="marker-label"
                    x={above || below ? 0 : (left ? -1 : 1) * (radius + 6)}
                    y={above ? -radius - 6 : below ? radius + 16 : 5}
                    textAnchor={above || below ? "middle" : left ? "end" : "start"}
                    fill={selected ? "#8f2b1e" : "#153d37"}
                    stroke="#fffcf0"
                    strokeWidth="5"
                    paintOrder="stroke"
                    strokeLinejoin="round"
                  >
                    {spot.label ?? spot.name}
                  </text>
                )}
              </g>
            );
          })}
        </g>
      </svg>

      <div className="season-picker" role="group" aria-label={t.seasonLabel}>
        {seasons.map((key) => (
          <button key={key} type="button" aria-pressed={season === key} onClick={() => setSeason(key)}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {key === "spring" && <path d="M12 8C6 0 18 0 12 8C22 1 24 14 15 11C25 17 15 24 12 15C9 24 -1 17 9 11C0 14 2 1 12 8ZM12 11v1" />}
              {key === "summer" && <path d="M12 20Q3 15 12 3Q21 15 12 20ZM7 10L2 8Q2 19 12 20Q22 19 22 8L17 10" />}
              {key === "autumn" && <path d="M4 19Q0 8 11 6Q17 5 20 2Q23 21 7 20M3 22L15 10" />}
              {key === "winter" && <path d="M12 2V22M3 7L21 17M3 17L21 7M9 4L12 7L15 4M9 20L12 17L15 20M3 11L7 9L6 5M18 19L17 15L21 13M3 13L7 15L6 19M18 5L17 9L21 11" />}
            </svg>
            {t.seasons[key]}
          </button>
        ))}
      </div>
      <div className="map-controls" role="group" aria-label={t.mapControlsAria}>
        <button type="button" onClick={() => zoomBy(1.25)} aria-label={t.zoomIn} title={t.zoomIn}>
          +
        </button>
        <button type="button" onClick={() => zoomBy(0.8)} aria-label={t.zoomOut} title={t.zoomOut}>
          −
        </button>
        <button type="button" onClick={reset} aria-label={t.resetView} title={t.resetView}>
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M3 8V3H8M12 3H17V8M17 12V17H12M8 17H3V12" />
          </svg>
        </button>
        <button type="button" className="motion-toggle" onClick={() => setPaused((value) => !value)} aria-label={motionLabel} title={motionLabel}>
          <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path d={paused ? "M5 3L17 10L5 17Z" : "M5 3H8V17H5ZM12 3H15V17H12Z"} />
          </svg>
        </button>
      </div>
      <div className="map-credit">{t.mapCredit}</div>
      <div className="map-hint">
        <span className="hint-desktop">{t.mapHintDesktop}</span>
        <span className="hint-mobile">{t.mapHintMobile}</span>
      </div>
    </div>
  );
}
