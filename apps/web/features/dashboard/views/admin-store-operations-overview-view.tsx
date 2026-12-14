import { DesignIcon, DesignImage } from "@/components/design-image-and-icon"
import { Card } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import Link from "next/link"

export function AdminStoreOperationsOverviewView() {
  return (
    <div className={"bg-surface-container text-on-surface font-body antialiased min-h-dvh flex flex-col"}>

      <div className={"flex flex-1 min-h-dvh"} data-stitch-vh={"min-h-dvh===min-h-screen"}>
        <aside id={"admin-op-sidebar"} className={"hidden lg:flex w-64 bg-surface border-r border-border flex-col shrink-0 min-h-dvh"} data-stitch-vh={"min-h-dvh===min-h-screen"}>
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
            <Link href={"/admin"} aria-current={"page"} className={"flex items-center gap-md h-11 px-md rounded bg-primary-surface text-on-primary-surface font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"layout-dashboard"} />
              <span>
                {"Overview"}
              </span>
            </Link>
            <Link href={"/admin/products"} className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg transition-colors duration-state-change"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"package"} />
              <span>
                {"Products"}
              </span>
            </Link>
            <Link href={"/admin/categories"} className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg transition-colors duration-state-change"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"tags"} />
              <span>
                {"Categories"}
              </span>
            </Link>
            <Link href={"/admin/inventory"} className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg transition-colors duration-state-change"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"boxes"} />
              <span>
                {"Inventory"}
              </span>
            </Link>
            <Link href={"/admin/orders"} className={"flex items-center justify-between h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg transition-colors duration-state-change"}>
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
            <Link href={"/admin/shipments"} className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg transition-colors duration-state-change"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"truck"} />
              <span>
                {"Shipments"}
              </span>
            </Link>
            <Link href={"/admin/transactions"} className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg transition-colors duration-state-change"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"receipt"} />
              <span>
                {"Transactions"}
              </span>
            </Link>
            <Link href={"/admin/customers"} className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg transition-colors duration-state-change"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"users"} />
              <span>
                {"Customers"}
              </span>
            </Link>
            <Link href={"/admin/reviews"} className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg transition-colors duration-state-change"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"star"} />
              <span>
                {"Reviews"}
              </span>
            </Link>
            <Link href={"/admin/profile"} className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg transition-colors duration-state-change"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"settings"} />
              <span>
                {"Settings"}
              </span>
            </Link>
          </nav>
          <div className={"p-md border-t border-border flex flex-col gap-sm"}>
            <Link href={"/"} className={"inline-flex items-center justify-center gap-sm h-11 px-md rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-lg transition-colors duration-state-change"}>
              <DesignIcon className={"w-4 h-4 text-primary-dark"} aria-hidden={"true"} name={"external-link"} />
              <span>
                {"View Storefront"}
              </span>
            </Link>
            <Link href={"/login"} className={"inline-flex items-center justify-center gap-sm h-11 px-md rounded text-on-error-surface hover:bg-error-surface font-label text-label-lg transition-colors duration-state-change"}>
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
              <span className={"text-text-secondary"}>
                {"Store Admin"}
              </span>
              <DesignIcon className={"w-4 h-4 text-text-secondary"} aria-hidden={"true"} name={"chevron-right"} />
              <span className={"font-label text-label-lg text-on-surface"}>
                {"Overview"}
              </span>
            </nav>
            <div className={"flex items-center gap-sm"}>
              <Link href={"/admin/notifications"} aria-label={"Notifications"} className={"relative inline-flex items-center justify-center w-11 h-11 rounded border border-border bg-surface text-on-surface hover:bg-surface-container"}>
                <DesignIcon className={"w-5 h-5"} aria-hidden={"true"} name={"bell"} />
                <span className={"absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-primary"} />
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
          <main className={"flex-1 p-xl lg:p-2xl flex flex-col gap-xl"}>
            <div className={"flex flex-wrap items-center justify-between gap-md"}>
              <div>
                <h1 data-design-text-token={"headline-lg"} className={"font-headline text-headline-lg text-on-surface"}>
                  {"Store Operations Overview"}
                </h1>
                <p className={"text-body-md text-text-secondary"}>
                  {"Daily order fulfillment, stock status, and storefront operations for BuyBuy Official Store."}
                </p>
              </div>
              <Link href={"/admin/products/new"} data-component-id={"button-with-icon"} data-component-type={"button"} data-component-variant={"with-icon"} className={"inline-flex items-center justify-center gap-sm h-11 px-xl rounded bg-primary-dark text-on-primary-dark hover:bg-primary-hover transition-colors duration-state-change"}>
                <DesignIcon className={"w-4 h-4"} aria-hidden={"true"} name={"plus"} />
                <span data-design-text-token={"label-lg"} className={"font-label text-label-lg"}>
                  {"Add Product"}
                </span>
              </Link>
            </div>
            <section aria-label={"Operational key metrics"} className={"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg"}>
              <Link href={"/admin/orders"} data-component-id={"card-elevated"} data-component-type={"card"} data-component-variant={"elevated"} className={"p-xl rounded-md border border-border bg-surface hover:border-primary transition-colors duration-state-change flex flex-col gap-sm"}>
                <header className={"flex items-center justify-between"}>
                  <h2 className={"font-label text-label-md text-text-secondary"}>
                    {"Pending Orders"}
                  </h2>
                  <span className={"w-8 h-8 rounded bg-warning-surface text-on-warning-surface flex items-center justify-center"}>
                    <DesignIcon className={"w-4 h-4"} aria-hidden={"true"} name={"clock"} />
                  </span>
                </header>
                <p className={"font-headline text-headline-lg text-on-surface tabular-nums"}>
                  {"12"}
                </p>
                <p className={"text-body-sm text-text-secondary"}>
                  {"Awaiting payment confirmation"}
                </p>
              </Link>
              <Link href={"/admin/orders"} data-component-id={"card-elevated"} data-component-type={"card"} data-component-variant={"elevated"} className={"p-xl rounded-md border border-border bg-surface hover:border-primary transition-colors duration-state-change flex flex-col gap-sm"}>
                <header className={"flex items-center justify-between"}>
                  <h2 className={"font-label text-label-md text-text-secondary"}>
                    {"Orders to Process"}
                  </h2>
                  <span className={"w-8 h-8 rounded bg-primary-surface text-on-primary-surface flex items-center justify-center"}>
                    <DesignIcon className={"w-4 h-4"} aria-hidden={"true"} name={"package-check"} />
                  </span>
                </header>
                <p className={"font-headline text-headline-lg text-on-surface tabular-nums"}>
                  {"6"}
                </p>
                <p className={"text-body-sm text-on-primary-surface"}>
                  {"Ready to pack & hand over"}
                </p>
              </Link>
              <Link href={"/admin/shipments"} data-component-id={"card-elevated"} data-component-type={"card"} data-component-variant={"elevated"} className={"p-xl rounded-md border border-border bg-surface hover:border-primary transition-colors duration-state-change flex flex-col gap-sm"}>
                <header className={"flex items-center justify-between"}>
                  <h2 className={"font-label text-label-md text-text-secondary"}>
                    {"Active Shipments"}
                  </h2>
                  <span className={"w-8 h-8 rounded bg-primary-surface text-on-primary-surface flex items-center justify-center"}>
                    <DesignIcon className={"w-4 h-4"} aria-hidden={"true"} name={"truck"} />
                  </span>
                </header>
                <p className={"font-headline text-headline-lg text-on-surface tabular-nums"}>
                  {"9"}
                </p>
                <p className={"text-body-sm text-text-secondary"}>
                  {"In transit via JNE & SiCepat"}
                </p>
              </Link>
              <Link href={"/admin/inventory"} data-component-id={"card-elevated"} data-component-type={"card"} data-component-variant={"elevated"} className={"p-xl rounded-md border border-border bg-surface hover:border-primary transition-colors duration-state-change flex flex-col gap-sm"}>
                <header className={"flex items-center justify-between"}>
                  <h2 className={"font-label text-label-md text-text-secondary"}>
                    {"Low-Stock Alerts"}
                  </h2>
                  <span className={"w-8 h-8 rounded bg-error-surface text-on-error-surface flex items-center justify-center"}>
                    <DesignIcon className={"w-4 h-4"} aria-hidden={"true"} name={"alert-triangle"} />
                  </span>
                </header>
                <p className={"font-headline text-headline-lg text-on-surface tabular-nums"}>
                  {"3"}
                </p>
                <p className={"text-body-sm text-on-error-surface"}>
                  {"Below 5 units remaining"}
                </p>
              </Link>
            </section>
            <div className={"grid grid-cols-1 lg:grid-cols-12 gap-xl"}>
              <Card className={"py-0 lg:col-span-7 p-xl rounded-md border border-border bg-surface flex flex-col gap-lg"}>
                <div className={"flex items-center justify-between"}>
                  <div>
                    <h2 className={"font-title text-title-lg text-on-surface"}>
                      {"Low-Stock Alerts"}
                    </h2>
                    <p className={"text-body-sm text-text-secondary"}>
                      {"Products requiring immediate stock replenishment"}
                    </p>
                  </div>
                  <Link href={"/admin/inventory"} className={"font-label text-label-lg text-on-primary-surface hover:underline"}>
                    {"Manage Inventory"}
                  </Link>
                </div>
                <div className={"flex flex-col divide-y divide-border"}>
                  <div className={"py-md flex items-center justify-between gap-md"}>
                    <div className={"flex items-center gap-md"}>
                      <DesignImage src={"/images/design/ac82a0ee1eb2.png"} alt={"Precision Pour-Over Coffee Scale"} className={"w-12 h-12 rounded object-cover border border-border"} />
                      <div>
                        <p className={"font-title text-title-md text-on-surface"}>
                          {"Precision Pour-Over Coffee Scale"}
                        </p>
                        <p className={"text-body-sm text-text-secondary font-mono"}>
                          {"SKU KN-SCL-02 · Threshold: 10 units"}
                        </p>
                      </div>
                    </div>
                    <div className={"flex items-center gap-sm"}>
                      <span className={"px-sm py-xs rounded-full bg-error-surface text-on-error-surface font-label text-label-sm tabular-nums"}>
                        {"3 left"}
                      </span>
                      <Link href={"/admin/inventory"} className={"h-9 px-md rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-sm inline-flex items-center"}>
                        {"Adjust"}
                      </Link>
                    </div>
                  </div>
                  <div className={"py-md flex items-center justify-between gap-md"}>
                    <div className={"flex items-center gap-md"}>
                      <DesignImage src={"https://lh3.googleusercontent.com/aida/ALJJyrCLP5zC4X12J5z1s_H-Cx1RI118_CUZfhnx6nKsMdrzpPy6A8P4cdaRNax-OhokEnUuelVoH1yOhAWFtdRS088xohyMdzf40nFBDKez7Mu7WoXXY6QaYcGrMdE6lSHwl1ZDtsa0rtlGLrZwMNh-pFOH7yso_YCwT5Vz4PWUunNyFzO45uBzLP4pLoDuhKWlN-ns-gXxhKKtrEQvhg0rOmdUdTkHqILav3mPT4yP6sCtZgaDTyl1Tpo"} alt={"Gooseneck Pour Kettle 600ml"} className={"w-12 h-12 rounded object-cover border border-border"} />
                      <div>
                        <p className={"font-title text-title-md text-on-surface"}>
                          {"Gooseneck Pour Kettle 600ml"}
                        </p>
                        <p className={"text-body-sm text-text-secondary font-mono"}>
                          {"SKU KN-KTL-04 · Threshold: 8 units"}
                        </p>
                      </div>
                    </div>
                    <div className={"flex items-center gap-sm"}>
                      <span className={"px-sm py-xs rounded-full bg-warning-surface text-on-warning-surface font-label text-label-sm tabular-nums"}>
                        {"4 left"}
                      </span>
                      <Link href={"/admin/inventory"} className={"h-9 px-md rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-sm inline-flex items-center"}>
                        {"Adjust"}
                      </Link>
                    </div>
                  </div>
                  <div className={"py-md flex items-center justify-between gap-md"}>
                    <div className={"flex items-center gap-md"}>
                      <DesignImage src={"https://lh3.googleusercontent.com/aida/ALJJyrA1zsyDM8onebRYDEzzsMfXzYRODsZz-Lf47BL6ydeWQb7yfB5JjoEyE-uhdYWfIT6KxEGEE-8Y5Lko_K3YoAWEBwhDkXllTLNq725sYwe4slJeGFX6AQBcVUX-fl6-BTr4If-fcxwhUyjqJLCQAJanECCeedXlbsgjpyHeqYXUIahAp03T8n6nlQUcKbaKx1Do_g5xE0e0Uluos8-5fKpBCPPhkYHFxgUMQHrxveuSXnEibJKt"} alt={"Toraja Sapan Specialty Beans 250g"} className={"w-12 h-12 rounded object-cover border border-border"} />
                      <div>
                        <p className={"font-title text-title-md text-on-surface"}>
                          {"Toraja Sapan Specialty Beans 250g"}
                        </p>
                        <p className={"text-body-sm text-text-secondary font-mono"}>
                          {"SKU KN-BNS-09 · Threshold: 15 units"}
                        </p>
                      </div>
                    </div>
                    <div className={"flex items-center gap-sm"}>
                      <span className={"px-sm py-xs rounded-full bg-warning-surface text-on-warning-surface font-label text-label-sm tabular-nums"}>
                        {"4 left"}
                      </span>
                      <Link href={"/admin/inventory"} className={"h-9 px-md rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-sm inline-flex items-center"}>
                        {"Adjust"}
                      </Link>
                    </div>
                  </div>
                </div>
              </Card>
              <Card className={"py-0 lg:col-span-5 p-xl rounded-md border border-border bg-surface flex flex-col gap-lg"}>
                <div className={"flex items-center justify-between"}>
                  <h2 className={"font-title text-title-lg text-on-surface"}>
                    {"Recent Operational Activity"}
                  </h2>
                  <Link href={"/admin/notifications"} className={"font-label text-label-md text-on-primary-surface hover:underline"}>
                    {"All Alerts"}
                  </Link>
                </div>
                <div className={"flex flex-col gap-md"}>
                  <div className={"flex items-start gap-md p-md rounded bg-surface-container border border-border"}>
                    <span className={"w-8 h-8 rounded-full bg-primary-surface text-on-primary-surface flex items-center justify-center shrink-0"}>
                      <DesignIcon className={"w-4 h-4"} aria-hidden={"true"} name={"shopping-bag"} />
                    </span>
                    <div className={"flex-1 min-w-0"}>
                      <p className={"font-label text-label-md text-on-surface"}>
                        {"New Paid Order "}
                        <span className={"font-mono"}>
                          {"INV-20261211-8841"}
                        </span>
                      </p>
                      <p className={"text-body-sm text-text-secondary"}>
                        {"Nadia Kusuma · Ready for packing · 10 mins ago"}
                      </p>
                    </div>
                  </div>
                  <div className={"flex items-start gap-md p-md rounded bg-surface-container border border-border"}>
                    <span className={"w-8 h-8 rounded-full bg-success-surface text-on-success-surface flex items-center justify-center shrink-0"}>
                      <DesignIcon className={"w-4 h-4"} aria-hidden={"true"} name={"truck"} />
                    </span>
                    <div className={"flex-1 min-w-0"}>
                      <p className={"font-label text-label-md text-on-surface"}>
                        {"Shipment Picked Up ("}
                        <span className={"font-mono"}>
                          {"004198223109"}
                        </span>
                        {")"}
                      </p>
                      <p className={"text-body-sm text-text-secondary"}>
                        {"SiCepat REG collected order INV-20261210-8790 · 2 hrs ago"}
                      </p>
                    </div>
                  </div>
                  <div className={"flex items-start gap-md p-md rounded bg-surface-container border border-border"}>
                    <span className={"w-8 h-8 rounded-full bg-primary-surface text-on-primary-surface flex items-center justify-center shrink-0"}>
                      <DesignIcon className={"w-4 h-4"} aria-hidden={"true"} name={"check-circle-2"} />
                    </span>
                    <div className={"flex-1 min-w-0"}>
                      <p className={"font-label text-label-md text-on-surface"}>
                        {"Product Published Directly"}
                      </p>
                      <p className={"text-body-sm text-text-secondary"}>
                        {"Ceramic Pour-Over Dripper V60 is now live · 5 hrs ago"}
                      </p>
                    </div>
                  </div>
                  <div className={"flex items-start gap-md p-md rounded bg-surface-container border border-border"}>
                    <span className={"w-8 h-8 rounded-full bg-warning-surface text-on-warning-surface flex items-center justify-center shrink-0"}>
                      <DesignIcon className={"w-4 h-4"} aria-hidden={"true"} name={"star"} />
                    </span>
                    <div className={"flex-1 min-w-0"}>
                      <p className={"font-label text-label-md text-on-surface"}>
                        {"New 5-Star Customer Review"}
                      </p>
                      <p className={"text-body-sm text-text-secondary"}>
                        {"Dina Permata reviewed Pour-Over Ceramic Dripper · Yesterday"}
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
            <Card data-component-id={"table-interactive"} data-component-type={"table"} data-component-variant={"interactive"} className={"gap-0 py-0 rounded-md border border-border bg-surface overflow-hidden"}>
              <div className={"p-lg border-b border-border flex items-center justify-between gap-md"}>
                <h2 className={"font-title text-title-lg text-on-surface"}>
                  {"Recent Orders"}
                </h2>
                <Link href={"/admin/orders"} className={"font-label text-label-lg text-on-primary-surface hover:underline"}>
                  {"View All Orders"}
                </Link>
              </div>
              <div className={"overflow-x-auto"}>
                <Table className={"w-full text-left border-collapse"}>
                  <TableHeader className={"bg-surface-container border-b border-border"}>
                    <TableRow>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Order ID"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Customer"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Payment"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Order Status"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Courier"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary text-right"}>
                        {"Action"}
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody className={"divide-y divide-border"}>
                    <TableRow className={"hover:bg-surface-container transition-colors duration-state-change"}>
                      <TableCell className={"px-lg py-md font-mono text-mono-md"}>
                        <Link href={"/admin/orders/INV-20261211-8841"} className={"text-primary-dark hover:underline"}>
                          {"INV-20261211-8841"}
                        </Link>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface"}>
                        {"Nadia Kusuma"}
                      </TableCell>
                      <TableCell className={"px-lg py-md"}>
                        <span className={"px-sm py-xs rounded-full bg-success-surface text-on-success-surface font-label text-label-sm"}>
                          {"Paid"}
                        </span>
                      </TableCell>
                      <TableCell className={"px-lg py-md"}>
                        <span className={"px-sm py-xs rounded-full bg-warning-surface text-on-warning-surface font-label text-label-sm"}>
                          {"To Process"}
                        </span>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-text-secondary"}>
                        {"JNE REG"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-right"}>
                        <Link href={"/admin/orders/INV-20261211-8841"} className={"font-label text-label-md text-primary-dark hover:underline"}>
                          {"Process Order"}
                        </Link>
                      </TableCell>
                    </TableRow>
                    <TableRow className={"hover:bg-surface-container transition-colors duration-state-change"}>
                      <TableCell className={"px-lg py-md font-mono text-mono-md"}>
                        <Link href={"/admin/orders/INV-20261211-8841"} className={"text-primary-dark hover:underline"}>
                          {"INV-20261210-8790"}
                        </Link>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface"}>
                        {"Nadia Kusuma"}
                      </TableCell>
                      <TableCell className={"px-lg py-md"}>
                        <span className={"px-sm py-xs rounded-full bg-success-surface text-on-success-surface font-label text-label-sm"}>
                          {"Paid"}
                        </span>
                      </TableCell>
                      <TableCell className={"px-lg py-md"}>
                        <span className={"px-sm py-xs rounded-full bg-primary-surface text-on-primary-surface font-label text-label-sm"}>
                          {"Shipped"}
                        </span>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-text-secondary"}>
                        {"SiCepat REG"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-right"}>
                        <Link href={"/admin/shipments/004198223109"} className={"font-label text-label-md text-primary-dark hover:underline"}>
                          {"Track"}
                        </Link>
                      </TableCell>
                    </TableRow>
                    <TableRow className={"hover:bg-surface-container transition-colors duration-state-change"}>
                      <TableCell className={"px-lg py-md font-mono text-mono-md"}>
                        <Link href={"/admin/orders/INV-20261211-8841"} className={"text-primary-dark hover:underline"}>
                          {"INV-20261208-8612"}
                        </Link>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface"}>
                        {"Dina Permata"}
                      </TableCell>
                      <TableCell className={"px-lg py-md"}>
                        <span className={"px-sm py-xs rounded-full bg-success-surface text-on-success-surface font-label text-label-sm"}>
                          {"Paid"}
                        </span>
                      </TableCell>
                      <TableCell className={"px-lg py-md"}>
                        <span className={"px-sm py-xs rounded-full bg-success-surface text-on-success-surface font-label text-label-sm"}>
                          {"Completed"}
                        </span>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-text-secondary"}>
                        {"J&T Express"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-right"}>
                        <Link href={"/admin/orders/INV-20261211-8841"} className={"font-label text-label-md text-primary-dark hover:underline"}>
                          {"View"}
                        </Link>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </Card>
          </main>
        </div>
      </div>
    </div>
  )
}
