import { Icon } from "./icon";

export type MarqueeItem = { label: string; icon: string };

/**
 * A slow, pausable strip of the tools I work with. The second track is a decorative repeat
 * (aria-hidden) so the loop has no jump. With reduced motion it becomes a static wrapped list.
 */
export function Marquee({ items, label }: { items: MarqueeItem[]; label: string }) {
  const track = (hidden: boolean) => (
    <ul
      className="marquee__track"
      aria-hidden={hidden || undefined}
      aria-label={hidden ? undefined : label}
    >
      {items.map((t) => (
        <li key={t.label} className="chip">
          <Icon name={t.icon} size={16} />
          {t.label}
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee">
      {track(false)}
      {track(true)}
    </div>
  );
}
