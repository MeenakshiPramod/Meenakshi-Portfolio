"use client";

import { AnimatePresence, m } from "framer-motion";
import Link from "next/link";
import { useId, useState } from "react";
import { Icon } from "../icon";
import { SegTab } from "../buttons/seg-tab";
import { TileButton } from "../buttons/tile-button";
import type { SkillGroup } from "@/lib/content/schema";

export type SkillView = {
  id: string;
  label: string;
  group: string;
  icon: string;
  usedIn: { title: string; href: string | null; note: string; kind: string }[];
};

const linkClass = "font-semibold underline decoration-[var(--accent)] underline-offset-4";

function Where({ u }: { u: SkillView["usedIn"][number] }) {
  if (!u.href) return <span className="font-semibold">{u.title}</span>;
  return u.href.startsWith("http") ? (
    <a href={u.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
      {u.title}
    </a>
  ) : (
    <Link href={u.href} className={linkClass}>
      {u.title}
    </Link>
  );
}

/**
 * Skill groups as tabs. Pick a group, then a skill: the panel on the right says where it was used
 * (a real job, project or certification). Nothing is rated.
 */
export function SkillsGrid({ groups, skills }: { groups: SkillGroup[]; skills: SkillView[] }) {
  const base = useId();
  const [groupId, setGroupId] = useState(groups[0]?.id ?? "");
  const [picked, setPicked] = useState<Record<string, string>>({});

  const group = groups.find((g) => g.id === groupId) ?? groups[0];
  const inGroup = skills.filter((s) => s.group === group?.id);
  const selected =
    inGroup.find((s) => s.id === picked[group?.id ?? ""]) ??
    inGroup.find((s) => s.usedIn.length > 0) ??
    inGroup[0];
  const panelId = `${base}-panel`;
  const detailId = `${base}-detail`;

  function onTabKey(e: React.KeyboardEvent, index: number) {
    const last = groups.length - 1;
    const to =
      e.key === "ArrowRight"
        ? index === last
          ? 0
          : index + 1
        : e.key === "ArrowLeft"
          ? index === 0
            ? last
            : index - 1
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? last
              : -1;
    if (to < 0) return;
    e.preventDefault();
    const next = groups[to];
    if (!next) return;
    setGroupId(next.id);
    document.getElementById(`${base}-tab-${next.id}`)?.focus();
  }

  if (!group) return null;

  return (
    <div>
      <div
        role="tablist"
        aria-label="Skill groups"
        className="inline-flex max-w-full flex-wrap gap-1 rounded-[28px] border border-line bg-panel p-1.5"
      >
        {groups.map((g, i) => (
          <SegTab
            key={g.id}
            id={`${base}-tab-${g.id}`}
            controls={panelId}
            selected={g.id === group.id}
            onSelect={() => setGroupId(g.id)}
            onKeyDown={(e) => onTabKey(e, i)}
            count={skills.filter((s) => s.group === g.id).length}
          >
            {g.title}
          </SegTab>
        ))}
      </div>

      <div id={panelId} role="tabpanel" aria-labelledby={`${base}-tab-${group.id}`} tabIndex={-1}>
        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={group.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 0.61, 0.36, 1] }}
            className="mt-8 grid gap-6 md:grid-cols-12 md:gap-x-8"
          >
            <div className="md:col-span-7">
              <p className="max-w-[52ch] text-lg text-muted">{group.blurb}</p>
              <ul className="mt-7 flex flex-wrap gap-2.5" aria-label={`${group.title} skills`}>
                {inGroup.map((s) => (
                  <li key={s.id}>
                    <TileButton
                      pressed={s.id === selected?.id}
                      onSelect={() => setPicked((p) => ({ ...p, [group.id]: s.id }))}
                      onPreview={() => setPicked((p) => ({ ...p, [group.id]: s.id }))}
                      describedBy={detailId}
                    >
                      <Icon name={s.icon} size={18} />
                      {s.label}
                    </TileButton>
                  </li>
                ))}
              </ul>
            </div>

            <div
              id={detailId}
              aria-live="polite"
              className="card self-start p-6 md:col-span-5 md:p-7"
            >
              {selected ? (
                <>
                  <p className="mono flex items-center gap-2 text-faint">
                    <Icon name={selected.icon} size={15} />
                    where I used {selected.label}
                  </p>
                  {selected.usedIn.length > 0 ? (
                    <ul className="mt-5 space-y-5">
                      {selected.usedIn.map((u) => (
                        <li key={`${u.kind}-${u.title}`}>
                          <Where u={u} />
                          <span className="mt-1 block max-w-[52ch] text-muted">{u.note}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-5 max-w-[52ch] text-muted">
                      This is on my resume. A project that shows it will appear here.
                    </p>
                  )}
                </>
              ) : null}
            </div>
          </m.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
