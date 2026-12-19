// The latest release of dspace-iplweb, for the clone command on /pobierz.
// Asked from GitHub when the page is rendered and kept for an hour (ISR), so a
// new release shows up without touching this site.

const LATEST_RELEASE_URL = "https://api.github.com/repos/iplweb/dspace-iplweb/releases/latest"

// Shown when GitHub does not answer (rate limit, outage). Raise it now and then.
export const FALLBACK_TAG = "v0.5.10"

export const RELEASE_REVALIDATE_SECONDS = 3600

export async function latestDspaceIplwebTag(): Promise<string> {
  const headers: Record<string, string> = { Accept: "application/vnd.github+json" }
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`
  try {
    const response = await fetch(LATEST_RELEASE_URL, {
      headers,
      next: { revalidate: RELEASE_REVALIDATE_SECONDS },
    })
    if (!response.ok) {
      console.error(`dspace-iplweb latest release: GitHub answered ${response.status}, using ${FALLBACK_TAG}`)
      return FALLBACK_TAG
    }
    const tag = ((await response.json()) as { tag_name?: unknown }).tag_name
    if (typeof tag !== "string" || !/^v\d+\.\d+\.\d+$/.test(tag)) {
      console.error(`dspace-iplweb latest release: unexpected tag ${JSON.stringify(tag)}, using ${FALLBACK_TAG}`)
      return FALLBACK_TAG
    }
    return tag
  } catch (error) {
    // Network failure: the page must still render, with the fallback tag.
    console.error(`dspace-iplweb latest release: request failed, using ${FALLBACK_TAG}`, error)
    return FALLBACK_TAG
  }
}
