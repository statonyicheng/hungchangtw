import { Fragment } from "react";

// Phrases that must never be split across lines: dates, numbers with units,
// registration / certificate numbers, phone numbers and the street address.
const KEEP = new RegExp(
  [
    String.raw`民國\s*\d+\s*年(?:\s*\d+\s*月(?:\s*\d+\s*日)?)?`,
    String.raw`第\s*[A-Z0-9]+\s*號(?:\s*\(換\))?`,
    String.raw`\d{4,}\s*號`,
    String.raw`\(\d{2}\)\s*\d{3}-\d{4}`,
    String.raw`新臺幣\s*\d+\s*萬元(?:整)?`,
    String.raw`\d+\s*(?:小時|年|位|國|萬元)`,
    String.raw`延平路\s*\d+\s*之\s*\d+\s*號\s*\d+\s*樓`,
    String.raw`[A-Z][A-Za-z\-]+ [A-Z][A-Za-z\-]+`,
  ].join("|"),
  "g",
);

/** Chinese text: lines may only break after punctuation or at a "|" mark, never mid-phrase. Latin-only parts wrap normally. */
export function Phrases({ children }: { children: string }) {
  // "|" marks an extra allowed break point and is not displayed.
  const parts = children.split(/\||(?<=[、：，。；・／/])/);
  return (
    <Fragment>
      {parts.filter(Boolean).map((p, i) => {
        // A space inside a nowrap span is not a break point, so keep the edge spaces outside.
        const text = p.trim();
        const keep = /[\u4e00-\u9fff]|^\(?\d[\d()\s-]+。?$|^\(\d/.test(text);
        return (
          <Fragment key={i}>
            {p.startsWith(" ") && " "}
            {text && <span className={keep ? "whitespace-nowrap" : undefined}>{text}</span>}
            {text && p.endsWith(" ") && " "}
          </Fragment>
        );
      })}
    </Fragment>
  );
}

/** Renders text with protected phrases wrapped in nowrap spans. */
export function Nb({ children }: { children: string }) {
  const out: React.ReactNode[] = [];
  let last = 0;
  for (const m of children.matchAll(KEEP)) {
    const i = m.index ?? 0;
    if (i > last) out.push(children.slice(last, i));
    out.push(
      <span key={i} className="whitespace-nowrap">
        {m[0]}
      </span>,
    );
    last = i + m[0].length;
  }
  if (last < children.length) out.push(children.slice(last));
  return <Fragment>{out}</Fragment>;
}
