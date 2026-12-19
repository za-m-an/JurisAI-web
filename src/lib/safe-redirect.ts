const DISALLOWED_NEXT_PREFIXES = ["/login", "/register", "/console", "/admin", "/api"];

/**
 * Validate and sanitize a post-login `next` redirect path.
 * Only permits safe local relative paths; rejects protocol-relative URLs,
 * backslashes, external origins, and auth/console loops.
 */
export function sanitizeNextPath(
  raw: string | null | undefined,
  fallback = "/dashboard"
): string {
  if (!raw || typeof raw !== "string") return fallback;
  const trimmed = raw.trim();
  if (!trimmed || !trimmed.startsWith("/")) return fallback;
  if (trimmed.startsWith("//") || trimmed.startsWith("/\\")) return fallback;
  if (trimmed.includes("\\") || /[\r\n\0]/.test(trimmed) || trimmed.includes("://")) {
    return fallback;
  }

  try {
    const parsed = new URL(trimmed, "https://www.jurisai.consulting");
    if (parsed.origin !== "https://www.jurisai.consulting") {
      return fallback;
    }
    const path = parsed.pathname;
    if (!path.startsWith("/") || path.startsWith("//")) {
      return fallback;
    }
    if (
      DISALLOWED_NEXT_PREFIXES.some(
        (prefix) => path === prefix || path.startsWith(`${prefix}/`)
      )
    ) {
      return fallback;
    }
    return `${parsed.pathname}${parsed.search}${parsed.hash}`;
  } catch {
    return fallback;
  }
}
