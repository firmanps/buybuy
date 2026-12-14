import { DesignIcon } from "@/components/design-image-and-icon"
import Link from "next/link"

export function AdminProductsNavigation() {
  return (
    <nav aria-label={"Store Admin navigation"} className={"p-md flex flex-col gap-xs flex-1"}>
      <Link className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"} href={"/admin"}>
        <DesignIcon aria-hidden={"true"} className={"w-4 h-4 shrink-0"} name={"layout-dashboard"} />
        <span>
          {"Overview"}
        </span>
      </Link>
      <Link aria-current={"page"} className={"flex items-center gap-md h-11 px-md rounded bg-primary-surface text-on-primary-surface font-label text-label-lg"} href={"/admin/products"}>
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
      <Link className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"} href={"/admin/shipments"}>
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
  )
}
