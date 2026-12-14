import { Coffee, Package } from "lucide-react"
import { cn } from "@/lib/utils"

export function CustomerImagePlaceholder({
  alt,
  className,
  kind = "product",
}: {
  alt: string
  className?: string
  kind?: "avatar" | "coffee" | "product"
}) {
  const Icon = kind === "coffee" ? Coffee : Package

  return (
    <span
      role="img"
      aria-label={alt}
      className={cn("inline-grid shrink-0 place-items-center overflow-hidden bg-primary-surface text-primary-dark", className)}
    >
      {kind === "avatar" ? (
        <span aria-hidden="true" className="text-sm font-semibold">NK</span>
      ) : (
        <Icon aria-hidden="true" className="size-[40%] max-h-8 max-w-8" strokeWidth={1.5} />
      )}
    </span>
  )
}
