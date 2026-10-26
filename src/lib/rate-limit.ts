/**
 * Simple in-memory sliding-window rate limiter for the contact form.
 *
 * Designed for a single-process deployment (which is all this portfolio
 * needs). Entries are keyed by client IP and hold the timestamps of recent
 * submissions; anything older than the window is pruned on access and
 * during periodic cleanup sweeps.
 *
 * NOTE: state lives in process memory, so it resets on restart and is not
 * shared across multiple instances. That is an acceptable trade-off for a
 * personal portfolio contact form.
 */

/** Sliding window length: 1 hour. */
const WINDOW_MS = 60 * 60 * 1000;
/** Maximum submissions allowed per key within the window. */
const MAX_SUBMISSIONS = 5;

const submissions = new Map<string, number[]>();

/** Remove expired timestamps (and fully-expired keys) from the store. */
function pruneExpired(now: number): void {
  for (const [key, timestamps] of submissions) {
    const recent = timestamps.filter((timestamp) => now - timestamp < WINDOW_MS);
    if (recent.length === 0) {
      submissions.delete(key);
    } else if (recent.length !== timestamps.length) {
      submissions.set(key, recent);
    }
  }
}

export interface RateLimitResult {
  /** Whether the request is allowed under the current window. */
  allowed: boolean;
  /** Submissions remaining in the window (0 when blocked). */
  remaining: number;
  /** Seconds until the oldest entry leaves the window (for Retry-After). */
  retryAfterSeconds: number;
}

/**
 * Record a submission attempt for `key` and report whether it is allowed.
 * Expired timestamps are cleaned up on every call (the store stays tiny,
 * so a full sweep is effectively free at this scale).
 */
export function checkRateLimit(key: string, now: number = Date.now()): RateLimitResult {
  pruneExpired(now);

  const recent = submissions.get(key) ?? [];
  const oldest = recent[0];

  if (recent.length >= MAX_SUBMISSIONS && oldest !== undefined) {
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.max(1, Math.ceil((WINDOW_MS - (now - oldest)) / 1000)),
    };
  }

  recent.push(now);
  submissions.set(key, recent);

  return {
    allowed: true,
    remaining: MAX_SUBMISSIONS - recent.length,
    retryAfterSeconds: 0,
  };
}
