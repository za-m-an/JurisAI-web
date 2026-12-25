/**
 * Clause-priority contract trimmer for token optimization.
 *
 * Instead of blindly slicing a long contract at the character budget (which
 * drops late clauses like liability, indemnity, arbitration, and schedules),
 * this preserves the header block and HIGH-priority operative clauses,
 * dropping LOW-priority boilerplate first and MEDIUM clauses only if needed.
 */

const HEADER_KEEP_CHARS = 2_800;
const MIN_HIGH_CLAUSE_CHARS = 600;

const CLAUSE_HEADING_RE =
  /^(?:(?:Article|Section|Clause)\s+\d+(?:\.\d+)*[A-Za-z]?\.?|\d+(?:\.\d+)+\.?|\d+\.|SCHEDULE\b.*|ANNEX(?:URE)?\b.*|[A-Z][A-Z0-9 ,&/()'-]{4,60})(?=[ \t]+\S|\s*$)/;

const HIGH_PRIORITY_RE =
  /liabilit|indemn|penalt|liquidated|damages|non-compet|restrain|exclusiv|terminat|renew|governing law|jurisdiction|arbitrat|dispute|payment|price|fee|interest|guarant|surety|warrant|confidential|data|intellectual|force majeure|assign|schedule|annex|lease|deposit|tax|vat|stamp/i;

const LOW_PRIORITY_RE =
  /counterpart|headings?|entire agreement|notices?|severab|waiver|amendment|further assurance|interpretation|definitions?/i;

type Priority = 0 | 1 | 2; // 0 = LOW, 1 = MEDIUM, 2 = HIGH

interface ClauseBlock {
  index: number;
  text: string;
  priority: Priority;
}

function splitClauses(body: string): string[] {
  const lines = body.split("\n");
  const blocks: string[] = [];
  let current: string[] = [];

  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed && CLAUSE_HEADING_RE.test(trimmed) && current.length > 0) {
      blocks.push(current.join("\n").trim());
      current = [line];
    } else {
      current.push(line);
    }
  }
  if (current.length > 0) {
    blocks.push(current.join("\n").trim());
  }

  const nonEmpty = blocks.filter(Boolean);
  if (nonEmpty.length > 1) {
    return nonEmpty;
  }

  // Fallback: split on blank lines
  return body
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);
}

function scoreClause(text: string): Priority {
  if (HIGH_PRIORITY_RE.test(text)) return 2;
  if (LOW_PRIORITY_RE.test(text)) return 0;
  return 1;
}

export function trimContractByPriority(text: string, budget = 40_000): string {
  if (!text || text.length <= budget) {
    return text;
  }

  const headerEnd = Math.min(HEADER_KEEP_CHARS, text.length);
  const header = text.slice(0, headerEnd);
  const remainder = text.slice(headerEnd).trim();
  if (!remainder) {
    return header.slice(0, budget);
  }

  const rawClauses = splitClauses(remainder);
  const clauses: ClauseBlock[] = rawClauses.map((clauseText, index) => ({
    index,
    text: clauseText,
    priority: scoreClause(clauseText),
  }));

  const kept = new Set<number>(clauses.map((c) => c.index));
  const sep = "\n\n";

  const markerFor = (omittedCount: number) =>
    omittedCount > 0
      ? `\n[... ${omittedCount} boilerplate clauses omitted for length ...]\n`
      : "";

  const computeLength = (): number => {
    const omittedCount = clauses.length - kept.size;
    const parts: string[] = [header.trimEnd()];
    const marker = markerFor(omittedCount).trim();
    let inserted = false;
    for (const c of clauses) {
      if (kept.has(c.index)) {
        parts.push(c.text);
      } else if (!inserted && marker) {
        parts.push(marker);
        inserted = true;
      }
    }
    if (omittedCount > 0 && !inserted && marker) {
      parts.push(marker);
    }
    return parts.join(sep).length;
  };

  // Drop LOW-priority clauses first (largest first)
  const lowOrder = clauses
    .filter((c) => c.priority === 0)
    .sort((a, b) => b.text.length - a.text.length);
  for (const c of lowOrder) {
    if (computeLength() <= budget) break;
    kept.delete(c.index);
  }

  // Drop MEDIUM-priority clauses next (largest first) if still over budget
  if (computeLength() > budget) {
    const medOrder = clauses
      .filter((c) => c.priority === 1 && kept.has(c.index))
      .sort((a, b) => b.text.length - a.text.length);
    for (const c of medOrder) {
      if (computeLength() <= budget) break;
      kept.delete(c.index);
    }
  }

  // If still over budget with only HIGH clauses left, truncate them proportionally
  // while keeping at least the first MIN_HIGH_CLAUSE_CHARS of each.
  const remaining = clauses.filter((c) => kept.has(c.index));
  const omittedCount = clauses.length - kept.size;
  const marker = markerFor(omittedCount);

  if (computeLength() > budget && remaining.length > 0) {
    const overhead =
      header.length + sep.length + marker.length + Math.max(0, remaining.length - 1) * sep.length;
    const available = Math.max(0, budget - overhead);
    const totalRemainingLen = remaining.reduce((sum, c) => sum + c.text.length, 0);

    for (const c of remaining) {
      const share = Math.floor((c.text.length / Math.max(1, totalRemainingLen)) * available);
      const targetLen = Math.min(c.text.length, Math.max(MIN_HIGH_CLAUSE_CHARS, share));
      if (c.text.length > targetLen) {
        c.text = c.text.slice(0, targetLen).trimEnd();
      }
    }

    // Final safety pass in case MIN_HIGH_CLAUSE_CHARS pushed sum slightly above budget
    let currentLen =
      overhead + remaining.reduce((sum, c) => sum + c.text.length, 0);
    if (currentLen > budget) {
      const perClauseCap = Math.max(
        100,
        Math.floor(available / Math.max(1, remaining.length))
      );
      for (const c of remaining) {
        if (currentLen <= budget) break;
        if (c.text.length > perClauseCap) {
          const drop = c.text.length - perClauseCap;
          c.text = c.text.slice(0, perClauseCap).trimEnd();
          currentLen -= drop;
        }
      }
    }
  }

  // Also make sure we never slice off the end if heading lines inflated the header
  const headerTrimmed = header.trimEnd();
  const buildOutput = (): string => {
    const parts: string[] = [headerTrimmed];
    let insertedMarker = false;
    const m = markerFor(clauses.length - kept.size).trim();
    for (const c of clauses) {
      if (kept.has(c.index)) {
        parts.push(c.text);
      } else if (!insertedMarker && m) {
        parts.push(m);
        insertedMarker = true;
      }
    }
    if (clauses.length - kept.size > 0 && !insertedMarker && m) {
      parts.push(m);
    }
    return parts.join(sep);
  };

  let out = buildOutput();
  if (out.length > budget) {
    // Drop any remaining HIGH clauses only if impossible? No, cap each remaining clause evenly.
    const rem = clauses.filter((c) => kept.has(c.index));
    const m = markerFor(clauses.length - kept.size).trim();
    const overhead = headerTrimmed.length + (m ? sep.length + m.length : 0) + rem.length * sep.length;
    const avail = Math.max(0, budget - overhead);
    const cap = Math.max(40, Math.floor(avail / Math.max(1, rem.length)));
    for (const c of rem) {
      if (c.text.length > cap) c.text = c.text.slice(0, cap).trimEnd();
    }
    out = buildOutput();
  }
  return out.length <= budget ? out : out.slice(0, budget);
}
