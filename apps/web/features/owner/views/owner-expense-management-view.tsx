import { DesignIcon } from "@/components/design-image-and-icon"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import Link from "next/link"

export function OwnerExpenseManagementView() {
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
            <Link href={"/owner/expenses"} aria-current={"page"} className={"flex items-center gap-md h-11 px-md rounded bg-primary-surface text-on-primary-surface font-label text-label-lg"}>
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
                {"Expense Management"}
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
                  {"Operational Expenses"}
                </h1>
                <p className={"text-body-md text-text-secondary"}>
                  {"Record and categorize marketing, warehouse, payroll, and utility expenses."}
                </p>
              </div>
              <Button type={"button"} id={"btn-open-exp"} className={"h-11 px-xl rounded bg-primary-dark text-on-primary-dark hover:bg-primary-hover font-label text-label-lg inline-flex items-center gap-xs"} variant={"ghost"}>
                <DesignIcon className={"w-4 h-4"} aria-hidden={"true"} name={"plus"} />
                <span>
                  {"Record Expense"}
                </span>
              </Button>
            </div>
            <div id={"exp-toast"} hidden role={"status"} className={"p-md rounded border border-success bg-success-surface text-on-success-surface font-label text-label-md"} />
            <section className={"grid grid-cols-1 sm:grid-cols-4 gap-lg"}>
              <article className={"p-lg rounded-md border border-border bg-surface"}>
                <span className={"font-label text-label-sm text-text-secondary"}>
                  {"Total MTD Expenses"}
                </span>
                <p className={"font-headline text-title-lg text-on-surface tabular-nums mt-xs"}>
                  {"Rp 19.850.000"}
                </p>
              </article>
              <article className={"p-lg rounded-md border border-border bg-surface"}>
                <span className={"font-label text-label-sm text-text-secondary"}>
                  {"Marketing & Ads"}
                </span>
                <p className={"font-headline text-title-lg text-on-surface tabular-nums mt-xs"}>
                  {"Rp 6.500.000"}
                </p>
              </article>
              <article className={"p-lg rounded-md border border-border bg-surface"}>
                <span className={"font-label text-label-sm text-text-secondary"}>
                  {"Staff Payroll"}
                </span>
                <p className={"font-headline text-title-lg text-on-surface tabular-nums mt-xs"}>
                  {"Rp 8.200.000"}
                </p>
              </article>
              <article className={"p-lg rounded-md border border-border bg-surface"}>
                <span className={"font-label text-label-sm text-text-secondary"}>
                  {"Warehouse & Ops"}
                </span>
                <p className={"font-headline text-title-lg text-on-surface tabular-nums mt-xs"}>
                  {"Rp 5.150.000"}
                </p>
              </article>
            </section>
            <Card className={"gap-0 py-0 rounded-md border border-border bg-surface overflow-hidden"}>
              <div className={"overflow-x-auto"}>
                <Table className={"w-full text-left border-collapse"}>
                  <TableHeader className={"bg-surface-container border-b border-border"}>
                    <TableRow>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Date"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Category"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Description"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary text-right"}>
                        {"Amount (IDR)"}
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody id={"exp-tbody"} className={"divide-y divide-border"}>
                    <TableRow className={"hover:bg-surface-container"}>
                      <TableCell className={"px-lg py-md text-body-sm text-text-secondary tabular-nums"}>
                        {"10 Dec 2026"}
                      </TableCell>
                      <TableCell className={"px-lg py-md"}>
                        <span className={"px-sm py-xs rounded-full bg-primary-surface text-on-primary-surface font-label text-label-sm"}>
                          {"Marketing"}
                        </span>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface"}>
                        {"Meta & Instagram Year-End Campaign"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-right font-label text-on-error-surface tabular-nums"}>
                        {"-Rp 4.500.000"}
                      </TableCell>
                    </TableRow>
                    <TableRow className={"hover:bg-surface-container"}>
                      <TableCell className={"px-lg py-md text-body-sm text-text-secondary tabular-nums"}>
                        {"05 Dec 2026"}
                      </TableCell>
                      <TableCell className={"px-lg py-md"}>
                        <span className={"px-sm py-xs rounded-full bg-surface-container border border-border text-on-surface font-label text-label-sm"}>
                          {"Payroll"}
                        </span>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface"}>
                        {"Store Admin & Fulfillment Staff Salaries"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-right font-label text-on-error-surface tabular-nums"}>
                        {"-Rp 8.200.000"}
                      </TableCell>
                    </TableRow>
                    <TableRow className={"hover:bg-surface-container"}>
                      <TableCell className={"px-lg py-md text-body-sm text-text-secondary tabular-nums"}>
                        {"02 Dec 2026"}
                      </TableCell>
                      <TableCell className={"px-lg py-md"}>
                        <span className={"px-sm py-xs rounded-full bg-surface-container border border-border text-on-surface font-label text-label-sm"}>
                          {"Warehouse"}
                        </span>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface"}>
                        {"Corrugated Boxes, Bubble Wrap & Tape Restock"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-right font-label text-on-error-surface tabular-nums"}>
                        {"-Rp 2.850.000"}
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </Card>
          </main>
        </div>
      </div>
      <div id={"exp-modal"} hidden className={"fixed inset-0 z-50 bg-on-surface/40 flex items-center justify-center p-lg"} role={"dialog"} aria-modal={"true"} aria-labelledby={"exp-modal-title"}>
        <div className={"w-full max-w-md rounded-md border border-border bg-surface p-xl flex flex-col gap-lg"}>
          <div className={"flex items-center justify-between"}>
            <h2 id={"exp-modal-title"} className={"font-title text-title-lg text-on-surface"}>
              {"Record Operational Expense"}
            </h2>
            <Button type={"button"} id={"exp-close"} aria-label={"Close"} className={"w-9 h-9 rounded border border-border flex items-center justify-center"} variant={"ghost"}>
              <DesignIcon className={"w-4 h-4"} name={"x"} />
            </Button>
          </div>
          <div className={"flex flex-col gap-md"}>
            <label className={"flex flex-col gap-xs"}>
              <span className={"font-label text-label-md text-on-surface"}>
                {"Category"}
              </span>
              <select id={"exp-cat"} className={"h-11 px-md rounded border border-border bg-surface text-body-md"}>
                <option>
                  {"Marketing"}
                </option>
                <option>
                  {"Warehouse"}
                </option>
                <option>
                  {"Payroll"}
                </option>
                <option>
                  {"Utilities"}
                </option>
              </select>
            </label>
            <label className={"flex flex-col gap-xs"}>
              <span className={"font-label text-label-md text-on-surface"}>
                {"Description"}
              </span>
              <Input id={"exp-desc"} type={"text"} placeholder={"e.g. Packaging supplies"} className={"h-11 px-md rounded border border-border bg-surface text-body-md"} />
            </label>
            <label className={"flex flex-col gap-xs"}>
              <span className={"font-label text-label-md text-on-surface"}>
                {"Amount (IDR)"}
              </span>
              <Input id={"exp-amt"} type={"number"} placeholder={"750000"} className={"h-11 px-md rounded border border-border bg-surface text-body-md tabular-nums"} />
            </label>
          </div>
          <div className={"flex justify-end gap-sm pt-sm border-t border-border"}>
            <Button type={"button"} id={"exp-cancel"} className={"h-11 px-lg rounded border border-border bg-surface font-label text-label-lg"} variant={"ghost"}>
              {"Cancel"}
            </Button>
            <Button type={"button"} id={"exp-save"} className={"h-11 px-xl rounded bg-primary-dark text-on-primary-dark font-label text-label-lg"} variant={"ghost"}>
              {"Save Expense"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
