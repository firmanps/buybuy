import Link from "next/link"
import { Bell, LockKeyhole, LogOut, MapPin, Package, User } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

const links = [
  { label: "My Profile", href: "/account/profile", icon: User },
  { label: "My Addresses", href: "/account/addresses", icon: MapPin },
  { label: "My Orders", href: "/orders", icon: Package },
  { label: "Change Password", href: "/account/profile#change-password", icon: LockKeyhole },
  { label: "Notifications", href: "/account/notifications", icon: Bell },
  { label: "Logout", href: "/login", icon: LogOut },
] as const

export function CustomerAccountNav({
  activeHref,
}: {
  activeHref: "/account/profile" | "/account/addresses" | "/account/notifications"
}) {
  return (
    <aside className="w-full shrink-0 lg:w-64">
      <div className="rounded-xl border bg-surface p-2 lg:sticky lg:top-24 lg:p-3">
        <div className="hidden items-center gap-3 border-b px-2 pt-2 pb-4 lg:flex">
          <Avatar className="size-10">
            <AvatarFallback className="bg-primary-surface font-semibold text-primary-dark">NK</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-semibold">Nadia Kusuma</p>
            <p className="text-xs text-muted-foreground">Verified Member</p>
          </div>
        </div>
        <nav aria-label="Account navigation" className="grid grid-cols-2 gap-1 sm:grid-cols-3 lg:mt-2 lg:grid-cols-1">
          {links.map(({ label, href, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              aria-current={href === activeHref ? "page" : undefined}
              className={cn(
                "flex min-h-10 items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-semibold text-muted-foreground hover:bg-surface-container sm:text-sm",
                href === activeHref && "bg-primary-surface text-primary-dark hover:bg-primary-surface",
                href === "/login" && "text-on-error-surface hover:bg-error-surface",
              )}
            >
              <Icon aria-hidden="true" size={16} className="shrink-0" />
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </aside>
  )
}
