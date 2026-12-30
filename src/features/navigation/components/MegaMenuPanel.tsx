import Image from "next/image"
import Link from "next/link"

import { NavLeafLinkItem } from "@/features/navigation/components/NavLeafLinkItem"
import type { NavMegaPanel } from "@/features/navigation/types/navigation"
import { cn } from "@/lib/utils"

interface MegaMenuPanelProps {
  panel: NavMegaPanel
  panelId: string
  labelledBy: string
  isOpen: boolean
}

export function MegaMenuPanel({
  panel,
  panelId,
  labelledBy,
  isOpen,
}: MegaMenuPanelProps) {
  return (
    <section
      id={panelId}
      role="region"
      aria-labelledby={labelledBy}
      hidden={!isOpen}
      className={cn(
        "border-t border-border bg-background text-foreground",
        !isOpen && "hidden"
      )}
    >
      <div className="mx-auto flex max-w-[1600px] flex-col gap-0 px-6 py-8 lg:px-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-10">
          {panel.columns.map((column, index) => {
            if (column.kind === "groups") {
              return (
                <div
                  key={`${panelId}-groups-${index}`}
                  className="flex min-w-0 flex-1 flex-col gap-4 lg:max-w-none"
                >
                  <p className="text-[11px] font-medium tracking-[0.2em] text-muted-foreground uppercase">
                    {column.title}
                  </p>
                  <div className="flex flex-wrap gap-x-10 gap-y-6">
                    {column.groups.map((group, groupIndex) => (
                      <div
                        key={`${group.heading}-${groupIndex}`}
                        className="min-w-[132px] space-y-2"
                      >
                        <p className="text-sm font-medium text-foreground">
                          {group.heading}
                        </p>
                        <ul className="space-y-1.5">
                          {group.links.map((link, linkIndex) => (
                            <li key={`${link.label}-${linkIndex}`}>
                              <NavLeafLinkItem
                                link={link}
                                className="text-sm text-muted-foreground transition-colors hover:text-foreground hover:underline"
                              />
                            </li>
                          ))}
                          {group.viewAllHref ? (
                            <li>
                              <Link
                                href={group.viewAllHref}
                                className="text-sm text-muted-foreground underline-offset-2 hover:underline"
                              >
                                {group.viewAllLabel ?? "Xem tất cả"}
                              </Link>
                            </li>
                          ) : null}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )
            }

            if (column.kind === "links") {
              return (
                <div
                  key={`${panelId}-links-${index}`}
                  className="shrink-0 border-border lg:border-l lg:pl-10"
                >
                  <p className="text-[11px] font-medium tracking-[0.2em] text-muted-foreground uppercase">
                    {column.title}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {column.links.map((link, linkIndex) => (
                      <li key={`${link.label}-${linkIndex}`}>
                        <NavLeafLinkItem
                          link={link}
                          className="text-sm text-muted-foreground transition-colors hover:text-foreground hover:underline"
                        />
                      </li>
                    ))}
                  </ul>
                </div>
              )
            }

            return (
              <div
                key={`${panelId}-promos-${index}`}
                className="flex shrink-0 flex-wrap gap-3 lg:ml-auto lg:max-w-md lg:justify-end"
              >
                {column.promos.map((promo, promoIndex) => (
                  <Link
                    key={`${promo.title}-${promoIndex}`}
                    href={promo.href}
                    className="group relative block w-[160px] overflow-hidden bg-muted sm:w-[200px]"
                  >
                    <div className="relative aspect-[4/5] w-full">
                      <Image
                        src={promo.imageSrc}
                        alt={promo.imageAlt}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="200px"
                      />
                    </div>
                    <p className="mt-2 text-center text-[11px] font-medium tracking-[0.15em] uppercase">
                      {promo.title}
                    </p>
                  </Link>
                ))}
              </div>
            )
          })}
        </div>

        {panel.footerLinks.length > 0 ? (
          <div className="-mx-6 mt-6 border-t border-border bg-muted px-6 py-4 lg:-mx-10 lg:px-10">
            <ul className="flex flex-wrap gap-x-8 gap-y-2">
              {panel.footerLinks.map((item, itemIndex) => (
                <li key={`${item.label}-${itemIndex}`}>
                  <Link
                    href={item.href}
                    className="text-[11px] font-medium tracking-[0.18em] text-muted-foreground uppercase transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  )
}