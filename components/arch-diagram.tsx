import { useId } from "react";
import type { Architecture } from "@/lib/content/schema";

const COL_W = 164;
const NODE_H = 64;
const GAP_X = 76;
const GAP_Y = 44;
const PAD_X = 8;
const PAD_Y = 26;

/**
 * Simple architecture diagram drawn from content: nodes on a column/row grid, elbow arrows.
 * A plain ordered list below the diagram (shown on small screens) carries the same information.
 */
export function ArchDiagram({ arch, title }: { arch: Architecture; title: string }) {
  const uid = useId();
  const marker = `arrow-${uid.replace(/[^a-zA-Z0-9]/g, "")}`;
  const maxCol = Math.max(...arch.nodes.map((n) => n.col));
  const maxRow = Math.max(...arch.nodes.map((n) => n.row));
  const width = PAD_X * 2 + (maxCol + 1) * COL_W + maxCol * GAP_X;
  const height = PAD_Y * 2 + maxRow * (NODE_H + GAP_Y) + NODE_H;

  const pos = (id: string) => {
    const n = arch.nodes.find((x) => x.id === id);
    if (!n) throw new Error(`Architecture edge references unknown node "${id}"`);
    return { x: PAD_X + n.col * (COL_W + GAP_X), y: PAD_Y + n.row * (NODE_H + GAP_Y) };
  };
  const label = (id: string) => arch.nodes.find((n) => n.id === id)?.label ?? id;

  const summary = arch.edges.map(
    (e) => `${label(e.from)} to ${label(e.to)}${e.label ? ` (${e.label})` : ""}`,
  );

  return (
    <figure>
      <div
        className="hidden overflow-x-auto rounded-2xl border border-line bg-bg/60 md:block"
        tabIndex={0}
        role="region"
        aria-label={`${title} architecture diagram`}
      >
        <svg
          viewBox={`0 0 ${width} ${height}`}
          width={width}
          height={height}
          className="mx-auto block h-auto w-full min-w-[640px] p-4"
          role="img"
          aria-label={`${title} architecture. ${summary.join(". ")}.`}
        >
          <defs>
            <marker
              id={marker}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path
                d="M1 1 L9 5 L1 9"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </marker>
          </defs>

          {arch.edges.map((e, i) => {
            const a = pos(e.from);
            const b = pos(e.to);
            const x1 = a.x + COL_W;
            const y1 = a.y + NODE_H / 2;
            const x2 = b.x;
            const y2 = b.y + NODE_H / 2;
            const midX = x1 + GAP_X / 2;
            const d =
              y1 === y2 ? `M${x1} ${y1} H${x2 - 2}` : `M${x1} ${y1} H${midX} V${y2} H${x2 - 2}`;
            const straight = y1 === y2;
            const lx = straight ? (x1 + x2) / 2 : midX + 8;
            const ly = straight ? y2 - 8 : (y1 + y2) / 2 + 4;
            return (
              <g key={i}>
                <path
                  d={d}
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="1.6"
                  markerEnd={`url(#${marker})`}
                />
                {e.label ? (
                  <text
                    className="arch-edge-label"
                    x={lx}
                    y={ly}
                    textAnchor={straight ? "middle" : "start"}
                  >
                    {e.label}
                  </text>
                ) : null}
              </g>
            );
          })}

          {arch.nodes.map((n) => {
            const p = pos(n.id);
            return (
              <g key={n.id}>
                <rect
                  x={p.x}
                  y={p.y}
                  width={COL_W}
                  height={NODE_H}
                  rx={3}
                  fill="var(--panel-2)"
                  stroke="var(--line-strong)"
                  strokeWidth="1.5"
                />
                <text className="arch-node-label" x={p.x + 14} y={p.y + 27}>
                  {n.label}
                </text>
                <text className="arch-node-sub" x={p.x + 14} y={p.y + 48}>
                  {n.sub}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <ol className="mono space-y-2 text-muted md:hidden">
        {summary.map((line) => (
          <li key={line} className="border-l-2 border-line border-l-[var(--accent)] pl-3">
            {line}
          </li>
        ))}
      </ol>
      <figcaption className="mt-3 text-base text-muted">{arch.caption}</figcaption>
    </figure>
  );
}
