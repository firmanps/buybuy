import { CustomerImagePlaceholder } from "@/components/customer-image-placeholder"
import { CustomerStorefrontHeader } from "@/components/layout/customer-storefront-header"
import { DesignIcon, DesignImage } from "@/components/design-image-and-icon"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Link from "next/link"

export function CustomerOrderHistoryView() {
  return (
    <div className={"bg-surface-container text-on-surface font-body antialiased min-h-dvh flex flex-col"}>

      <CustomerStorefrontHeader />
      <main className={"flex-1 max-w-[1280px] w-full mx-auto px-lg lg:px-xl py-xl flex flex-col gap-xl"}>
        <div className={"flex flex-wrap items-center justify-between gap-md"}>
          <div>
            <h1 className={"font-headline text-headline-lg text-on-surface"}>
              {"My Orders"}
            </h1>
            <p className={"text-body-md text-text-secondary"}>
              {"Track your purchases, complete pending payments, or review delivered items."}
            </p>
          </div>
          <div className={"relative flex items-center w-full sm:w-80"}>
            <DesignIcon className={"w-4 h-4 text-text-secondary absolute left-md pointer-events-none"} aria-hidden={"true"} name={"search"} />
            <Input id={"co-search"} type={"search"} placeholder={"Search order #, store, or product..."} aria-label={"Search orders"} className={"h-11 w-full pl-10 pr-md rounded border border-border bg-surface text-body-md text-on-surface placeholder:text-text-secondary focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} />
          </div>
        </div>
        <div className={"flex flex-wrap items-center gap-xs border-b border-border pb-md"} role={"tablist"} aria-label={"Order status tabs"}>
          <Button type={"button"} role={"tab"} aria-selected={"true"} className={"co-tab h-9 px-md rounded font-label text-label-md bg-primary-surface text-on-primary-surface"} data-filter={"all"} variant={"ghost"}>
            {"All Orders"}
          </Button>
          <Button type={"button"} role={"tab"} aria-selected={"false"} className={"co-tab h-9 px-md rounded font-label text-label-md text-text-secondary hover:bg-surface"} data-filter={"Awaiting Payment"} variant={"ghost"}>
            {"Awaiting Payment"}
          </Button>
          <Button type={"button"} role={"tab"} aria-selected={"false"} className={"co-tab h-9 px-md rounded font-label text-label-md text-text-secondary hover:bg-surface"} data-filter={"To Ship"} variant={"ghost"}>
            {"To Ship"}
          </Button>
          <Button type={"button"} role={"tab"} aria-selected={"false"} className={"co-tab h-9 px-md rounded font-label text-label-md text-text-secondary hover:bg-surface"} data-filter={"Shipped"} variant={"ghost"}>
            {"Shipped"}
          </Button>
          <Button type={"button"} role={"tab"} aria-selected={"false"} className={"co-tab h-9 px-md rounded font-label text-label-md text-text-secondary hover:bg-surface"} data-filter={"Delivered"} variant={"ghost"}>
            {"Delivered"}
          </Button>
          <Button type={"button"} role={"tab"} aria-selected={"false"} className={"co-tab h-9 px-md rounded font-label text-label-md text-text-secondary hover:bg-surface"} data-filter={"Completed"} variant={"ghost"}>
            {"Completed"}
          </Button>
          <Button type={"button"} role={"tab"} aria-selected={"false"} className={"co-tab h-9 px-md rounded font-label text-label-md text-text-secondary hover:bg-surface"} data-filter={"Cancelled"} variant={"ghost"}>
            {"Cancelled"}
          </Button>
        </div>
        <div className={"flex flex-col gap-lg"}>
          <article className={"co-card rounded-md border border-border bg-surface overflow-hidden"} data-status={"Awaiting Payment"} data-query={"inv-20261211-8850 buybuy toraja"}>
            <div className={"p-lg bg-surface-container/60 border-b border-border flex flex-wrap items-center justify-between gap-md"}>
              <div className={"flex flex-wrap items-center gap-md"}>
                <span className={"font-title text-title-md text-on-surface flex items-center gap-xs"}>
                  <DesignIcon className={"w-4 h-4 text-primary-dark"} aria-hidden={"true"} name={"store"} />
                  {"BuyBuy Official Store"}
                </span>
                <span className={"font-mono text-label-md text-text-secondary"}>
                  {"INV-20261211-8850 · 11 Dec 2026"}
                </span>
              </div>
              <div className={"flex items-center gap-sm"}>
                <span className={"px-sm py-xs rounded-full bg-surface-container text-text-secondary font-label text-label-sm"}>
                  {"Unpaid"}
                </span>
                <span className={"px-sm py-xs rounded-full bg-warning-surface text-on-warning-surface font-label text-label-sm"}>
                  {"Awaiting Payment"}
                </span>
              </div>
            </div>
            <div className={"p-lg flex items-center justify-between gap-md"}>
              <div className={"flex items-center gap-md"}>
                <CustomerImagePlaceholder alt={"Toraja Sapan Specialty Beans 250g"} kind="coffee" className={"w-16 h-16 rounded object-cover border border-border shrink-0"} />
                <div className={"flex flex-col"}>
                  <span className={"font-title text-title-md text-on-surface"}>
                    {"Toraja Sapan Specialty Beans 250g"}
                  </span>
                  <span className={"text-body-sm text-text-secondary"}>
                    {"Rp 118.000 × 3"}
                  </span>
                </div>
              </div>
              <div className={"text-right"}>
                <span className={"text-body-sm text-text-secondary block"}>
                  {"Total Payment"}
                </span>
                <span className={"font-headline text-title-lg text-primary-dark tabular-nums"}>
                  {"Rp 378.000"}
                </span>
              </div>
            </div>
            <div className={"p-lg border-t border-border flex flex-wrap items-center justify-end gap-sm"}>
              <Button type={"button"} className={"btn-cancel-order h-9 px-md rounded border border-border bg-surface text-on-error-surface hover:bg-error-surface font-label text-label-md"} variant={"ghost"}>
                {"Cancel Order"}
              </Button>
              <Link href={"/orders/INV-20261211-8841"} className={"h-9 px-md rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-md inline-flex items-center"}>
                {"View Order Details"}
              </Link>
              <Link href={"/orders/INV-20261211-8841/payment"} className={"h-9 px-lg rounded bg-primary-dark text-on-primary-dark hover:bg-primary-hover font-label text-label-md inline-flex items-center"}>
                {"Pay Now"}
              </Link>
            </div>
          </article>
          <article className={"co-card rounded-md border border-border bg-surface overflow-hidden"} data-status={"Shipped"} data-query={"inv-20261210-8790 buybuy scale"}>
            <div className={"p-lg bg-surface-container/60 border-b border-border flex flex-wrap items-center justify-between gap-md"}>
              <div className={"flex flex-wrap items-center gap-md"}>
                <span className={"font-title text-title-md text-on-surface flex items-center gap-xs"}>
                  <DesignIcon className={"w-4 h-4 text-primary-dark"} aria-hidden={"true"} name={"store"} />
                  {"BuyBuy Official Store"}
                </span>
                <span className={"font-mono text-label-md text-text-secondary"}>
                  {"INV-20261210-8790 · 10 Dec 2026"}
                </span>
              </div>
              <div className={"flex items-center gap-sm co-badges"}>
                <span className={"px-sm py-xs rounded-full bg-success-surface text-on-success-surface font-label text-label-sm"}>
                  {"Paid"}
                </span>
                <span className={"px-sm py-xs rounded-full bg-primary-surface text-on-primary-surface font-label text-label-sm"}>
                  {"Shipped"}
                </span>
              </div>
            </div>
            <div className={"p-lg flex items-center justify-between gap-md"}>
              <div className={"flex items-center gap-md"}>
                <CustomerImagePlaceholder alt={"Precision Pour-Over Coffee Scale"} kind="coffee" className={"w-16 h-16 rounded object-cover border border-border shrink-0"} />
                <div className={"flex flex-col"}>
                  <span className={"font-title text-title-md text-on-surface"}>
                    {"Precision Pour-Over Coffee Scale"}
                  </span>
                  <span className={"text-body-sm text-text-secondary"}>
                    {"Rp 318.000 × 1 · SiCepat REG"}
                  </span>
                </div>
              </div>
              <div className={"text-right"}>
                <span className={"text-body-sm text-text-secondary block"}>
                  {"Total Payment"}
                </span>
                <span className={"font-headline text-title-lg text-primary-dark tabular-nums"}>
                  {"Rp 342.000"}
                </span>
              </div>
            </div>
            <div className={"p-lg border-t border-border flex flex-wrap items-center justify-end gap-sm"}>
              <Link href={"/orders/INV-20261211-8841"} className={"h-9 px-md rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-md inline-flex items-center"}>
                {"Track Shipment"}
              </Link>
              <Button type={"button"} className={"btn-confirm-order h-9 px-lg rounded bg-primary-dark text-white! hover:bg-primary-hover font-label text-label-md"} variant={"ghost"}>
                {"Confirm Receipt"}
              </Button>
            </div>
          </article>
          <article className={"co-card rounded-md border border-border bg-surface overflow-hidden"} data-status={"Completed"} data-query={"inv-20261208-8612 buybuy v60"}>
            <div className={"p-lg bg-surface-container/60 border-b border-border flex flex-wrap items-center justify-between gap-md"}>
              <div className={"flex flex-wrap items-center gap-md"}>
                <span className={"font-title text-title-md text-on-surface flex items-center gap-xs"}>
                  <DesignIcon className={"w-4 h-4 text-primary-dark"} aria-hidden={"true"} name={"store"} />
                  {"BuyBuy Official Store"}
                </span>
                <span className={"font-mono text-label-md text-text-secondary"}>
                  {"INV-20261208-8612 · 08 Dec 2026"}
                </span>
              </div>
              <div className={"flex items-center gap-sm"}>
                <span className={"px-sm py-xs rounded-full bg-success-surface text-on-success-surface font-label text-label-sm"}>
                  {"Completed"}
                </span>
              </div>
            </div>
            <div className={"p-lg flex items-center justify-between gap-md"}>
              <div className={"flex items-center gap-md"}>
                <DesignImage src={"/images/design/790a4a2a9625.png"} alt={"Pour-Over Ceramic Dripper V60 Set"} className={"w-16 h-16 rounded object-cover border border-border shrink-0"} />
                <div className={"flex flex-col"}>
                  <span className={"font-title text-title-md text-on-surface"}>
                    {"Pour-Over Ceramic Dripper V60 Set"}
                  </span>
                  <span className={"text-body-sm text-text-secondary"}>
                    {"Rp 285.000 × 1"}
                  </span>
                </div>
              </div>
              <div className={"text-right"}>
                <span className={"text-body-sm text-text-secondary block"}>
                  {"Total Payment"}
                </span>
                <span className={"font-headline text-title-lg text-primary-dark tabular-nums"}>
                  {"Rp 303.000"}
                </span>
              </div>
            </div>
            <div className={"p-lg border-t border-border flex flex-wrap items-center justify-end gap-sm"}>
              <Link href={"/cart"} className={"h-9 px-md rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-md inline-flex items-center"}>
                {"Buy Again"}
              </Link>
              <Link href={"/orders/INV-20261211-8841/items/v60-dripper/review"} className={"h-9 px-lg rounded bg-primary-dark text-on-primary-dark hover:bg-primary-hover font-label text-label-md inline-flex items-center"}>
                {"Write Review"}
              </Link>
            </div>
          </article>
        </div>
        <div id={"co-empty"} hidden className={"rounded-md border border-border bg-surface p-2xl text-center flex flex-col items-center gap-md"}>
          <h2 className={"font-title text-title-lg text-on-surface"}>
            {"No orders in this status"}
          </h2>
          <Link href={"/products"} className={"h-11 px-xl rounded bg-primary-dark text-on-primary-dark font-label text-label-lg inline-flex items-center"}>
            {"Explore Products"}
          </Link>
        </div>
      </main>
      <div id={"co-modal"} hidden className={"fixed inset-0 z-50 bg-on-surface/40 flex items-center justify-center p-lg"} role={"dialog"} aria-modal={"true"} aria-labelledby={"co-modal-title"}>
        <div className={"w-full max-w-md rounded-md border border-border bg-surface p-xl flex flex-col gap-lg"}>
          <h2 id={"co-modal-title"} className={"font-title text-title-lg text-on-surface"}>
            {"Confirm Action"}
          </h2>
          <p id={"co-modal-desc"} className={"text-body-md text-text-secondary"}>
            {"Are you sure?"}
          </p>
          <div className={"flex justify-end gap-sm pt-sm border-t border-border"}>
            <Button type={"button"} id={"co-modal-cancel"} className={"h-11 px-lg rounded border border-border bg-surface text-on-surface font-label text-label-lg"} variant={"ghost"}>
              {"Back"}
            </Button>
            <Button type={"button"} id={"co-modal-ok"} className={"h-11 px-xl rounded bg-primary-dark text-white! hover:bg-primary-hover font-label text-label-lg"} variant={"ghost"}>
              {"Confirm"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
