import "server-only";
import { sql } from "./db";
import { PROJECT_TAGS, type Color, type Option } from "./schema";

const PALETTE: Color[] = ["blue", "purple", "green", "orange", "pink", "red", "yellow", "brown", "gray"];

export const colorFor = (name: string): Color => PALETTE[[...name].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) >>> 0, 7) % PALETTE.length];

export function projectTags(): Option[] {
  const known = new Set(PROJECT_TAGS.map((t) => t.name));
  const extra = new Set<string>();
  const rows = sql.prepare("SELECT db, props FROM pages WHERE archived = 0 AND db IN ('tarefas', 'documentos', 'projetos')").all() as { db: string; props: string }[];
  for (const r of rows) {
    const p = JSON.parse(r.props) as Record<string, unknown>;
    const v = r.db === "projetos" ? p.etiqueta : p.projeto;
    if (typeof v === "string" && v.trim() && !known.has(v)) extra.add(v);
  }
  return [...PROJECT_TAGS, ...[...extra].sort((a, b) => a.localeCompare(b, "pt")).map((name) => ({ name, color: colorFor(name) }))];
}
