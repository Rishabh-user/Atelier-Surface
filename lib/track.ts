/** Sends a GA4 event when analytics is configured; otherwise does nothing. */
export function track(event: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.("event", event, params ?? {});
}
