import Image from "next/image"
import Link from "next/link"

import { urlPaths } from "@/constants/urlPaths"
import { listHomeCategories } from "@/features/catalog/services/catalog-api"

export async function HomeCategories() {
  const categories = await listHomeCategories()
  if (categories.length === 0) return null

  return (
    <section aria-labelledby="home-categories-title" className="py-10 lg:py-14">
      <h2
        id="home-categories-title"
        className="px-4 text-base font-medium tracking-[0.12em] uppercase lg:px-10"
      >
        Mua theo danh mục
      </h2>
      <ul className="mt-6 flex snap-x snap-mandatory scroll-px-4 gap-2 overflow-x-auto px-4 pb-2 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-2.5 lg:pb-0">
        {categories.map((category) => (
          <li
            key={category.slug}
            className="w-[62%] shrink-0 snap-start sm:w-[36%] lg:w-auto"
          >
            <Link
              href={urlPaths.category(category.slug)}
              className="group relative block aspect-[2/3] overflow-hidden bg-muted outline-none focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-inset"
            >
              <Image
                src={category.imageUrl}
                alt={category.imageAlt ?? category.name}
                fill
                sizes="(min-width: 1024px) 20vw, (min-width: 640px) 36vw, 62vw"
                className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent px-3 pt-16 pb-6 text-center text-xs font-medium tracking-[0.12em] text-white uppercase">
                <span className="underline underline-offset-4">
                  {category.name}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
