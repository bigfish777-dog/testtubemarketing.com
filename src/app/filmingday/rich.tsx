import { Fragment, type ReactNode } from "react";

// Renders the light emphasis markup used in content.ts:
// **bold** for the line a skim reader should catch, _italic_ for an aside.
export function rich(text: string): ReactNode {
  return text.split(/(\*\*[^*]+\*\*|_[^_]+_)/g).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.length > 2 && part.startsWith("_") && part.endsWith("_")) return <em key={i}>{part.slice(1, -1)}</em>;
    return <Fragment key={i}>{part}</Fragment>;
  });
}
