import { useMemo, useState } from "react";
import { Link } from "wouter";
import rawDeals from "@/data/platform-deals.json";
import type { PlatformDeal } from "@/data/track-record";
import { formatTapeMoney } from "@/lib/format";
import { US_MAP_SHAPES, US_MAP_VIEWBOX } from "./us-map-shapes";

const deals = rawDeals as PlatformDeal[];

const STATE_NAMES: Record<string, string> = {
  AL: "Alabama", AZ: "Arizona", FL: "Florida", GA: "Georgia", IA: "Iowa", IN: "Indiana",
  KS: "Kansas", KY: "Kentucky", MS: "Mississippi", NC: "North Carolina", NY: "New York",
  OH: "Ohio", OK: "Oklahoma", OR: "Oregon", SC: "South Carolina", TN: "Tennessee",
  TX: "Texas", VA: "Virginia",
};

type StateSummary = { st: string; name: string; count: number; net: number; topSales: PlatformDeal[] };

function summarize(): StateSummary[] {
  const byState = new Map<string, PlatformDeal[]>();
  deals.forEach((deal) => byState.set(deal.st, [...(byState.get(deal.st) ?? []), deal]));
  return Array.from(byState.entries())
    .map(([st, list]) => ({
      st,
      name: STATE_NAMES[st] ?? st,
      count: list.length,
      net: list.reduce((sum, d) => sum + d.net, 0),
      // Strongest results first, so the panel opens on a real win.
      topSales: list.filter((d) => d.net > 0).sort((a, b) => b.net - a.net).slice(0, 3),
    }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

export function StateMap() {
  const states = useMemo(summarize, []);
  const [active, setActive] = useState(states[0]?.st ?? "GA");
  const current = states.find((s) => s.st === active) ?? states[0];
  const maxCount = Math.max(...states.map((s) => s.count));
  const counts = new Map(states.map((s) => [s.st, s.count]));

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1.45fr_1fr] lg:gap-16">
      <svg viewBox={US_MAP_VIEWBOX} role="group" aria-label="SSP closed sales by state" className="w-full">
        {US_MAP_SHAPES.map((shape, index) => {
          const st = shape.st;
          const isActive = st === active;
          const fill = isActive ? "#8f2418" : st ? "#2b2b2d" : "#1b1b1c";
          return (
            <g
              key={`${st ?? "x"}-${index}`}
              {...(st
                ? {
                    role: "button",
                    tabIndex: 0,
                    "aria-label": STATE_NAMES[st] ?? st,
                    "aria-pressed": isActive,
                    onClick: () => setActive(st),
                    onKeyDown: (e: React.KeyboardEvent) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActive(st);
                      }
                    },
                    className: "cursor-pointer outline-none [&:focus-visible>path]:stroke-[#e8432d]",
                  }
                : {})}
            >
              <path d={shape.d} fill={fill} stroke={isActive ? "#e8432d" : "#0a0a0a"} strokeWidth={isActive ? 1.6 : 1} className="transition-colors hover:brightness-125" />
              {st && shape.c ? (
                <circle
                  cx={shape.c[0]}
                  cy={shape.c[1]}
                  r={4 + 6 * Math.sqrt((counts.get(st) ?? 0) / maxCount)}
                  fill={isActive ? "#ffffff" : "#e8432d"}
                  stroke={isActive ? "#e8432d" : "rgba(232,67,45,0.35)"}
                  strokeWidth={isActive ? 3 : 5}
                  pointerEvents="none"
                />
              ) : null}
            </g>
          );
        })}
      </svg>

      <div>
        <label className="sr-only" htmlFor="state-select">Choose a state</label>
        <select
          id="state-select"
          value={active}
          onChange={(e) => setActive(e.target.value)}
          className="min-h-11 rounded-full border border-white/20 bg-[#141415] px-5 text-sm font-medium text-white"
        >
          {states.map((s) => (
            <option key={s.st} value={s.st}>{s.name}</option>
          ))}
        </select>
        <h3 className="mb-6 mt-6 text-[clamp(30px,3vw,42px)] font-semibold tracking-[-0.04em] text-white">{current.name}</h3>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <div className="text-[clamp(28px,2.6vw,36px)] font-semibold tracking-[-0.04em] text-white">{current.count}</div>
            <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/55">Closed sales</div>
          </div>
          <div>
            <div className="text-[clamp(28px,2.6vw,36px)] font-semibold tracking-[-0.04em] text-white">{formatTapeMoney(current.net)}</div>
            <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/55">Net project result</div>
          </div>
        </div>
        {current.topSales.length ? (
          <div className="mt-8">
            <div className="border-b border-white/15 pb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-white/70">Top profitable sales</div>
            {current.topSales.map((sale) => (
              <div key={sale.id} className="flex justify-between border-b border-white/10 py-3.5 text-sm text-white">
                <span>{sale.city} · {sale.st}</span>
                <span className="font-semibold">{formatTapeMoney(sale.net)}</span>
              </div>
            ))}
          </div>
        ) : null}
        <Link href="/track-record" className="mt-7 inline-block border-b border-white text-sm font-semibold text-white hover:border-[#e8432d] hover:text-[#ff5945]">
          See every sale on the track record →
        </Link>
      </div>
    </div>
  );
}
