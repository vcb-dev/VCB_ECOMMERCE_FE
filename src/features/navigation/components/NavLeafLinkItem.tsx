import Link from "next/link"

import {
  resolveNavHref,
  type NavLeafLink,
} from "@/features/navigation/types/navigation"

interface NavLeafLinkItemProps {
  link: NavLeafLink
  className?: string
}

export function NavLeafLinkItem({ link, className }: NavLeafLinkItemProps) {
  const href = resolveNavHref(link)
  const external = link.target === "external"

  if (external) {
    return (
      <a
        href={href}
        className={className}
        rel="noopener noreferrer"
        target="_blank"
      >
        {link.label}
      </a>
    )
  }

  return (
    <Link href={href} className={className}>
      {link.label}
    </Link>
  )
}
