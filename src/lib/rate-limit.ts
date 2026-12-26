import { ensureMigrated, query } from "./db";
import { logAudit } from "./audit";

export class RateLimitError extends Error {
  status = 429;
  code = "rate_limited";
  retryAfterSeconds: number;

  constructor(message: string, retryAfterSeconds: number) {
    super(message);
    this.retryAfterSeconds = Math.max(1, Math.ceil(retryAfterSeconds));
  }
}

export async function checkRateLimit(params: {
  key: string;
  limit: number;
  windowSeconds: number;
  userId?: string | null;
  ip?: string | null;
}): Promise<void> {
  await ensureMigrated();
  const now = new Date();
  const windowStartCutoff = new Date(now.getTime() - params.windowSeconds * 1000);

  // Single atomic upsert: concurrent requests cannot slip past the limit
  // between a separate read and write. An expired window resets to 1,
  // otherwise the count increments and the original window start is kept.
  const result = await query<{ count: number; window_start: string | Date }>(
    `INSERT INTO rate_limits (key, window_start, count)
     VALUES ($1, $2, 1)
     ON CONFLICT (key) DO UPDATE SET
       window_start = CASE
         WHEN rate_limits.window_start < $3 THEN EXCLUDED.window_start
         ELSE rate_limits.window_start
       END,
       count = CASE
         WHEN rate_limits.window_start < $3 THEN 1
         ELSE rate_limits.count + 1
       END
     RETURNING count, window_start`,
    [params.key, now.toISOString(), windowStartCutoff.toISOString()]
  );

  const row = result.rows[0];
  const currentCount = Number(row.count);
  if (currentCount > params.limit) {
    const windowStart = new Date(row.window_start);
    const elapsedSec = (now.getTime() - windowStart.getTime()) / 1000;
    const retryAfter = Math.max(1, Math.ceil(params.windowSeconds - elapsedSec));
    await logAudit({
      userId: params.userId ?? null,
      action: "rate_limited",
      target: params.key,
      ip: params.ip ?? null,
      meta: { limit: params.limit, windowSeconds: params.windowSeconds },
    });
    throw new RateLimitError("Too many requests. Please try again later.", retryAfter);
  }
}
