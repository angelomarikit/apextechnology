export type LegalBlock =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "h3"; text: string }
  | { type: "note"; text: string }
  | { type: "links"; items: { href: string; label: string }[] };

export type LegalSection = {
  id: string;
  title: string;
  blocks: LegalBlock[];
};
