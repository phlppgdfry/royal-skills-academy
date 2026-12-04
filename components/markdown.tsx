import Link from "next/link";
import { Fragment, type ReactNode } from "react";

function inline(text: string): ReactNode {
  return text
    .split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g)
    .map((part, i) => {
      if (part.startsWith("**"))
        return <strong key={i}>{part.slice(2, -2)}</strong>;
      if (part.startsWith("`")) return <code key={i}>{part.slice(1, -1)}</code>;
      const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (link) {
        if (link[2].includes("ASSESSMENT.md"))
          return <span key={i}>de zelfbeoordeling hieronder</span>;
        return (
          <Link
            key={i}
            href={link[2].startsWith("https://") ? link[2] : "/sources/"}
          >
            {link[1]}
          </Link>
        );
      }
      return <Fragment key={i}>{part}</Fragment>;
    });
}

/** Trusted repository Markdown only; never inject raw HTML or execute content. */
export function Markdown({ text }: { text: string }) {
  return (
    <>
      {text.split(/\n\s*\n/).map((block, i) => {
        if (block.startsWith("- "))
          return (
            <ul key={i}>
              {block.split("\n").map((line, j) => (
                <li key={j}>{inline(line.replace(/^- /, ""))}</li>
              ))}
            </ul>
          );
        return <p key={i}>{inline(block.replace(/\n/g, " "))}</p>;
      })}
    </>
  );
}
