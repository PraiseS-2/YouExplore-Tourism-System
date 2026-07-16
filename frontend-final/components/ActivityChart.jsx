"use client";

import { useId, useMemo } from "react";

const SERIES = [
  { key: "recommendations", label: "Recommendations", color: "var(--chart-recommendations)" },
  { key: "reviews", label: "Reviews", color: "var(--chart-reviews)" },
  { key: "saved", label: "Saved", color: "var(--chart-saved)" },
];

const DAY_MS = 24 * 60 * 60 * 1000;

const startOfDay = (date) => {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
};

const buildDays = (recommendations, reviews, saved) => {
  const today = startOfDay(new Date());
  const days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(today.getTime() - (6 - i) * DAY_MS);
    return { date, recommendations: 0, reviews: 0, saved: 0 };
  });

  const bucket = (items, key) => {
    items.forEach((item) => {
      if (!item.created_at) return;
      const day = startOfDay(item.created_at).getTime();
      const match = days.find((d) => d.date.getTime() === day);
      if (match) match[key] += 1;
    });
  };

  bucket(recommendations, "recommendations");
  bucket(reviews, "reviews");
  bucket(saved, "saved");

  return days;
};

export default function ActivityChart({ recommendations = [], reviews = [], saved = [] }) {
  const uid = useId();
  const days = useMemo(
    () => buildDays(recommendations, reviews, saved),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [recommendations, reviews, saved],
  );

  const totals = days.map((d) => d.recommendations + d.reviews + d.saved);
  const maxTotal = Math.max(...totals, 1);
  const busiestIndex = totals.indexOf(Math.max(...totals));
  const hasActivity = totals.some((t) => t > 0);

  // Layout (viewBox units)
  const width = 700;
  const height = 220;
  const chartTop = 24;
  const chartBottom = 176;
  const chartHeight = chartBottom - chartTop;
  const bandWidth = width / days.length;
  const barWidth = 24;
  const gap = 2;

  const scaleY = (value) => (value / maxTotal) * chartHeight;

  return (
    <div className="card-surface p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-foreground">
            Your Activity
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">Last 7 days</p>
        </div>

        <ul className="flex flex-wrap items-center gap-4">
          {SERIES.map((s) => (
            <li key={s.key} className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
              <span className="size-2.5 rounded-full" style={{ backgroundColor: s.color }} />
              {s.label}
            </li>
          ))}
        </ul>
      </div>

      {!hasActivity ? (
        <p className="mt-8 py-8 text-center text-sm text-muted-foreground">
          No saves, recommendations or reviews yet this week — your activity chart will
          fill in as you explore.
        </p>
      ) : (
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label="Stacked bar chart of your recommendations, reviews and saved destinations over the last 7 days"
          className="mt-6 h-auto w-full"
        >
          {/* baseline */}
          <line
            x1={0}
            y1={chartBottom}
            x2={width}
            y2={chartBottom}
            stroke="var(--border)"
            strokeWidth={1}
          />

          {days.map((day, i) => {
            const cx = i * bandWidth + bandWidth / 2;
            const x = cx - barWidth / 2;
            const total = totals[i];
            const stackHeight = scaleY(total);
            const clipId = `${uid}-clip-${i}`;
            const label = day.date.toLocaleDateString("en-NG", { weekday: "short" });

            // stack order matches legend: recommendations (bottom) -> reviews -> saved (top)
            const segments = [
              { key: "recommendations", value: day.recommendations, color: SERIES[0].color },
              { key: "reviews", value: day.reviews, color: SERIES[1].color },
              { key: "saved", value: day.saved, color: SERIES[2].color },
            ];

            let cursor = chartBottom;
            const rects = segments.map((seg) => {
              if (seg.value === 0) return null;
              const h = scaleY(seg.value);
              const y = cursor - h;
              cursor = y - gap;
              return (
                <rect key={seg.key} x={x} y={y} width={barWidth} height={h} fill={seg.color}>
                  <title>
                    {seg.value} {seg.key} on {label}
                  </title>
                </rect>
              );
            });

            return (
              <g key={day.date.toISOString()}>
                {total > 0 && (
                  <clipPath id={clipId}>
                    <rect
                      x={x}
                      y={chartBottom - stackHeight}
                      width={barWidth}
                      height={stackHeight}
                      rx={4}
                    />
                  </clipPath>
                )}
                <g clipPath={total > 0 ? `url(#${clipId})` : undefined}>{rects}</g>

                {i === busiestIndex && total > 0 && (
                  <text
                    x={cx}
                    y={chartBottom - stackHeight - 8}
                    textAnchor="middle"
                    className="fill-foreground text-[11px] font-semibold"
                  >
                    {total}
                  </text>
                )}

                <text
                  x={cx}
                  y={chartBottom + 20}
                  textAnchor="middle"
                  className="fill-muted-foreground text-[11px]"
                >
                  {label}
                </text>
              </g>
            );
          })}
        </svg>
      )}
    </div>
  );
}
