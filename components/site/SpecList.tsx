/** Label/value technical specification table. */
export default function SpecList({ items }: { items: { label: string; value: string }[] }) {
  return (
    <dl className="divide-y divide-line border-y border-line">
      {items.map((s) => (
        <div key={s.label} className="grid grid-cols-[140px_1fr] gap-4 py-4 text-[15px]">
          <dt className="eyebrow text-sage">{s.label}</dt>
          <dd className="text-ink">{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}
