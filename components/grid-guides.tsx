/** Twelve faint column guides, like a plotting grid. Decorative only. */
export function GridGuides() {
  return (
    <div className="grid-guides wrap" aria-hidden="true">
      <div>
        {Array.from({ length: 12 }, (_, i) => (
          <span key={i} className={i >= 4 ? "hidden md:block" : ""} />
        ))}
      </div>
    </div>
  );
}
