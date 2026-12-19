import { latestDspaceIplwebTag } from "@/lib/dspace-iplweb-release"
import { PobierzClient } from "./pobierz-client"

// Re-rendered at most once an hour, so the clone command follows new releases.
export const revalidate = 3600

export default async function PobierzPage() {
  return <PobierzClient releaseTag={await latestDspaceIplwebTag()} />
}
