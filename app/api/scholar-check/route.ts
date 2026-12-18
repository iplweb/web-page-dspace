// POST {url, mode} → the Google Scholar check of that repository, streamed as
// newline-delimited JSON (one CheckEvent per line, lib/scholar/types.ts).
//
// The check itself runs in a separate service on dev.iplweb.pl (private repo
// iplweb/dspace-scholar-check): a browser may not read other sites' pages
// (CORS), and the checking engine stays out of this repository. This route
// signs the request with the site's private key (lib/scholar/signing.ts),
// passes it on with the visitor's IP and User-Agent, and streams the answer
// back unchanged. Limits, records and the privacy-policy retention are there.
import { signRequest } from "@/lib/scholar/signing"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"
export const maxDuration = 100

const MAX_BODY = 4096

const jsonError = (message: string, status: number) =>
  new Response(JSON.stringify({ error: message }), { status, headers: { "Content-Type": "application/json; charset=utf-8" } })

class TooLarge extends Error {}

// The body, read up to MAX_BODY bytes: a bigger one is refused, not buffered.
async function readBody(request: Request) {
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY) throw new TooLarge()
  if (!request.body) return ""
  const reader = request.body.getReader()
  const chunks: Uint8Array[] = []
  let size = 0
  for (;;) {
    const { value, done } = await reader.read()
    if (done) break
    size += value.length
    if (size > MAX_BODY) {
      await reader.cancel()
      throw new TooLarge()
    }
    chunks.push(value)
  }
  return Buffer.concat(chunks).toString("utf8")
}

// On Vercel x-forwarded-for is set by the platform to the visitor's address.
const clientIp = (headers: Headers) =>
  headers.get("x-forwarded-for")?.split(",").pop()?.trim() || headers.get("x-real-ip") || "unknown"

const UNAVAILABLE = "Serwer testu jest chwilowo niedostępny. Spróbuj ponownie za kilka minut."

export async function POST(request: Request) {
  const apiUrl = process.env.SCHOLAR_API_URL
  const privateKey = process.env.SCHOLAR_API_PRIVATE_KEY
  if (!apiUrl || !privateKey) {
    console.error("[scholar-check] SCHOLAR_API_URL or SCHOLAR_API_PRIVATE_KEY not set")
    return jsonError("Test jest chwilowo niedostępny.", 503)
  }

  let body: string
  try {
    body = await readBody(request)
  } catch (error) {
    if (error instanceof TooLarge) return jsonError("Nieprawidłowe zapytanie.", 413)
    throw error
  }

  const headers = signRequest(body, clientIp(request.headers), request.headers.get("user-agent") ?? "", privateKey)
  let upstream: Response
  try {
    upstream = await fetch(apiUrl, {
      method: "POST",
      body,
      headers: { ...headers, "Content-Type": "application/json" },
      // The visitor leaving stops the check there as well.
      signal: request.signal,
      cache: "no-store",
    })
  } catch (error) {
    console.error("[scholar-check] API unreachable", error)
    return jsonError(UNAVAILABLE, 503)
  }
  if (!upstream.body || upstream.status >= 500) {
    console.error("[scholar-check] API answered", upstream.status)
    return jsonError(UNAVAILABLE, 503)
  }
  return new Response(upstream.body, {
    status: upstream.status,
    headers: {
      "Content-Type": upstream.headers.get("content-type") ?? "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Accel-Buffering": "no",
    },
  })
}
