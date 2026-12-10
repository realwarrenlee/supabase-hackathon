import Link from "next/link"
import Image from "next/image"

export function Brand() {
  return (
    <Link href="/" aria-label="Mindread home" className="inline-flex w-fit items-center gap-2.5 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4">
      <Image src="/mindread-logo.png" alt="Mindread" width={2172} height={724} priority className="h-10 w-auto sm:h-12" />
    </Link>
  )
}
