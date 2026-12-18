"use client";

import { m, useReducedMotion } from "framer-motion";
import { BrainCircuit, Search, ShieldCheck, UserCheck, type LucideIcon } from "lucide-react";
import { useEffect, useState } from "react";

type Step = {
  key: string;
  title: string;
  desc: string;
  done: string;
  Icon: LucideIcon;
};

const STEPS: Step[] = [
  { key: "retrieve", title: "Retrieve", desc: "Find the right sources", done: "ok", Icon: Search },
  {
    key: "reason",
    title: "Reason",
    desc: "Draft an answer from them",
    done: "ok",
    Icon: BrainCircuit,
  },
  {
    key: "guardrail",
    title: "Guardrail",
    desc: "Check access and policy",
    done: "pass",
    Icon: ShieldCheck,
  },
  {
    key: "approval",
    title: "Human approval",
    desc: "A person signs off",
    done: "approved",
    Icon: UserCheck,
  },
];

const NODE_H = 76;

type Orientation = "h" | "v";

/** Node geometry for each orientation. Everything is computed so both layouts share one renderer. */
function layout(o: Orientation) {
  if (o === "h") {
    const lefts = [56, 296, 536, 776];
    return {
      width: 1070,
      height: 140,
      nodeW: 200,
      start: { x: 16, y: 48 },
      end: { x: 1046, y: 48 },
      nodes: lefts.map((x) => ({ x, y: 10 })),
      statusAt: (n: { x: number; y: number }) => ({ x: n.x + 16, y: n.y + NODE_H + 26 }),
    };
  }
  const tops = [40, 168, 296, 424];
  return {
    width: 340,
    height: 580,
    nodeW: 300,
    start: { x: 170, y: 14 },
    end: { x: 170, y: 566 },
    nodes: tops.map((y) => ({ x: 20, y })),
    statusAt: (n: { x: number; y: number }) => ({ x: n.x + 16, y: n.y + NODE_H + 26 }),
  };
}

type Phase = "pending" | "active" | "done";

function phaseOf(step: number, i: number): Phase {
  if (step > i) return "done";
  if (step === i) return "active";
  return "pending";
}

const phaseColor: Record<Phase, string> = {
  pending: "var(--faint)",
  active: "var(--accent)",
  done: "var(--ok)",
};

function statusText(s: Step, phase: Phase) {
  return phase === "done" ? s.done : phase === "active" ? "running" : "queued";
}

