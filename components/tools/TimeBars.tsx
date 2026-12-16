/**
 * Horizontal bars with the number printed beside each one. One measure, one colour,
 * and every value is readable text, so it works without hovering, in print and for
 * screen readers. A missing value says so instead of drawing a zero.
 */
export type Bar = { label: string; value: number | null; text: string; strong?: boolean };

/** `max` fixes the scale, e.g. 100 for percentages. Without it the longest bar fills the width. */
export function TimeBars({ caption, bars, max: top }: { caption: string; bars: Bar[]; max?: number }) {
  const max = top ?? Math.max(1, ...bars.map((b) => b.value ?? 0));
  return (
    <ul aria-label={caption} className="space-y-2">
      {bars.map((b) => (
        <li key={b.label} className="grid grid-cols-[6.5rem_1fr] items-center gap-3 text-sm sm:grid-cols-[9rem_1fr]">
          <span className={b.strong ? 'font-semibold text-ink-900' : 'text-ink-600'}>{b.label}</span>
          <span className="flex min-w-0 items-center gap-2">
            {b.value !== null ? (
              <span
                aria-hidden="true"
                className="h-3 shrink-0 rounded-r bg-gold-500"
                style={{ width: `calc((100% - 5.5rem) * ${(b.value / max).toFixed(4)})`, minWidth: 2 }}
              />
            ) : null}
            <span className={`whitespace-nowrap tabular-nums ${b.strong ? 'font-semibold text-ink-900' : 'text-ink-600'}`}>{b.text}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
