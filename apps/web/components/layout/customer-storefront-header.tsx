import Link from "next/link"
import { Bell, Package, Search, ShoppingCart } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const actionClass = "relative inline-flex size-9 shrink-0 items-center justify-center rounded-lg border bg-surface text-on-surface hover:bg-surface-container focus-visible:outline-2 focus-visible:outline-primary sm:size-10"

export function CustomerStorefrontHeader() {
  return (
    <header className="sticky top-0 z-30 border-b bg-surface">
      <div className="mx-auto grid w-full max-w-[1280px] grid-cols-[auto_1fr] items-center gap-x-3 gap-y-3 px-4 py-3 sm:px-6 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:gap-x-8">
        <Link href="/" className="inline-flex items-center gap-2 rounded-lg font-bold text-on-surface">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icons/buybuy-icon.svg" alt="" width={36} height={36} className="size-9 rounded-lg bg-primary-surface p-1.5" />
          <span className="text-lg tracking-tight">BuyBuy</span>
        </Link>

        <div role="search" className="col-span-2 row-start-2 flex w-full min-w-0 items-center gap-2 lg:col-span-1 lg:col-start-2 lg:row-start-1">
          <div className="relative min-w-0 flex-1">
            <Search aria-hidden size={17} className="pointer-events-none absolute top-1/2 left-3 z-10 -translate-y-1/2 text-muted-foreground" />
            <Input type="search" aria-label="Search products" placeholder="Search products" className="h-11 w-full rounded-lg bg-surface-container pl-10" />
          </div>
          <Button render={<Link href="/products" />} nativeButton={false} className="h-11 shrink-0 rounded-lg bg-primary-dark px-4 font-semibold text-white hover:bg-primary-hover">
            Search
          </Button>
        </div>

        <nav aria-label="Customer actions" className="col-start-2 row-start-1 flex items-center justify-self-end gap-1.5 lg:col-start-3">
          <Link href="/orders" aria-label="My orders" className={`${actionClass} gap-2 sm:w-auto sm:px-3`}>
            <Package aria-hidden size={18} />
            <span className="hidden text-sm font-semibold sm:inline">My Orders</span>
          </Link>
          <Link href="/cart" aria-label="Shopping cart, 3 items" className={actionClass}>
            <ShoppingCart aria-hidden size={18} />
            <span aria-hidden className="absolute -top-1 -right-1 grid size-4 place-items-center rounded-full bg-primary-dark text-[10px] font-semibold text-white">3</span>
          </Link>
          <Link href="/account/notifications" aria-label="Notifications" className={actionClass}>
            <Bell aria-hidden size={18} />
          </Link>
          <Link href="/account/profile" aria-label="Nadia's profile" className={`${actionClass} gap-2 sm:w-auto sm:px-2.5`}>
            <Avatar className="size-7">
              <AvatarFallback className="bg-primary-surface text-[10px] font-semibold text-primary-dark">NK</AvatarFallback>
            </Avatar>
            <span className="hidden text-sm font-semibold sm:inline">Nadia</span>
          </Link>
        </nav>
      </div>
    </header>
  )
}
