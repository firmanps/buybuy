import { DesignIcon } from "@/components/design-image-and-icon"
import { Card } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import Link from "next/link"

export function OwnerFinancialReportsView() {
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
            <Link href={"/owner/financial-reports"} aria-current={"page"} className={"flex items-center gap-md h-11 px-md rounded bg-primary-surface text-on-primary-surface font-label text-label-lg"}>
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
            <Link href={"/owner/inventory"} className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"}>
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
                {"Financial Reports"}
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
            <div className={"flex flex-wrap items-center justify-between gap-md"}>
              <div>
                <h1 className={"font-headline text-headline-lg text-on-surface"}>
                  {"Financial Reports (P&L & Cash Flow)"}
                </h1>
                <p className={"text-body-md text-text-secondary"}>
                  {"Monthly income statement, cost of goods sold (COGS), operating expenses, and net cash flow."}
                </p>
              </div>
              <select aria-label={"Select reporting period"} className={"h-11 px-md rounded border border-border bg-surface text-body-md text-on-surface"}>
                <option>
                  {"December 2026"}
                </option>
                <option>
                  {"November 2026"}
                </option>
                <option>
                  {"Q4 2026 (Oct–Dec)"}
                </option>
              </select>
            </div>
            <section className={"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-md"}>
              <article className={"p-lg rounded-md border border-border bg-surface flex flex-col gap-xs"}>
                <span className={"font-label text-label-sm text-text-secondary"}>
                  {"Gross Revenue"}
                </span>
                <p className={"font-headline text-title-lg text-on-surface tabular-nums"}>
                  {"Rp 148.600.000"}
                </p>
              </article>
              <article className={"p-lg rounded-md border border-border bg-surface flex flex-col gap-xs"}>
                <span className={"font-label text-label-sm text-text-secondary"}>
                  {"COGS"}
                </span>
                <p className={"font-headline text-title-lg text-on-error-surface tabular-nums"}>
                  {"-Rp 86.188.000"}
                </p>
              </article>
              <article className={"p-lg rounded-md border border-border bg-surface flex flex-col gap-xs"}>
                <span className={"font-label text-label-sm text-text-secondary"}>
                  {"Gross Profit"}
                </span>
                <p className={"font-headline text-title-lg text-on-surface tabular-nums"}>
                  {"Rp 62.412.000"}
                </p>
              </article>
              <article className={"p-lg rounded-md border border-border bg-surface flex flex-col gap-xs"}>
                <span className={"font-label text-label-sm text-text-secondary"}>
                  {"Operating Expenses"}
                </span>
                <p className={"font-headline text-title-lg text-on-warning-surface tabular-nums"}>
                  {"-Rp 19.850.000"}
                </p>
              </article>
              <article className={"p-lg rounded-md border border-border bg-surface flex flex-col gap-xs"}>
                <span className={"font-label text-label-sm text-text-secondary"}>
                  {"Net Profit"}
                </span>
                <p className={"font-headline text-title-lg text-on-success-surface tabular-nums"}>
                  {"Rp 42.562.000"}
                </p>
              </article>
            </section>
            <Card className={"gap-0 py-0 rounded-md border border-border bg-surface overflow-hidden"}>
              <div className={"p-lg border-b border-border flex items-center justify-between"}>
                <h2 className={"font-title text-title-lg text-on-surface"}>
                  {"Profit & Loss Statement — December 2026"}
                </h2>
                <span className={"font-label text-label-sm text-text-secondary"}>
                  {"Net Margin: 28.6%"}
                </span>
              </div>
              <div className={"overflow-x-auto"}>
                <Table className={"w-full text-left border-collapse"}>
                  <TableHeader className={"bg-surface-container border-b border-border"}>
                    <TableRow>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Line Item"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary text-right"}>
                        {"Amount (IDR)"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary text-right"}>
                        {"% of Revenue"}
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody className={"divide-y divide-border"}>
                    <TableRow>
                      <TableCell className={"px-lg py-md font-label text-on-surface"}>
                        {"Online Store Sales Revenue"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-right tabular-nums"}>
                        {"Rp 148.600.000"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-right tabular-nums"}>
                        {"100.0%"}
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className={"px-lg py-md text-text-secondary"}>
                        {"Cost of Goods Sold (Product Purchase Cost)"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-right text-on-error-surface tabular-nums"}>
                        {"-Rp 86.188.000"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-right tabular-nums"}>
                        {"58.0%"}
                      </TableCell>
                    </TableRow>
                    <TableRow className={"bg-surface-container/60"}>
                      <TableCell className={"px-lg py-md font-title text-on-surface"}>
                        {"Gross Profit"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-right font-title text-on-surface tabular-nums"}>
                        {"Rp 62.412.000"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-right font-label tabular-nums"}>
                        {"42.0%"}
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className={"px-lg py-md text-text-secondary"}>
                        {"Marketing & Paid Ads"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-right text-on-error-surface tabular-nums"}>
                        {"-Rp 6.500.000"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-right tabular-nums"}>
                        {"4.4%"}
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className={"px-lg py-md text-text-secondary"}>
                        {"Store Admin & Operations Payroll"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-right text-on-error-surface tabular-nums"}>
                        {"-Rp 8.200.000"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-right tabular-nums"}>
                        {"5.5%"}
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className={"px-lg py-md text-text-secondary"}>
                        {"Packaging, Warehouse & Utilities"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-right text-on-error-surface tabular-nums"}>
                        {"-Rp 5.150.000"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-right tabular-nums"}>
                        {"3.5%"}
                      </TableCell>
                    </TableRow>
                    <TableRow className={"bg-success-surface/40"}>
                      <TableCell className={"px-lg py-md font-headline text-title-md text-on-surface"}>
                        {"Net Operating Profit"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-right font-headline text-title-md text-on-success-surface tabular-nums"}>
                        {"Rp 42.562.000"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-right font-label text-on-success-surface tabular-nums"}>
                        {"28.6%"}
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </Card>
            <Card className={"py-0 p-xl rounded-md border border-border bg-surface flex flex-col gap-md"}>
              <h2 className={"font-title text-title-lg text-on-surface"}>
                {"Cash Flow Summary (MTD)"}
              </h2>
              <div className={"grid grid-cols-1 sm:grid-cols-3 gap-lg"}>
                <div className={"p-lg rounded bg-surface-container border border-border"}>
                  <span className={"text-body-sm text-text-secondary"}>
                    {"Cash Inflow (Settled Orders)"}
                  </span>
                  <p className={"font-headline text-title-lg text-on-success-surface tabular-nums mt-xs"}>
                    {"+Rp 142.800.000"}
                  </p>
                </div>
                <div className={"p-lg rounded bg-surface-container border border-border"}>
                  <span className={"text-body-sm text-text-secondary"}>
                    {"Cash Outflow (Restock + Expenses)"}
                  </span>
                  <p className={"font-headline text-title-lg text-on-error-surface tabular-nums mt-xs"}>
                    {"-Rp 94.350.000"}
                  </p>
                </div>
                <div className={"p-lg rounded bg-primary-surface border border-primary-light"}>
                  <span className={"text-body-sm text-on-primary-surface"}>
                    {"Net Cash Position Change"}
                  </span>
                  <p className={"font-headline text-title-lg text-primary-dark tabular-nums mt-xs"}>
                    {"+Rp 48.450.000"}
                  </p>
                </div>
              </div>
            </Card>
          </main>
        </div>
      </div>
    </div>
  )
}
