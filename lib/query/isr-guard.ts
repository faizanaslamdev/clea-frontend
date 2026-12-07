import type { QueryClient, QueryKey } from '@tanstack/react-query';

/**
 * Throwing only helps where a previous page exists to fall back to: a
 * production server revalidating an ISR page. During `next build` and in
 * `next dev` there is none, so there we log and render what we have.
 */
export function canKeepPreviousPage(): boolean {
  return (
    process.env.NODE_ENV === 'production' &&
    process.env.NEXT_PHASE !== 'phase-production-build'
  );
}

/**
 * Call after an ISR page's prefetches. If any essential query failed (API
 * error or timeout) or came back as an empty list, throw during a background
 * revalidation so Vercel keeps serving the last good page instead of caching
 * an empty one. An empty list counts as missing because the API answers an
 * overloaded rail with `items: []` and 200 — on 7 Dec 2026 that cached an
 * empty "Populært nå" on the home page for every visitor.
 */
export function requirePrefetched(
  queryClient: QueryClient,
  page: string,
  keys: readonly QueryKey[],
): void {
  const missing = keys.filter((key) => {
    const state = queryClient.getQueryState(key);
    if (state?.status !== 'success') return true;
    return Array.isArray(state.data) && state.data.length === 0;
  });
  if (missing.length === 0) return;

  const message = `ISR ${page}: essential data missing (${missing
    .map((key) => JSON.stringify(key))
    .join(', ')})`;
  if (!canKeepPreviousPage()) {
    console.warn(`${message}; rendering without it`);
    return;
  }
  throw new Error(`${message}; keeping the previous page`);
}
