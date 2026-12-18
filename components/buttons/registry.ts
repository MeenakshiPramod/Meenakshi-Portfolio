/**
 * Registry of every button variant. The test in tests/buttons.test.ts fails if two entries
 * share a variant class, or if a component uses a btn- class that is not listed here.
 * The /styleguide page renders one example per entry.
 */
import { variant as sweep } from "./sweep-button";
import { variant as draw } from "./draw-link";
import { variant as key } from "./key-button";
import { variant as brackets } from "./bracket-link";
import { variant as orbit } from "./orbit-link";
import { variant as morph } from "./morph-toggle";
import { variant as dot } from "./dot-link";
import { variant as ring } from "./ring-button";
import { variant as notch } from "./notch-link";
import { variant as burger } from "./burger-button";
import { variant as tile } from "./tile-button";
import { variant as flip } from "./flip-copy";
import { variant as march } from "./march-button";
import { variant as slab } from "./slab-link";
import { variant as back } from "./back-link";
import { variant as next } from "./next-link";
import { variant as skip } from "./skip-link";
import { variant as ping } from "./ping-button";
import { variant as seg } from "./seg-tab";
import { variant as cmd } from "./cmd-button";

export type ButtonEntry = {
  id: string;
  name: string;
  variant: string;
  usedFor: string;
  motion: string;
  file: string;
};

export const buttonRegistry: ButtonEntry[] = [
  {
    id: "sweep",
    name: "View work",
    variant: sweep,
    usedFor: "Hero primary action",
    motion:
      "A pale band sweeps across the citron pill; the arrow drops. Pulled toward the pointer.",
    file: "sweep-button.tsx",
  },
  {
    id: "draw",
    name: "Download resume",
    variant: draw,
    usedFor: "Hero and resume page",
    motion: "An underline draws across; the arrow nudges down.",
    file: "draw-link.tsx",
  },
  {
    id: "key",
    name: "Send message",
    variant: key,
    usedFor: "Contact form submit",
    motion: "Presses in like a physical key; a sent state stays pressed.",
    file: "key-button.tsx",
  },
  {
    id: "brackets",
    name: "Project and credential links",
    variant: brackets,
    usedFor: "GitHub, live demo, credentials",
    motion: "Four corner brackets close in around the label.",
    file: "bracket-link.tsx",
  },
  {
    id: "orbit",
    name: "Social icons",
    variant: orbit,
    usedFor: "Hero, contact, footer",
    motion: "The circle tilts and a label appears.",
    file: "orbit-link.tsx",
  },
  {
    id: "morph",
    name: "Theme toggle",
    variant: morph,
    usedFor: "Header",
    motion: "A sun disc slides into a crescent; the rays fold away.",
    file: "morph-toggle.tsx",
  },
  {
    id: "dot",
    name: "Nav links",
    variant: dot,
    usedFor: "Header and footer",
    motion: "A pill slides under the label of the current section.",
    file: "dot-link.tsx",
  },
  {
    id: "ring",
    name: "Back to top",
    variant: ring,
    usedFor: "Fixed, bottom right",
    motion: "A ring fills with scroll progress.",
    file: "ring-button.tsx",
  },
  {
    id: "notch",
    name: "Get in touch",
    variant: notch,
    usedFor: "Header call to action",
    motion: "A pill whose corners tighten into a squircle.",
    file: "notch-link.tsx",
  },
  {
    id: "burger",
    name: "Menu",
    variant: burger,
    usedFor: "Header on mobile",
    motion: "Three bars fold into a cross.",
    file: "burger-button.tsx",
  },
  {
    id: "tile",
    name: "Skill tile",
    variant: tile,
    usedFor: "Skills grid",
    motion: "The icon lifts; the selected chip gets a citron dot.",
    file: "tile-button.tsx",
  },
  {
    id: "flip",
    name: "Copy email",
    variant: flip,
    usedFor: "Contact section",
    motion: "The label flips to Copied.",
    file: "flip-copy.tsx",
  },
  {
    id: "march",
    name: "Print resume",
    variant: march,
    usedFor: "Resume page",
    motion: "A dashed frame marches.",
    file: "march-button.tsx",
  },
  {
    id: "slab",
    name: "Read case study",
    variant: slab,
    usedFor: "Project rows",
    motion: "The label slides; a rule extends.",
    file: "slab-link.tsx",
  },
  {
    id: "back",
    name: "Back link",
    variant: back,
    usedFor: "Case study and resume pages",
    motion: "The arrow slides left.",
    file: "back-link.tsx",
  },
  {
    id: "next",
    name: "Next project",
    variant: next,
    usedFor: "End of a case study",
    motion: "The title shifts right; the arrow disc fills.",
    file: "next-link.tsx",
  },
  {
    id: "skip",
    name: "Skip to content",
    variant: skip,
    usedFor: "Top of every page",
    motion: "Drops in from the top edge on keyboard focus.",
    file: "skip-link.tsx",
  },
  {
    id: "ping",
    name: "Ask (phase 2)",
    variant: ping,
    usedFor: "Assistant, only when the flag is on",
    motion: "A ring pings while an answer is pending.",
    file: "ping-button.tsx",
  },
  {
    id: "seg",
    name: "Skill group tabs",
    variant: seg,
    usedFor: "Skills section",
    motion: "The selected segment fills with citron; arrow keys move between tabs.",
    file: "seg-tab.tsx",
  },
  {
    id: "cmd",
    name: "Search",
    variant: cmd,
    usedFor: "Header, opens the command palette",
    motion: "The keyboard hint key presses down on hover.",
    file: "cmd-button.tsx",
  },
];
