import { notFound } from "next/navigation"

// Any address that is not a page: show the 404 page inside the site layout.
export default function CatchAll() {
  notFound()
}
