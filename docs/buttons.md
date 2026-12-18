# Buttons

Every button and link-button has its own shape or motion. There are 20 variants. Each one lives in `components/buttons/`, exports its class name as `variant`, and is registered in `components/buttons/registry.ts`. The styles are in `app/buttons.css`.

## Rules

- No raw `<button>` or styled button-like `<a>` outside `components/buttons/`.
- Two buttons may not share a variant class. `tests/buttons.test.ts` fails if they do, if a component uses a `btn-` class that is not in the registry, or if a button removes its focus outline.
- Every button works from the keyboard and has a visible focus state. Focus uses the same accent outline everywhere, and the hover motion also runs on `:focus-visible`.
- Under `prefers-reduced-motion` the motion is removed and the end state (fill, underline, bracket) shows immediately.
- A live preview of every variant is at `/styleguide`. That route exists in development only and returns 404 in production.

## Variants

| Variant class  | Component       | Used for                          | Motion                                                                                 |
| -------------- | --------------- | --------------------------------- | -------------------------------------------------------------------------------------- |
| `btn-sweep`    | `sweep-button`  | Hero primary action               | A pale band sweeps across the citron pill; the arrow drops. Pulled toward the pointer. |
| `btn-draw`     | `draw-link`     | Hero and resume page download     | An underline draws across; the arrow nudges down.                                      |
| `btn-key`      | `key-button`    | Contact form submit               | Presses in like a physical key; the sent state stays pressed.                          |
| `btn-brackets` | `bracket-link`  | GitHub, live demo, credentials    | Four corner brackets close in around the label.                                        |
| `btn-orbit`    | `orbit-link`    | Social icons                      | The circle tilts and a label appears.                                                  |
| `btn-morph`    | `morph-toggle`  | Theme toggle                      | A sun disc slides into a crescent; the rays fold away.                                 |
| `btn-dot`      | `dot-link`      | Nav links                         | A pill slides under the label of the current section.                                  |
| `btn-ring`     | `ring-button`   | Back to top                       | A ring fills with scroll progress.                                                     |
| `btn-notch`    | `notch-link`    | Header call to action             | A pill whose corners tighten into a squircle.                                          |
| `btn-burger`   | `burger-button` | Mobile menu                       | Three bars fold into a cross.                                                          |
| `btn-tile`     | `tile-button`   | Skills grid                       | The icon lifts; the selected chip gets a citron dot.                                   |
| `btn-flip`     | `flip-copy`     | Copy email                        | The label flips to "Copied".                                                           |
| `btn-march`    | `march-button`  | Print resume                      | A dashed frame marches.                                                                |
| `btn-slab`     | `slab-link`     | Read case study                   | The label slides; a rule extends.                                                      |
| `btn-back`     | `back-link`     | Back to all projects              | The arrow slides left.                                                                 |
| `btn-next`     | `next-link`     | Next project                      | The title shifts right; the arrow disc fills.                                          |
| `btn-skip`     | `skip-link`     | Skip to content                   | Drops in from the top edge on keyboard focus.                                          |
| `btn-ping`     | `ping-button`   | Assistant (phase 2, flag off)     | A ring pings while an answer is pending.                                               |
| `btn-seg`      | `seg-tab`       | Skills section tabs               | The selected segment fills with citron; arrow keys move between tabs.                  |
| `btn-cmd`      | `cmd-button`    | Header, opens the command palette | The keyboard hint key presses down on hover.                                           |

## Adding a button

1. Create `components/buttons/<name>.tsx`, export `variant = "btn-<name>"`, and add its CSS to `app/buttons.css`.
2. Add an entry to `registry.ts`.
3. Run `npm test`. The uniqueness test will tell you if the class clashes.
