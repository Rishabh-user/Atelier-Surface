/** Article paragraphs: "- " lines become a bulleted list, "| a | b" lines a table with the first row as its heading. */
export default function Body({ lines }: { lines: string[] }) {
  const blocks: { type: "p" | "ul" | "table"; rows: string[] }[] = [];
  for (const line of lines.filter((l) => l.trim())) {
    const type = line.startsWith("- ") ? "ul" : line.startsWith("|") ? "table" : "p";
    const last = blocks.at(-1);
    if (type !== "p" && last?.type === type) last.rows.push(line);
    else blocks.push({ type, rows: [line] });
  }
  const cells = (row: string) => row.replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
  const text = "text-[17px] leading-[1.8] text-foreground/85";

  return blocks.map((b, i) => {
    if (b.type === "ul")
      return (
        <ul key={i} className={`mt-4 list-disc space-y-2 pl-5 ${text}`}>
          {b.rows.map((r) => <li key={r}>{r.slice(2)}</li>)}
        </ul>
      );
    if (b.type === "table") {
      const [head, ...rows] = b.rows.map(cells);
      return (
        <div key={i} className="mt-5 overflow-x-auto">
          <table className="w-full border-collapse text-left text-[15px]">
            <thead>
              <tr>{head.map((h) => <th key={h} className="border-b border-ink/30 py-3 pr-4 font-medium">{h}</th>)}</tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.join()}>{r.map((c, k) => <td key={k} className="border-b border-line py-3 pr-4">{c}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
    return <p key={i} className={`mt-4 ${text}`}>{b.rows[0]}</p>;
  });
}
