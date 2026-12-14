import { DesignIcon } from "@/components/design-image-and-icon"
import { Card } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import Link from "next/link"

export function OwnerInventoryOverviewView() {
  return (
    <div className={"bg-surface-container text-on-surface font-body antialiased min-h-dvh flex flex-col"}>

      <div className={"flex flex-1 min-h-dvh"} data-stitch-vh={"min-h-dvh===min-h-screen"}>
        <aside className={"hidden lg:flex w-64 bg-surface border-r border-border flex-col shrink-0 min-h-dvh"} data-stitch-vh={"min-h-dvh===min-h-screen"}>
          <div className={"h-16 px-lg border-b border-border flex items-center gap-sm"}>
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
                {"Business Owner"}
              </span>
            </div>
          </div>
          <nav aria-label={"Owner navigation"} className={"p-md flex flex-col gap-xs flex-1"}>
            <Link href={"/owner"} className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"layout-dashboard"} />
              <span>
                {"Overview"}
              </span>
            </Link>
            <Link href={"/owner/sales"} className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"bar-chart-3"} />
              <span>
                {"Sales Analytics"}
              </span>
            </Link>
            <Link href={"/owner/financial-reports"} className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"file-spreadsheet"} />
              <span>
                {"Financial Reports"}
              </span>
            </Link>
            <Link href={"/owner/expenses"} className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"wallet"} />
              <span>
                {"Expenses"}
              </span>
            </Link>
            <Link href={"/owner/transactions"} className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"credit-card"} />
              <span>
                {"Transactions"}
              </span>
            </Link>
            <Link href={"/owner/inventory"} aria-current={"page"} className={"flex items-center gap-md h-11 px-md rounded bg-primary-surface text-on-primary-surface font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"boxes"} />
              <span>
                {"Inventory"}
              </span>
            </Link>
            <Link href={"/owner/products"} className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"package"} />
              <span>
                {"Products"}
              </span>
            </Link>
            <Link href={"/owner/categories"} className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"tags"} />
              <span>
                {"Categories"}
              </span>
            </Link>
            <Link href={"/owner/orders"} className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"shopping-bag"} />
              <span>
                {"Orders"}
              </span>
            </Link>
            <Link href={"/owner/accounts"} className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"users"} />
              <span>
                {"Admins & Users"}
              </span>
            </Link>
            <Link href={"/owner/audit-logs"} className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"shield-check"} />
              <span>
                {"Audit Logs"}
              </span>
            </Link>
            <Link href={"/owner/store-settings"} className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"settings"} />
              <span>
                {"Store Settings"}
              </span>
            </Link>
          </nav>
          <div className={"mt-auto p-md border-t border-border flex flex-col gap-xs"}>
            <Link href={"/"} className={"flex items-center justify-center gap-sm h-11 px-md rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4 text-primary-dark"} aria-hidden={"true"} name={"external-link"} />
              <span>
                {"View Storefront"}
              </span>
            </Link>
            <Link href={"/login"} className={"flex items-center justify-center gap-sm h-11 px-md rounded text-text-secondary hover:bg-error-surface hover:text-on-error-surface font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"log-out"} />
              <span>
                {"Logout"}
              </span>
            </Link>
          </div>
        </aside>
        <div className={"flex-1 flex flex-col min-w-0"}>
          <header className={"h-16 bg-surface border-b border-border px-xl flex items-center justify-between gap-lg"}>
            <nav aria-label={"Breadcrumb"} className={"flex items-center gap-sm text-body-md"}>
              <Link href={"/owner"} className={"text-text-secondary hover:text-on-surface"}>
                {"Owner"}
              </Link>
              <DesignIcon className={"w-4 h-4 text-text-secondary"} aria-hidden={"true"} name={"chevron-right"} />
              <span className={"font-label text-label-lg text-on-surface"}>
                {"Inventory & Valuation"}
              </span>
            </nav>
            <Link href={"/owner/profile"} className={"flex items-center gap-sm hover:opacity-80"}>
              <div className={"w-9 h-9 rounded-full bg-primary-dark text-on-primary-dark font-label text-label-md flex items-center justify-center"}>
                {"HW"}
              </div>
              <div className={"hidden sm:flex flex-col"}>
                <span className={"font-label text-label-md text-on-surface leading-tight"}>
                  {"Hendro Wijaya"}
                </span>
                <span className={"font-body text-body-sm text-text-secondary"}>
                  {"Business Owner"}
                </span>
              </div>
            </Link>
          </header>
          <main className={"flex-1 p-xl lg:p-2xl flex flex-col gap-xl"}>
            <div>
              <h1 className={"font-headline text-headline-lg text-on-surface"}>
                {"Inventory Valuation & Purchase Costs"}
              </h1>
              <p className={"text-body-md text-text-secondary"}>
                {"Owner-only view of stock valuation, unit purchase costs (COGS), profit margins, and stock movements."}
              </p>
            </div>
            <section className={"grid grid-cols-1 sm:grid-cols-4 gap-lg"}>
              <article className={"p-lg rounded-md border border-border bg-surface"}>
                <span className={"font-label text-label-sm text-text-secondary"}>
                  {"Total Inventory Value (COGS)"}
                </span>
                <p className={"font-headline text-title-lg text-on-surface tabular-nums mt-xs"}>
                  {"Rp 84.200.000"}
                </p>
              </article>
              <article className={"p-lg rounded-md border border-border bg-surface"}>
                <span className={"font-label text-label-sm text-text-secondary"}>
                  {"Potential Retail Value"}
                </span>
                <p className={"font-headline text-title-lg text-primary-dark tabular-nums mt-xs"}>
                  {"Rp 146.500.000"}
                </p>
              </article>
              <article className={"p-lg rounded-md border border-border bg-surface"}>
                <span className={"font-label text-label-sm text-text-secondary"}>
                  {"Avg. Gross Margin"}
                </span>
                <p className={"font-headline text-title-lg text-on-success-surface tabular-nums mt-xs"}>
                  {"42.5%"}
                </p>
              </article>
              <article className={"p-lg rounded-md border border-border bg-surface"}>
                <span className={"font-label text-label-sm text-text-secondary"}>
                  {"Low-Stock SKUs"}
                </span>
                <p className={"font-headline text-title-lg text-on-warning-surface tabular-nums mt-xs"}>
                  {"3 SKUs"}
                </p>
              </article>
            </section>
            <Card className={"gap-0 py-0 rounded-md border border-border bg-surface overflow-hidden"}>
              <div className={"p-lg border-b border-border"}>
                <h2 className={"font-title text-title-lg text-on-surface"}>
                  {"SKU Cost & Valuation Breakdown"}
                </h2>
              </div>
              <div className={"overflow-x-auto"}>
                <Table className={"w-full text-left border-collapse"}>
                  <TableHeader className={"bg-surface-container border-b border-border"}>
                    <TableRow>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Product / SKU"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Stock"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Purchase Cost"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Retail Price"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Margin"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary text-right"}>
                        {"Stock Asset Value"}
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody className={"divide-y divide-border"}>
                    <TableRow className={"hover:bg-surface-container"}>
                      <TableCell className={"px-lg py-md"}>
                        <p className={"font-label text-on-surface"}>
                          {"Pour-Over Ceramic Dripper V60 Set"}
                        </p>
                        <p className={"font-mono text-body-sm text-text-secondary"}>
                          {"KN-V60-01"}
                        </p>
                      </TableCell>
                      <TableCell className={"px-lg py-md tabular-nums"}>
                        {"42 units"}
                      </TableCell>
                      <TableCell className={"px-lg py-md tabular-nums text-text-secondary"}>
                        {"Rp 155.000"}
                      </TableCell>
                      <TableCell className={"px-lg py-md tabular-nums text-on-surface"}>
                        {"Rp 285.000"}
                      </TableCell>
                      <TableCell className={"px-lg py-md"}>
                        <span className={"px-sm py-xs rounded-full bg-success-surface text-on-success-surface font-label text-label-sm tabular-nums"}>
                          {"45.6%"}
                        </span>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-right font-label text-on-surface tabular-nums"}>
                        {"Rp 6.510.000"}
                      </TableCell>
                    </TableRow>
                    <TableRow className={"hover:bg-surface-container"}>
                      <TableCell className={"px-lg py-md"}>
                        <p className={"font-label text-on-surface"}>
                          {"Gooseneck Pour Kettle 600ml"}
                        </p>
                        <p className={"font-mono text-body-sm text-text-secondary"}>
                          {"KN-KTL-04"}
                        </p>
                      </TableCell>
                      <TableCell className={"px-lg py-md tabular-nums"}>
                        {"18 units"}
                      </TableCell>
                      <TableCell className={"px-lg py-md tabular-nums text-text-secondary"}>
                        {"Rp 220.000"}
                      </TableCell>
                      <TableCell className={"px-lg py-md tabular-nums text-on-surface"}>
                        {"Rp 390.000"}
                      </TableCell>
                      <TableCell className={"px-lg py-md"}>
                        <span className={"px-sm py-xs rounded-full bg-success-surface text-on-success-surface font-label text-label-sm tabular-nums"}>
                          {"43.6%"}
                        </span>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-right font-label text-on-surface tabular-nums"}>
                        {"Rp 3.960.000"}
                      </TableCell>
                    </TableRow>
                    <TableRow className={"hover:bg-surface-container"}>
                      <TableCell className={"px-lg py-md"}>
                        <p className={"font-label text-on-surface"}>
                          {"Precision Pour-Over Coffee Scale"}
                        </p>
                        <p className={"font-mono text-body-sm text-text-secondary"}>
                          {"KN-SCL-02"}
                        </p>
                      </TableCell>
                      <TableCell className={"px-lg py-md tabular-nums text-on-error-surface font-label"}>
                        {"3 units (Low)"}
                      </TableCell>
                      <TableCell className={"px-lg py-md tabular-nums text-text-secondary"}>
                        {"Rp 185.000"}
                      </TableCell>
                      <TableCell className={"px-lg py-md tabular-nums text-on-surface"}>
                        {"Rp 318.000"}
                      </TableCell>
                      <TableCell className={"px-lg py-md"}>
                        <span className={"px-sm py-xs rounded-full bg-success-surface text-on-success-surface font-label text-label-sm tabular-nums"}>
                          {"41.8%"}
                        </span>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-right font-label text-on-surface tabular-nums"}>
                        {"Rp 555.000"}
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
