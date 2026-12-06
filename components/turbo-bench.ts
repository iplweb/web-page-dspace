// Turbo benchmark figures shared by the banner in every language.
// README "Benchmark" (DSpace 10.1 demo data ×100 = 48,700 items; Chromium,
// empty cache, median of 5). Pairs are [Turbo, Angular].
// Time until the content is visible (ms):
export const MS = { item: [23, 436], person: [24, 392], search: [26, 1144], browse: [22, 938] }
// Requests the browser makes for one page:
export const REQ = { item: [4, 57], person: [2, 86], search: [2, 85] }
// Data the browser downloads (KB):
export const KB = { item: [62, 1278], search: [56, 1227] }
// Server throughput on the item page, req/s (ApacheBench, 8 concurrent clients).
// Compared like with like: no cache on either side, and each side's own cache
// (Angular SSR caches only for search-engine bots).
export const RPS = { plain: [294, 7], cached: [2444, 739] }

export const pair = (name: string, [t, a]: number[]) => ({
  name,
  bars: [
    { label: "Turbo Frontend", value: t, turbo: true },
    { label: "Angular", value: a, turbo: false },
  ],
})