function Trace({ orientation, step }: { orientation: Orientation; step: number }) {
  const g = layout(orientation);
  const horizontal = orientation === "h";

  // Where a line enters and leaves each node.
  const entry = g.nodes.map((n) =>
    horizontal ? { x: n.x, y: n.y + NODE_H / 2 } : { x: n.x + g.nodeW / 2, y: n.y },
  );
  const exit = g.nodes.map((n) =>
    horizontal
      ? { x: n.x + g.nodeW, y: n.y + NODE_H / 2 }
      : { x: n.x + g.nodeW / 2, y: n.y + NODE_H },
  );
  const segments = [
    { from: g.start, to: entry[0]! },
    { from: exit[0]!, to: entry[1]! },
    { from: exit[1]!, to: entry[2]! },
    { from: exit[2]!, to: entry[3]! },
    { from: exit[3]!, to: g.end },
  ];
  // The packet sits at node i's entry while step is i, and at the end once the trace is complete.
  const stops = [...entry, g.end];
  const packet = stops[Math.min(step, 4)]!;

  return (
    <svg
      viewBox={`0 0 ${g.width} ${g.height}`}
      className="h-auto w-full"
      role={horizontal ? "img" : undefined}
      aria-hidden={horizontal ? undefined : true}
      aria-label={
        horizontal
          ? "Request trace: retrieve, reason, guardrail, then human approval. Each stage reports its status."
          : undefined
      }
    >
      {segments.map((seg, i) => {
        const reached = step >= i;
        return (
          <line
            key={i}
            x1={seg.from.x}
            y1={seg.from.y}
            x2={seg.to.x}
            y2={seg.to.y}
            strokeWidth={2}
            strokeDasharray={reached ? undefined : "5 5"}
            style={{
              stroke: reached ? "var(--accent)" : "var(--line-strong)",
              transition: "stroke 400ms ease",
            }}
          />
        );
      })}

      {/* terminals */}
      <circle
        cx={g.start.x}
        cy={g.start.y}
        r={5}
        fill="var(--bg)"
        stroke="var(--accent)"
        strokeWidth={2}
      />
      <circle
        cx={g.end.x}
        cy={g.end.y}
        r={5}
        fill={step >= 4 ? "var(--ok)" : "var(--bg)"}
        stroke={step >= 4 ? "var(--ok)" : "var(--line-strong)"}
        strokeWidth={2}
      />
      {orientation === "h" ? (
        <>
          <text className="trace-text-end" x={2} y={g.start.y - 16}>
            request
          </text>
          <text className="trace-text-end" x={g.width - 2} y={g.end.y - 16} textAnchor="end">
            response
          </text>
        </>
      ) : (
        <>
          <text className="trace-text-end" x={g.start.x + 14} y={g.start.y + 4}>
            request
          </text>
          <text className="trace-text-end" x={g.end.x + 14} y={g.end.y + 4}>
            response
          </text>
        </>
      )}

      {/* nodes */}
      {STEPS.map((s, i) => {
        const n = g.nodes[i]!;
        const phase = phaseOf(step, i);
        const st = g.statusAt(n);
        return (
          <g key={s.key}>
            <rect
              x={n.x}
              y={n.y}
              width={g.nodeW}
              height={NODE_H}
              rx={4}
              fill="var(--panel)"
              style={{
                stroke: phase === "pending" ? "var(--line-strong)" : phaseColor[phase],
                transition: "stroke 400ms ease",
              }}
              strokeWidth={1.5}
            />
            <s.Icon
              x={n.x + 16}
              y={n.y + 14}
              width={22}
              height={22}
              strokeWidth={1.6}
              color="var(--text)"
            />
            <text className="trace-text-title" x={n.x + 48} y={n.y + 31}>
              {s.title}
            </text>
            <text className="trace-text-desc" x={n.x + 16} y={n.y + 59}>
              {s.desc}
            </text>
            <circle
              cx={st.x + 4}
              cy={st.y - 4}
              r={4}
              style={{ fill: phaseColor[phase], transition: "fill 400ms ease" }}
            />
            <text
              className="trace-text-status"
              x={st.x + 16}
              y={st.y}
              style={{ fill: phaseColor[phase] }}
            >
              status: {statusText(s, phase)}
            </text>
          </g>
        );
      })}

      {/* the packet travelling through the trace */}
      <m.circle
        r={6}
        fill="var(--accent)"
        initial={false}
        animate={{ cx: packet.x, cy: packet.y }}
        transition={{ duration: step === 0 ? 0 : 0.6, ease: [0.22, 0.61, 0.36, 1] }}
      />
    </svg>
  );
}

/**
 * The hero's signature element: a request moving through retrieve, reason, guardrail and human approval.
 * The server markup shows the finished trace, so it reads without animation. With motion allowed,
 * the trace runs once from the start after hydration; with reduced motion it stays finished.
 */
export function RequestTrace() {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(4);

  useEffect(() => {
    if (reduce) return;
    let i = 0;
    let id: ReturnType<typeof setInterval> | undefined;
    // Start on the next tick so the finished trace is what the server and first paint show.
    const start = setTimeout(() => {
      setStep(0);
      id = setInterval(() => {
        i += 1;
        setStep(i);
        if (i >= 4) clearInterval(id);
      }, 850);
    }, 0);
    return () => {
      clearTimeout(start);
      clearInterval(id);
    };
  }, [reduce]);

  return (
    <figure className="border border-line bg-panel">
      <div className="mono flex flex-col gap-1 border-b border-line px-4 py-3 text-muted sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <span>request trace</span>
        <span className="text-faint">illustrative, not live data</span>
      </div>
      <div className="px-4 py-6 md:px-6 md:py-8">
        <div className="hidden md:block">
          <Trace orientation="h" step={step} />
        </div>
        <div className="mx-auto max-w-[340px] md:hidden">
          <Trace orientation="v" step={step} />
        </div>
      </div>
      <figcaption className="sr-only">
        How I design an LLM feature: retrieve the right sources, reason over them, check the result
        against access and policy rules, then wait for a person to approve it.
      </figcaption>
      <ol className="sr-only">
        {STEPS.map((s) => (
          <li key={s.key}>
            {s.title}: {s.desc}. Status: {s.done}.
          </li>
        ))}
      </ol>
    </figure>
  );
}
