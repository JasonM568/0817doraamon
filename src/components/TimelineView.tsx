"use client";

import { useMemo, useState } from "react";
import { eraLabels, type Era, type TimelineEvent } from "@/data/timeline";

const eraOrder: Era[] = [
  "origin",
  "birth",
  "anime",
  "movie",
  "loss",
  "global",
  "modern",
];

export function TimelineView({ events }: { events: TimelineEvent[] }) {
  const [active, setActive] = useState<Era | "all">("all");

  const visible = useMemo(
    () => (active === "all" ? events : events.filter((e) => e.era === active)),
    [events, active],
  );

  const counts = useMemo(() => {
    const map = {} as Record<Era, number>;
    for (const e of events) map[e.era] = (map[e.era] ?? 0) + 1;
    return map;
  }, [events]);

  return (
    <div className="mx-auto max-w-4xl px-5 py-14 sm:px-8 sm:py-20">
      {/* 篩選 */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActive("all")}
          aria-pressed={active === "all"}
          className={`rounded-full border px-4 py-2 text-sm font-bold transition ${
            active === "all"
              ? "border-ink bg-ink text-white"
              : "border-line bg-white/70 text-ink-soft hover:border-ink/30"
          }`}
        >
          全部 {events.length}
        </button>
        {eraOrder.map((era) => {
          const isActive = active === era;
          const meta = eraLabels[era];
          return (
            <button
              key={era}
              type="button"
              onClick={() => setActive(era)}
              aria-pressed={isActive}
              className="rounded-full border px-4 py-2 text-sm font-bold transition"
              style={
                isActive
                  ? {
                      backgroundColor: meta.chip,
                      borderColor: meta.chip,
                      color: "#fff",
                    }
                  : { borderColor: "var(--color-line)", color: meta.chip }
              }
            >
              {meta.label} {counts[era] ?? 0}
            </button>
          );
        })}
      </div>

      {/* 年表 */}
      <ol className="relative mt-12">
        <span
          aria-hidden
          className="absolute bottom-3 left-[7px] top-3 w-0.5 bg-line sm:left-[calc(6.5rem+7px)]"
        />
        {visible.map((e) => {
          const meta = eraLabels[e.era];
          return (
            <li key={e.id} className="relative pb-11 pl-8 sm:pl-[calc(6.5rem+2rem)]">
              {/* 年份（桌機在左欄） */}
              <div className="font-display absolute left-0 top-0 hidden w-24 text-right sm:block">
                <span className="text-2xl font-extrabold tabular-nums text-ink">
                  {e.year}
                </span>
              </div>

              {/* 節點 */}
              <span
                aria-hidden
                className="absolute left-0 top-2.5 h-4 w-4 rounded-full border-[3px] border-paper sm:left-[6.5rem]"
                style={{ backgroundColor: meta.color }}
              />

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                <span
                  className="rounded-full px-2.5 py-1 text-[11px] font-bold text-white"
                  style={{ backgroundColor: meta.chip }}
                >
                  {meta.label}
                </span>
                <span className="font-display text-sm font-extrabold tabular-nums text-ink-soft">
                  {e.date}
                </span>
              </div>

              <h3 className="font-display mt-2.5 text-xl font-extrabold leading-snug sm:text-2xl">
                {e.title}
              </h3>
              <p className="mt-3 leading-8 text-ink-soft">{e.body}</p>

              {e.note ? (
                <p className="mt-3 border-l-2 border-line pl-4 text-sm leading-7 text-ink-soft/85">
                  {e.note}
                </p>
              ) : null}
            </li>
          );
        })}
      </ol>

      {visible.length === 0 ? (
        <p className="py-10 text-center text-ink-soft">這個時期沒有節點。</p>
      ) : null}
    </div>
  );
}
