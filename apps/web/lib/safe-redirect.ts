/**
 * Resolve a user-supplied redirect to a same-origin path only.
 * URL parsing normalizes backslashes, so an origin check is safer than
 * relying on string-prefix checks alone.
 */
export function safeInternalPath(value: string | null, origin: string): string {
  if (!value || !value.startsWith("/") || value.startsWith("//")) return "/";

  try {
    const base = new URL(origin);
    const target = new URL(value, base);
    if (target.origin !== base.origin) return "/";
    return target.pathname + target.search + target.hash;
  } catch {
    return "/";
  }
}
