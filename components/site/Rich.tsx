/** Words between *asterisks* are set in the accent italic. */
export default function Rich({ text, em = "text-forest" }: { text: string; em?: string }) {
  return <>{text.split("*").map((part, i) => (i % 2 ? <em key={i} className={em}>{part}</em> : part))}</>;
}
