import Image from "next/image"
import { Heart } from "lucide-react"

// ipl ♥ DSpace: the brand lockup at the very top of the home page.
export function BrandLockup() {
  return (
    <div className="pt-28 pb-8 sm:pt-32">
      <div className="container mx-auto flex items-center gap-5 px-4">
        <Image
          src="/images/design-mode/ipl_only_ipl_logo_ifirma_male.png"
          alt="iplweb"
          width={180}
          height={72}
          priority
          className="h-12 w-auto sm:h-14"
        />
        <Heart className="h-6 w-6 text-cobalt" fill="currentColor" aria-hidden="true" />
        <Image src="/dspace-logo.png" alt="DSpace" width={180} height={180} priority className="h-12 w-auto sm:h-14" />
      </div>
    </div>
  )
}
