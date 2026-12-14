import { DesignIcon } from "@/components/design-image-and-icon"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"

export function AdminNotificationsView() {
  return (
    <div className={"bg-surface-container text-on-surface font-body antialiased min-h-dvh flex flex-col"}>

      <div className={"flex flex-1 min-h-dvh"} data-stitch-vh={"min-h-dvh===min-h-screen"}>
        <aside className={"hidden lg:flex w-64 bg-surface border-r border-border flex-col shrink-0 min-h-dvh"} data-stitch-vh={"min-h-dvh===min-h-screen"}>
          <div className={"h-16 px-lg border-b border-border flex items-center justify-between"}>
            <Link href={"/admin"} className={"flex items-center gap-sm"}>
              <svg width={"32"} height={"32"} viewBox={"0 0 36 36"} fill={"none"} aria-hidden={"true"}>
                <rect width={"36"} height={"36"} rx={"10"} fill={"#F0F9FF"} />
                <path d={"M12 13V11C12 7.68629 14.6863 5 18 5C21.3137 5 24 7.68629 24 11V13"} stroke={"#0EA5E9"} strokeWidth={"2.2"} strokeLinecap={"round"} />
                <rect x={"8"} y={"12"} width={"20"} height={"18"} rx={"4"} fill={"#0EA5E9"} />
                <path d={"M15 16.5H18.5C19.8807 16.5 21 17.5074 21 18.75C21 19.65 20.41 20.42 19.55 20.76C20.58 21.08 21.3 21.95 21.3 23C21.3 24.3807 20.11 25.5 18.65 25.5H15V16.5Z"} stroke={"#FFFFFF"} strokeWidth={"1.8"} strokeLinejoin={"round"} />
                <path d={"M15 20.9H18.8"} stroke={"#FFFFFF"} strokeWidth={"1.8"} strokeLinecap={"round"} />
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
            <Link href={"/admin"} className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"layout-dashboard"} />
              <span>
                {"Overview"}
              </span>
            </Link>
            <Link href={"/admin/products"} className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"package"} />
              <span>
                {"Products"}
              </span>
            </Link>
            <Link href={"/admin/categories"} className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"tags"} />
              <span>
                {"Categories"}
              </span>
            </Link>
            <Link href={"/admin/inventory"} className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"boxes"} />
              <span>
                {"Inventory"}
              </span>
            </Link>
            <Link href={"/admin/orders"} className={"flex items-center justify-between h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"}>
              <span className={"flex items-center gap-md"}>
                <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"shopping-bag"} />
                <span>
                  {"Orders"}
                </span>
              </span>
              <span className={"px-sm py-0.5 rounded-full bg-primary-surface text-on-primary-surface text-label-sm tabular-nums"}>
                {"6"}
              </span>
            </Link>
            <Link href={"/admin/shipments"} className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"truck"} />
              <span>
                {"Shipments"}
              </span>
            </Link>
            <Link href={"/admin/transactions"} className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"receipt"} />
              <span>
                {"Transactions"}
              </span>
            </Link>
            <Link href={"/admin/customers"} className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"users"} />
              <span>
                {"Customers"}
              </span>
            </Link>
            <Link href={"/admin/reviews"} className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"star"} />
              <span>
                {"Reviews"}
              </span>
            </Link>
            <Link href={"/admin/profile"} className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"settings"} />
              <span>
                {"Settings"}
              </span>
            </Link>
          </nav>
          <div className={"p-md border-t border-border flex flex-col gap-sm"}>
            <Link href={"/"} className={"inline-flex items-center justify-center gap-sm h-11 px-md rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4 text-primary-dark"} aria-hidden={"true"} name={"external-link"} />
              <span>
                {"View Storefront"}
              </span>
            </Link>
            <Link href={"/login"} className={"inline-flex items-center justify-center gap-sm h-11 px-md rounded text-on-error-surface hover:bg-error-surface font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4"} aria-hidden={"true"} name={"log-out"} />
              <span>
                {"Logout"}
              </span>
            </Link>
          </div>
        </aside>
        <div className={"flex-1 flex flex-col min-w-0"}>
          <header className={"h-16 bg-surface border-b border-border px-xl flex items-center justify-between gap-lg"}>
            <nav aria-label={"Breadcrumb"} className={"flex items-center gap-sm text-body-md"}>
              <Link href={"/admin"} className={"text-text-secondary hover:text-on-surface"}>
                {"Store Admin"}
              </Link>
              <DesignIcon className={"w-4 h-4 text-text-secondary"} aria-hidden={"true"} name={"chevron-right"} />
              <span className={"font-label text-label-lg text-on-surface"}>
                {"Notifications"}
              </span>
            </nav>
            <div className={"flex items-center gap-sm"}>
              <Link href={"/admin/notifications"} aria-label={"Notifications"} className={"relative inline-flex items-center justify-center w-11 h-11 rounded border border-primary bg-primary-surface text-on-primary-surface"}>
                <DesignIcon className={"w-5 h-5"} aria-hidden={"true"} name={"bell"} />
              </Link>
              <Link href={"/admin/profile"} className={"flex items-center gap-sm pl-sm"}>
                <div className={"w-9 h-9 rounded-full bg-primary-surface text-on-primary-surface font-label text-label-md flex items-center justify-center"}>
                  {"BS"}
                </div>
                <div className={"hidden sm:flex flex-col"}>
                  <span className={"font-label text-label-md text-on-surface leading-tight"}>
                    {"Budi Santoso"}
                  </span>
                  <span className={"font-body text-body-sm text-text-secondary"}>
                    {"Store Admin"}
                  </span>
                </div>
              </Link>
            </div>
          </header>
          <main className={"flex-1 p-xl lg:p-2xl flex flex-col gap-xl max-w-5xl w-full"}>
            <div className={"flex flex-wrap items-center justify-between gap-md"}>
              <div>
                <h1 className={"font-headline text-headline-lg text-on-surface"}>
                  {"Operational Notifications"}
                </h1>
                <p className={"text-body-md text-text-secondary"}>
                  {"New paid orders, shipment updates, customer reviews, and low-stock alerts."}
                </p>
              </div>
              <Button type={"button"} id={"sn-mark-all"} className={"h-11 px-lg rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-lg"} variant={"ghost"}>
                {"Mark All as Read"}
              </Button>
            </div>
            <div className={"flex flex-wrap items-center gap-xs border-b border-border pb-md"} role={"tablist"} aria-label={"Notification filters"}>
              <Button type={"button"} role={"tab"} aria-selected={"true"} className={"sn-tab h-9 px-md rounded font-label text-label-md bg-primary-surface text-on-primary-surface"} data-filter={"all"} variant={"ghost"}>
                {"All"}
              </Button>
              <Button type={"button"} role={"tab"} aria-selected={"false"} className={"sn-tab h-9 px-md rounded font-label text-label-md text-text-secondary hover:bg-surface"} data-filter={"unread"} variant={"ghost"}>
                {"Unread"}
              </Button>
              <Button type={"button"} role={"tab"} aria-selected={"false"} className={"sn-tab h-9 px-md rounded font-label text-label-md text-text-secondary hover:bg-surface"} data-filter={"product"} variant={"ghost"}>
                {"Product Reviews"}
              </Button>
              <Button type={"button"} role={"tab"} aria-selected={"false"} className={"sn-tab h-9 px-md rounded font-label text-label-md text-text-secondary hover:bg-surface"} data-filter={"order"} variant={"ghost"}>
                {"Orders & Shipments"}
              </Button>
              <Button type={"button"} role={"tab"} aria-selected={"false"} className={"sn-tab h-9 px-md rounded font-label text-label-md text-text-secondary hover:bg-surface"} data-filter={"inventory"} variant={"ghost"}>
                {"Inventory"}
              </Button>
            </div>
            <Card className={"gap-0 py-0 rounded-md border border-border bg-surface divide-y divide-border overflow-hidden"}>
              <article className={"sn-item p-lg flex flex-wrap items-center justify-between gap-md bg-primary-surface/40"} data-cat={"order"} data-unread={"true"}>
                <div className={"flex items-center gap-md"}>
                  <span className={"w-10 h-10 rounded-full bg-primary-surface text-on-primary-surface flex items-center justify-center shrink-0"}>
                    <DesignIcon className={"w-5 h-5"} aria-hidden={"true"} name={"shopping-bag"} />
                  </span>
                  <div className={"flex flex-col gap-xs"}>
                    <div className={"flex items-center gap-sm"}>
                      <span className={"sn-dot w-2 h-2 rounded-full bg-primary shrink-0"} />
                      <h2 className={"font-label text-label-lg text-on-surface"}>
                        {"New Paid Order Received · INV-20261211-8841"}
                      </h2>
                    </div>
                    <p className={"text-body-md text-text-secondary"}>
                      {"Nadia Kusuma paid Rp 592.000 via BCA Virtual Account. Confirm and pack by 12 Dec 2026."}
                    </p>
                    <span className={"text-body-sm text-text-secondary"}>
                      {"11 Dec 2026, 14:22 WIB"}
                    </span>
                  </div>
                </div>
                <Link href={"/admin/orders/INV-20261211-8841"} className={"h-9 px-md rounded bg-primary-dark text-on-primary-dark hover:bg-primary-hover font-label text-label-md inline-flex items-center"}>
                  {"Process Order"}
                </Link>
              </article>
              <article className={"sn-item p-lg flex flex-wrap items-center justify-between gap-md bg-primary-surface/40"} data-cat={"product"} data-unread={"true"}>
                <div className={"flex items-center gap-md"}>
                  <span className={"w-10 h-10 rounded-full bg-warning-surface text-on-warning-surface flex items-center justify-center shrink-0"}>
                    <DesignIcon className={"w-5 h-5"} aria-hidden={"true"} name={"alert-circle"} />
                  </span>
                  <div className={"flex flex-col gap-xs"}>
                    <div className={"flex items-center gap-sm"}>
                      <span className={"sn-dot w-2 h-2 rounded-full bg-primary shrink-0"} />
                      <h2 className={"font-label text-label-lg text-on-surface"}>
                        {"Admin Requested Changes on Product"}
                      </h2>
                    </div>
                    <p className={"text-body-md text-text-secondary"}>
                      {"Gooseneck Electric Kettle 800ml requires clearer voltage specs and real product photos before approval."}
                    </p>
                    <span className={"text-body-sm text-text-secondary"}>
                      {"11 Dec 2026, 11:05 WIB"}
                    </span>
                  </div>
                </div>
                <Link href={"/admin/products/v60-dripper/edit"} className={"h-9 px-md rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-md inline-flex items-center"}>
                  {"Edit & Resubmit"}
                </Link>
              </article>
              <article className={"sn-item p-lg flex flex-wrap items-center justify-between gap-md bg-primary-surface/40"} data-cat={"inventory"} data-unread={"true"}>
                <div className={"flex items-center gap-md"}>
                  <span className={"w-10 h-10 rounded-full bg-warning-surface text-on-warning-surface flex items-center justify-center shrink-0"}>
                    <DesignIcon className={"w-5 h-5"} aria-hidden={"true"} name={"boxes"} />
                  </span>
                  <div className={"flex flex-col gap-xs"}>
                    <div className={"flex items-center gap-sm"}>
                      <span className={"sn-dot w-2 h-2 rounded-full bg-primary shrink-0"} />
                      <h2 className={"font-label text-label-lg text-on-surface"}>
                        {"Low-Stock Warning · 2 SKUs Running Low"}
                      </h2>
                    </div>
                    <p className={"text-body-md text-text-secondary"}>
                      {"Toraja Sapan Specialty Beans 250g (4 left) and Gooseneck Electric Kettle 800ml (7 left) are below threshold."}
                    </p>
                    <span className={"text-body-sm text-text-secondary"}>
                      {"11 Dec 2026, 09:30 WIB"}
                    </span>
                  </div>
                </div>
                <Link href={"/admin/inventory"} className={"h-9 px-md rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-md inline-flex items-center"}>
                  {"Adjust Stock"}
                </Link>
              </article>
              <article className={"sn-item p-lg flex flex-wrap items-center justify-between gap-md"} data-cat={"product"} data-unread={"false"}>
                <div className={"flex items-center gap-md"}>
                  <span className={"w-10 h-10 rounded-full bg-success-surface text-on-success-surface flex items-center justify-center shrink-0"}>
                    <DesignIcon className={"w-5 h-5"} aria-hidden={"true"} name={"check-circle-2"} />
                  </span>
                  <div className={"flex flex-col gap-xs"}>
                    <h2 className={"font-label text-label-lg text-on-surface"}>
                      {"Product Approved · V60 Ceramic Coffee Dripper 02"}
                    </h2>
                    <p className={"text-body-md text-text-secondary"}>
                      {"Your product passed admin review and is now live on the BuyBuy marketplace."}
                    </p>
                    <span className={"text-body-sm text-text-secondary"}>
                      {"10 Dec 2026, 16:12 WIB"}
                    </span>
                  </div>
                </div>
                <Link href={"/admin/products"} className={"h-9 px-md rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-md inline-flex items-center"}>
                  {"View Product"}
                </Link>
              </article>
              <article className={"sn-item p-lg flex flex-wrap items-center justify-between gap-md"} data-cat={"order"} data-unread={"false"}>
                <div className={"flex items-center gap-md"}>
                  <span className={"w-10 h-10 rounded-full bg-primary-surface text-on-primary-surface flex items-center justify-center shrink-0"}>
                    <DesignIcon className={"w-5 h-5"} aria-hidden={"true"} name={"truck"} />
                  </span>
                  <div className={"flex flex-col gap-xs"}>
                    <h2 className={"font-label text-label-lg text-on-surface"}>
                      {"Shipment Status Updated · 004198223109"}
                    </h2>
                    <p className={"text-body-md text-text-secondary"}>
                      {"SiCepat REG arrived at Surabaya Hub for order INV-20261210-8790."}
                    </p>
                    <span className={"text-body-sm text-text-secondary"}>
                      {"10 Dec 2026, 22:40 WIB"}
                    </span>
                  </div>
                </div>
                <Link href={"/admin/shipments/004198223109"} className={"h-9 px-md rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-md inline-flex items-center"}>
                  {"Track Shipment"}
                </Link>
              </article>
              <article className={"sn-item p-lg flex flex-wrap items-center justify-between gap-md"} data-cat={"product"} data-unread={"false"}>
                <div className={"flex items-center gap-md"}>
                  <span className={"w-10 h-10 rounded-full bg-error-surface text-on-error-surface flex items-center justify-center shrink-0"}>
                    <DesignIcon className={"w-5 h-5"} aria-hidden={"true"} name={"x-circle"} />
                  </span>
                  <div className={"flex flex-col gap-xs"}>
                    <h2 className={"font-label text-label-lg text-on-surface"}>
                      {"Product Rejected · Aceh Gayo Robusta 1kg"}
                    </h2>
                    <p className={"text-body-md text-text-secondary"}>
                      {"Rejected due to missing roast date and BPOM/PIRT certification details in description."}
                    </p>
                    <span className={"text-body-sm text-text-secondary"}>
                      {"09 Dec 2026, 13:45 WIB"}
                    </span>
                  </div>
                </div>
                <Link href={"/admin/products/v60-dripper/edit"} className={"h-9 px-md rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-md inline-flex items-center"}>
                  {"Review Reason"}
                </Link>
              </article>
            </Card>
          </main>
        </div>
      </div>
    </div>
  )
}
