import React from 'react';
import { AREA_META } from '../data/prepData';

export function ReadinessGauge({ score, size = 148 }) {
  const strokeWidth = 12;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, score));
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#F3EBFF"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="url(#readinessGrad)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-700 ease-out"
        />
        <defs>
          <linearGradient id="readinessGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7C2AE8" />
            <stop offset="100%" stopColor="#A855F7" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-3xl text-[#111827] leading-none">{clamped}%</span>
        <span className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 mt-1">
          Readiness
        </span>
      </div>
    </div>
  );
}

export function RadarComparisonChart({ currentScores, baselineScores }) {
  const cx = 165;
  const cy = 155;
  const maxR = 104;
  const levels = [25, 50, 75, 100];
  const count = AREA_META.length;

  const getPoint = (index, pct) => {
    const angle = (Math.PI * 2 * index) / count - Math.PI / 2;
    const r = (pct / 100) * maxR;
    return {
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
    };
  };

  const buildPolygon = (scores) =>
    AREA_META.map((area, i) => {
      const pt = getPoint(i, scores[area.id] ?? 0);
      return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
    }).join(' ');

  return (
    <div className="w-full flex flex-col items-center">
      <svg viewBox="0 0 330 310" className="w-full max-w-[330px] h-auto overflow-visible">
        {/* Concentric grid polygons */}
        {levels.map((lvl) => {
          const pts = AREA_META.map((_, i) => {
            const p = getPoint(i, lvl);
            return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
          }).join(' ');
          return (
            <polygon
              key={lvl}
              points={pts}
              fill="none"
              stroke="#E5E7EB"
              strokeWidth="1"
              strokeDasharray={lvl < 100 ? '3 3' : undefined}
            />
          );
        })}

        {/* Axis Spokes & Labels */}
        {AREA_META.map((area, i) => {
          const outer = getPoint(i, 100);
          const labelPt = getPoint(i, 124);
          return (
            <g key={area.id}>
              <line x1={cx} y1={cy} x2={outer.x} y2={outer.y} stroke="#E5E7EB" strokeWidth="1" />
              <text
                x={labelPt.x}
                y={labelPt.y}
                textAnchor="middle"
                dominantBaseline="middle"
                className="fill-[#374151] text-[11px] font-semibold"
              >
                {area.shortName}
              </text>
            </g>
          );
        })}

        {/* Baseline Polygon */}
        <polygon
          points={buildPolygon(baselineScores)}
          fill="rgba(199, 236, 115, 0.28)"
          stroke="#84CC16"
          strokeWidth="2"
          strokeDasharray="4 3"
        />

        {/* Current Polygon */}
        <polygon
          points={buildPolygon(currentScores)}
          fill="rgba(124, 42, 232, 0.22)"
          stroke="#7C2AE8"
          strokeWidth="2.5"
        />

        {/* Current Score Nodes */}
        {AREA_META.map((area, i) => {
          const pt = getPoint(i, currentScores[area.id] ?? 0);
          return (
            <circle
              key={area.id}
              cx={pt.x}
              cy={pt.y}
              r="4"
              fill="#7C2AE8"
              stroke="#FFFFFF"
              strokeWidth="1.5"
            />
          );
        })}
      </svg>

      {/* Legend */}
      <div className="flex items-center gap-5 text-xs font-medium text-gray-600 mt-1">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-[#7C2AE8]/30 border-2 border-[#7C2AE8]" />
          Current Level
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-[#C7EC73]/50 border-2 border-dashed border-[#84CC16]" />
          Starting Baseline
        </span>
      </div>
    </div>
  );
}

export function AreaComparisonBars({ currentScores, baselineScores, onSelectArea }) {
  return (
    <div className="space-y-3.5">
      {AREA_META.map((area) => {
        const curr = currentScores[area.id] ?? 0;
        const base = baselineScores[area.id] ?? 0;
        const delta = curr - base;
        return (
          <div
            key={area.id}
            onClick={() => onSelectArea && onSelectArea(area.id)}
            className={`group rounded-xl p-2.5 -mx-2.5 transition-colors ${
              onSelectArea ? 'cursor-pointer hover:bg-[#F9FAFB]' : ''
            }`}
          >
            <div className="flex items-center justify-between text-sm mb-1.5">
              <div className="flex items-center gap-2">
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: area.color }}
                />
                <span className="font-semibold text-[#111827] group-hover:text-[#7C2AE8] transition-colors">
                  {area.name}
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="text-gray-400">Start: {base}%</span>
                <span className="font-bold text-[#111827]">{curr}%</span>
                {delta > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full bg-[#D1FAE5] text-[#059669] font-semibold">
                    +{delta}%
                  </span>
                )}
              </div>
            </div>
            <div className="relative h-2.5 w-full rounded-full bg-gray-100 overflow-hidden">
              {/* Baseline marker */}
              <div
                className="absolute top-0 bottom-0 bg-[#C7EC73] rounded-full opacity-75"
                style={{ width: `${base}%` }}
              />
              {/* Current progress */}
              <div
                className="absolute top-0 bottom-0 rounded-full transition-all duration-500"
                style={{
                  width: `${curr}%`,
                  backgroundColor: area.color,
                  opacity: 0.9,
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function WeeklyActivityChart({ weeklyActivity }) {
  const maxMins = Math.max(...weeklyActivity.map((d) => d.mins), 120);

  return (
    <div className="w-full">
      <div className="flex items-end justify-between gap-2 h-36 pt-4">
        {weeklyActivity.map((item) => {
          const heightPct = Math.max(8, Math.round((item.mins / maxMins) * 100));
          return (
            <div key={item.day} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end group">
              <span className="text-[11px] font-semibold text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity">
                {item.mins}m
              </span>
              <div className="w-full max-w-[32px] flex-1 flex items-end">
                <div
                  className="w-full rounded-t-lg transition-all duration-500 bg-gradient-to-t from-[#7C2AE8] to-[#A855F7] group-hover:from-[#6318C9] group-hover:to-[#7C2AE8]"
                  style={{ height: `${heightPct}%` }}
                  title={`${item.day}: ${item.mins} mins • ${item.tasks} tasks`}
                />
              </div>
              <span className="text-xs font-medium text-gray-500">{item.day}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
