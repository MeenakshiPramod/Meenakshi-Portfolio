"use client";

import { useState } from "react";
import { BurgerButton } from "./buttons/burger-button";
import { CmdButton } from "./buttons/cmd-button";
import { SegTab } from "./buttons/seg-tab";
import { KeyButton, type KeyState } from "./buttons/key-button";
import { PingButton } from "./buttons/ping-button";
import { TileButton } from "./buttons/tile-button";
import { Icon } from "./icon";

/** Interactive wrappers so the styleguide can show stateful buttons. Development only. */
export function KeyDemo() {
  const [state, setState] = useState<KeyState>("idle");
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setState("sending");
        setTimeout(() => setState("sent"), 900);
        setTimeout(() => setState("idle"), 2800);
      }}
    >
      <KeyButton state={state} />
    </form>
  );
}

export function PingDemo() {
  const [pending, setPending] = useState(false);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setPending(true);
        setTimeout(() => setPending(false), 2400);
      }}
    >
      <PingButton pending={pending} />
    </form>
  );
}

export function TileDemo() {
  const [on, setOn] = useState(true);
  return (
    <TileButton pressed={on} onSelect={() => setOn((v) => !v)}>
      <Icon name="si:python" size={18} /> Python
    </TileButton>
  );
}

export function BurgerDemo() {
  const [open, setOpen] = useState(false);
  return <BurgerButton expanded={open} controls="none" onClick={() => setOpen((o) => !o)} />;
}

export function SegDemo() {
  const [tab, setTab] = useState(0);
  const labels = ["Models", "Security", "Edge"];
  return (
    <div
      role="tablist"
      aria-label="Demo tabs"
      className="inline-flex gap-1 rounded-[28px] border border-line bg-panel p-1.5"
    >
      {labels.map((l, i) => (
        <SegTab
          key={l}
          id={`sg-tab-${i}`}
          controls="sg-panel"
          selected={tab === i}
          onSelect={() => setTab(i)}
          count={i + 2}
        >
          {l}
        </SegTab>
      ))}
    </div>
  );
}

export function CmdDemo() {
  return <CmdButton onOpen={() => {}} />;
}
