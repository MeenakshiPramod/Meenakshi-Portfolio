"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { Icon } from "../icon";
import { TileButton } from "../buttons/tile-button";
import type { SkillGroup } from "@/lib/content/schema";

export type SkillView = {
  id: string;
  label: string;
  group: string;
  icon: string;
  usedIn: { title: string; href: string | null; note: string; kind: string }[];
};

function GroupBlock({ group, skills }: { group: SkillGroup; skills: SkillView[] }) {
  const first = skills.find((s) => s.usedIn.length > 0) ?? skills[0];
  const [selectedId, setSelectedId] = useState(first?.id ?? "");
  const panelId = useId();
  const selected = skills.find((s) => s.id === selectedId) ?? first;

  return (
    <div className="grid gap-6 border-t border-line py-10 md:grid-cols-12 md:gap-x-6">
      <div className="md:col-span-3">
        <h3 className="display text-2xl md:text-3xl">{group.title}</h3>
        <p className="mt-2 max-w-[30ch] text-base text-muted">{group.blurb}</p>
      </div>

      <div className="md:col-span-9">
        <ul className="flex flex-wrap gap-2.5" aria-label={`${group.title} skills`}>
          {skills.map((s) => (
            <li key={s.id}>
              <TileButton
                pressed={s.id === selected?.id}
                onSelect={() => setSelectedId(s.id)}
                onPreview={() => setSelectedId(s.id)}
                describedBy={panelId}
              >
                <Icon name={s.icon} size={18} />
                {s.label}
              </TileButton>
            </li>
          ))}
        </ul>

        <div
          id={panelId}
          aria-live="polite"
          className="mt-5 border-l-2 border-line border-l-[var(--accent)] bg-panel px-5 py-4"
        >
          {selected ? (
            <>
              <p className="mono text-faint">where I used {selected.label}</p>
              {selected.usedIn.length > 0 ? (
                <ul className="mt-3 space-y-3">
                  {selected.usedIn.map((u) => (
                    <li key={`${u.kind}-${u.title}`}>
                      {u.href ? (
                        u.href.startsWith("http") ? (
                          <a
                            href={u.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold underline decoration-[var(--accent)] underline-offset-4"
                          >
                            {u.title}
                          </a>
                        ) : (
                          <Link
                            href={u.href}
                            className="font-semibold underline decoration-[var(--accent)] underline-offset-4"
                          >
                            {u.title}
                          </Link>
                        )
                      ) : (
                        <span className="font-semibold">{u.title}</span>
                      )}
                      <span className="block max-w-[64ch] text-muted">{u.note}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 max-w-[64ch] text-muted">
                  This is on my resume. A project that shows it will appear here.
                </p>
              )}
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export function SkillsGrid({ groups, skills }: { groups: SkillGroup[]; skills: SkillView[] }) {
  return (
    <div>
      {groups.map((g) => (
        <GroupBlock key={g.id} group={g} skills={skills.filter((s) => s.group === g.id)} />
      ))}
    </div>
  );
}
