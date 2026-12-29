import { StorefrontFooter } from "@/components/storefront/StorefrontFooter"
import { StorefrontHeader } from "@/components/storefront/StorefrontHeader"

export default function StoreLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className="flex min-h-screen flex-col">
      <StorefrontHeader />
      <main id="main" className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        {children}
      </main>
      <StorefrontFooter />
    </div>
  )
}
