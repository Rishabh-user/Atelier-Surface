import Link from "next/link";

const pattern = /\[([^\]]+)\]\(([^)\s]+)\)/g;

/** Stored text with `[label](href)` links. */
export default function LinkedText({ text, className = "underline underline-offset-4" }: { text: string; className?: string }) {
  // split() with two capture groups yields: text, label, href, text, …
  const parts = text.split(pattern);
  return (
    <>
      {parts.map((part, i) => {
        if (i % 3 === 0) return part;
        if (i % 3 === 2) return null;
        const href = parts[i + 1];
        const Tag = href.startsWith("/") ? Link : "a";
        return <Tag key={i} href={href} className={className}>{part}</Tag>;
      })}
    </>
  );
}

/** The same text without link markup, for structured data. */
export const plainText = (text: string) => text.replace(pattern, "$1");
