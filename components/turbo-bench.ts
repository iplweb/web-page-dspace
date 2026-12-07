// Turbo benchmark figures shared by the banner in every language.
// bench/README.md, results of 7 December 2026 (DSpace 10.1 demo data ×100 = 48,700 items; Chromium,
// empty cache, median of 5). Pairs are [Turbo, Angular].
// Time until the content is visible (ms):
export const MS = { item: [47, 399], person: [43, 476], search: [52, 1042], browse: [47, 914] }
// Requests the browser makes for one page:
export const REQ = { item: [4, 58], person: [2, 86], search: [2, 85] }
// Data the browser downloads (KB):
export const KB = { item: [73, 1169], search: [70, 1392] }
// Server throughput on the item page, req/s (ApacheBench, 8 concurrent clients).
// Compared like with like: no cache on either side, and each side's own cache
// (Angular SSR caches only for search-engine bots).
export const RPS = { plain: [1209, 7], cached: [8450, 769] }

export const pair = (name: string, [t, a]: number[]) => ({
  name,
  bars: [
    { label: "Turbo Frontend", value: t, turbo: true },
    { label: "Angular", value: a, turbo: false },
  ],
})

