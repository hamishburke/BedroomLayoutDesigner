const LINK = /\[([^\]]+)\]\(([^)]+)\)/g;

/** Renders plain text that may contain [label](href) links. */
export default function RichText({ text }: { text: string }) {
  const parts = [];
  let last = 0;
  for (const match of text.matchAll(LINK)) {
    parts.push(text.slice(last, match.index));
    parts.push(
      <a key={match.index} href={match[2]}>
        {match[1]}
      </a>
    );
    last = match.index + match[0].length;
  }
  parts.push(text.slice(last));
  return <>{parts}</>;
}
