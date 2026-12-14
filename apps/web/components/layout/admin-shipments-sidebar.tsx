import { DesignIcon } from "@/components/design-image-and-icon"
import Link from "next/link"

export function AdminShipmentsSidebar() {
  return (
    <aside className={"hidden lg:flex w-64 bg-surface border-r border-border flex-col shrink-0 min-h-dvh"} data-stitch-vh={"min-h-dvh===min-h-screen"}>
      <div className={"h-16 px-lg border-b border-border flex items-center justify-between"}>
        <Link className={"flex items-center gap-sm"} href={"/admin"}>
          <svg aria-hidden={"true"} fill={"none"} height={"32"} viewBox={"0 0 36 36"} width={"32"}>
            <rect fill={"#F0F9FF"} height={"36"} rx={"10"} width={"36"} />
            <path d={"M12 13V11C12 7.68629 14.6863 5 18 5C21.3137 5 24 7.68629 24 11V13"} stroke={"#0EA5E9"} strokeLinecap={"round"} strokeWidth={"2.2"} />
            <rect fill={"#0EA5E9"} height={"18"} rx={"4"} width={"20"} x={"8"} y={"12"} />
            <path d={"M15 16.5H18.5C19.8807 16.5 21 17.5074 21 18.75C21 19.65 20.41 20.42 19.55 20.76C20.58 21.08 21.3 21.95 21.3 23C21.3 24.3807 20.11 25.5 18.65 25.5H15V16.5Z"} stroke={"#FFFFFF"} strokeLinejoin={"round"} strokeWidth={"1.8"} />
            <path d={"M15 20.9H18.8"} stroke={"#FFFFFF"} strokeLinecap={"round"} strokeWidth={"1.8"} />
          </svg>
          <div className={"flex flex-col"}>
            <span className={"font-headline text-title-md text-on-surface leading-tight"}>
              {"BuyBuy"}
            </span>
            <span className={"font-label text-label-sm text-text-secondary"}>
              {"Store Admin"}
            </span>
          </div>
        </Link>
      </div>
      <nav aria-label={"Store Admin navigation"} className={"p-md flex flex-col gap-xs flex-1"}>
        <Link className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"} href={"/admin"}>
          <DesignIcon aria-hidden={"true"} className={"w-4 h-4 shrink-0"} name={"layout-dashboard"} />
          <span>
            {"Overview"}
          </span>
        </Link>
        <Link className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"} href={"/admin/products"}>
          <DesignIcon aria-hidden={"true"} className={"w-4 h-4 shrink-0"} name={"package"} />
          <span>
            {"Products"}
          </span>
        </Link>
        <Link className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"} href={"/admin/categories"}>
          <DesignIcon aria-hidden={"true"} className={"w-4 h-4 shrink-0"} name={"tags"} />
          <span>
            {"Categories"}
          </span>
        </Link>
        <Link className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"} href={"/admin/inventory"}>
          <DesignIcon aria-hidden={"true"} className={"w-4 h-4 shrink-0"} name={"boxes"} />
          <span>
            {"Inventory"}
          </span>
        </Link>
        <Link className={"flex items-center justify-between h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"} href={"/admin/orders"}>
          <span className={"flex items-center gap-md"}>
            <DesignIcon aria-hidden={"true"} className={"w-4 h-4 shrink-0"} name={"shopping-bag"} />
            <span>
              {"Orders"}
            </span>
          </span>
          <span className={"px-sm py-0.5 rounded-full bg-primary-surface text-on-primary-surface text-label-sm tabular-nums"}>
            {"6"}
          </span>
        </Link>
        <Link aria-current={"page"} className={"flex items-center gap-md h-11 px-md rounded bg-primary-surface text-on-primary-surface font-label text-label-lg"} href={"/admin/shipments"}>
          <DesignIcon aria-hidden={"true"} className={"w-4 h-4 shrink-0"} name={"truck"} />
          <span>
            {"Shipments"}
          </span>
        </Link>
        <Link className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"} href={"/admin/transactions"}>
          <DesignIcon aria-hidden={"true"} className={"w-4 h-4 shrink-0"} name={"receipt"} />
          <span>
            {"Transactions"}
          </span>
        </Link>
        <Link className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"} href={"/admin/customers"}>
          <DesignIcon aria-hidden={"true"} className={"w-4 h-4 shrink-0"} name={"users"} />
          <span>
            {"Customers"}
          </span>
        </Link>
        <Link className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"} href={"/admin/reviews"}>
          <DesignIcon aria-hidden={"true"} className={"w-4 h-4 shrink-0"} name={"star"} />
          <span>
            {"Reviews"}
          </span>
        </Link>
        <Link className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"} href={"/admin/profile"}>
          <DesignIcon aria-hidden={"true"} className={"w-4 h-4 shrink-0"} name={"settings"} />
          <span>
            {"Settings"}
          </span>
        </Link>
      </nav>
      <div className={"p-md border-t border-border flex flex-col gap-sm"}>
        <Link className={"inline-flex items-center justify-center gap-sm h-11 px-md rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-lg"} href={"/"}>
          <DesignIcon aria-hidden={"true"} className={"w-4 h-4 text-primary-dark"} name={"external-link"} />
          <span>
            {"View Storefront"}
          </span>
        </Link>
        <Link className={"inline-flex items-center justify-center gap-sm h-11 px-md rounded text-on-error-surface hover:bg-error-surface font-label text-label-lg"} href={"/login"}>
          <DesignIcon aria-hidden={"true"} className={"w-4 h-4"} name={"log-out"} />
          <span>
            {"Logout"}
          </span>
        </Link>
      </div>
    </aside>
  )
}
