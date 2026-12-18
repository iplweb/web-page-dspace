// The site's half of the request signing: requests to the Google Scholar check
// API on dev.iplweb.pl (private repo iplweb/dspace-scholar-check) are signed
// with Ed25519. The private key lives only in the site's server environment
// (SCHOLAR_API_PRIVATE_KEY, never sent to the browser); the API holds the
// public key and answers only signed requests. The signature covers the
// visitor's IP and User-Agent, so the API's limits and records see the real
// visitor. The format must match src/signing.ts in the API repo.
import { createHash, createPrivateKey, sign } from "node:crypto"

export const SIGNED_HEADERS = {
  time: "x-scholar-time",
  ip: "x-scholar-client-ip",
  userAgent: "x-scholar-client-ua",
  signature: "x-scholar-signature",
} as const

// PEM from an env var; "\n" may arrive escaped, e.g. from a one-line .env.
const pem = (value: string) => value.replace(/\\n/g, "\n")

function payload(time: string, ip: string, userAgent: string, body: string) {
  const bodyHash = createHash("sha256").update(body).digest("hex")
  return Buffer.from(`scholar-check-v1\n${time}\n${ip}\n${userAgent}\n${bodyHash}`)
}

export function signRequest(body: string, ip: string, userAgent: string, privateKey: string) {
  const time = String(Date.now())
  const ua = userAgent.slice(0, 300)
  const signature = sign(null, payload(time, ip, ua, body), createPrivateKey(pem(privateKey))).toString("base64")
  return {
    [SIGNED_HEADERS.time]: time,
    [SIGNED_HEADERS.ip]: ip,
    [SIGNED_HEADERS.userAgent]: encodeURIComponent(ua),
    [SIGNED_HEADERS.signature]: signature,
  }
}
