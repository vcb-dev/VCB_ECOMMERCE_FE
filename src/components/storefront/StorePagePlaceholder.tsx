interface StorePagePlaceholderProps {
  title: string
  description?: string
}

export function StorePagePlaceholder({
  title,
  description = "Nội dung trang đang được xây dựng.",
}: StorePagePlaceholderProps) {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-16 lg:px-8">
      <h1 className="text-2xl font-semibold tracking-tight text-foreground">
        {title}
      </h1>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
        {description}
      </p>
    </div>
  )
}