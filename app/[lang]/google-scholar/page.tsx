import { ScholarCheck } from "@/components/scholar/scholar-check"
import { StructuredData } from "@/components/structured-data"
import { scholarTool } from "@/lib/structured-data"

// Structured data here, not in the layout: the layout also wraps /google-scholar/rekord.
export default function GoogleScholarPage() {
  return (
    <>
      <ScholarCheck mode="repository" />
      <StructuredData page="scholar" language="pl" extra={[scholarTool("scholar")]} />
    </>
  )
}
