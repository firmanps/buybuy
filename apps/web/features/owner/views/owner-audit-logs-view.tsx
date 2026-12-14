import { DesignIcon } from "@/components/design-image-and-icon"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import Link from "next/link"

export function OwnerAuditLogsView() {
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
            <Link href={"/owner/audit-logs"} aria-current={"page"} className={"flex items-center gap-md h-11 px-md rounded bg-primary-surface text-on-primary-surface font-label text-label-lg"}>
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
                {"Audit Logs"}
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
                {"Audit Logs"}
              </h1>
              <p className={"text-body-md text-text-secondary"}>
                {"Immutable record of Owner financial entries, Store Admin actions, catalog updates, and account changes."}
              </p>
            </div>
            <Card className={"gap-0 py-0 rounded-md border border-border bg-surface overflow-hidden"}>
              <div className={"p-lg border-b border-border flex flex-wrap items-center justify-between gap-md"}>
                <div className={"relative flex items-center w-full sm:w-80"}>
                  <DesignIcon className={"w-4 h-4 text-text-secondary absolute left-md pointer-events-none"} aria-hidden={"true"} name={"search"} />
                  <Input id={"log-search"} type={"search"} placeholder={"Search actor, resource, or action..."} aria-label={"Search audit logs"} className={"h-11 w-full pl-10 pr-md rounded border border-border bg-surface-container text-body-md text-on-surface placeholder:text-text-secondary focus:bg-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} />
                </div>
                <div className={"flex flex-wrap items-center gap-sm"}>
                  <select id={"log-action-filter"} aria-label={"Filter by action"} className={"h-11 px-md rounded border border-border bg-surface text-body-md text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"}>
                    <option value={"all"}>
                      {"All Actions"}
                    </option>
                    <option value={"Expense Recorded"}>
                      {"Expense Recorded"}
                    </option>
                    <option value={"Product Published"}>
                      {"Product Published"}
                    </option>
                    <option value={"Inventory Restocked"}>
                      {"Inventory Restocked"}
                    </option>
                    <option value={"Store Admin Created"}>
                      {"Store Admin Created"}
                    </option>
                    <option value={"Category Updated"}>
                      {"Category Updated"}
                    </option>
                    <option value={"Settings Updated"}>
                      {"Settings Updated"}
                    </option>
                  </select>
                  <Input type={"date"} aria-label={"Filter by date"} className={"h-11 px-md rounded border border-border bg-surface text-body-md text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} defaultValue={"2026-12-12"} />
                </div>
              </div>
              <div className={"overflow-x-auto"}>
                <Table className={"w-full text-left border-collapse"}>
                  <TableHeader className={"bg-surface-container border-b border-border"}>
                    <TableRow>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Actor"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Action"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Resource"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Timestamp"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Result"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary text-right"}>
                        {"Details"}
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody id={"audit-tbody"} className={"divide-y divide-border"}>
                    <TableRow className={"log-row hover:bg-surface-container"} data-actor={"Hendro Wijaya"} data-action={"Expense Recorded"} data-resource={"EXP-202612-04"}>
                      <TableCell className={"px-lg py-md font-label text-label-lg text-on-surface"}>
                        <Link href={"/owner/profile"} className={"hover:text-primary-dark hover:underline"}>
                          {"Hendro Wijaya (Owner)"}
                        </Link>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface"}>
                        {"Expense Recorded"}
                      </TableCell>
                      <TableCell className={"px-lg py-md font-mono text-mono-md text-on-primary-surface"}>
                        <Link href={"/owner/expenses"} className={"hover:underline"}>
                          {"EXP-202612-04"}
                        </Link>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-sm text-text-secondary tabular-nums"}>
                        {"12 Dec 2026, 09:04"}
                      </TableCell>
                      <TableCell className={"px-lg py-md"}>
                        <span className={"px-sm py-xs rounded-full bg-success-surface text-on-success-surface font-label text-label-sm"}>
                          {"Success"}
                        </span>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-right"}>
                        <Button type={"button"} className={"h-9 px-md rounded border border-border bg-surface text-label-md font-label text-on-surface hover:bg-surface-container"} variant={"ghost"}>
                          {"View"}
                        </Button>
                      </TableCell>
                    </TableRow>
                    <TableRow className={"log-row hover:bg-surface-container"} data-actor={"Budi Santoso"} data-action={"Product Published"} data-resource={"PRD #KN-V60-01"}>
                      <TableCell className={"px-lg py-md font-label text-label-lg text-on-surface"}>
                        <Link href={"/owner/accounts/budi-santoso"} className={"hover:text-primary-dark hover:underline"}>
                          {"Budi Santoso (Store Admin)"}
                        </Link>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface"}>
                        {"Product Published"}
                      </TableCell>
                      <TableCell className={"px-lg py-md font-mono text-mono-md text-on-primary-surface"}>
                        <Link href={"/owner/products"} className={"hover:underline"}>
                          {"PRD #KN-V60-01"}
                        </Link>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-sm text-text-secondary tabular-nums"}>
                        {"12 Dec 2026, 08:40"}
                      </TableCell>
                      <TableCell className={"px-lg py-md"}>
                        <span className={"px-sm py-xs rounded-full bg-success-surface text-on-success-surface font-label text-label-sm"}>
                          {"Success"}
                        </span>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-right"}>
                        <Button type={"button"} className={"h-9 px-md rounded border border-border bg-surface text-label-md font-label text-on-surface hover:bg-surface-container"} variant={"ghost"}>
                          {"View"}
                        </Button>
                      </TableCell>
                    </TableRow>
                    <TableRow className={"log-row hover:bg-surface-container"} data-actor={"Hendro Wijaya"} data-action={"Inventory Restocked"} data-resource={"SKU #SA-ANC-01"}>
                      <TableCell className={"px-lg py-md font-label text-label-lg text-on-surface"}>
                        <Link href={"/owner/profile"} className={"hover:text-primary-dark hover:underline"}>
                          {"Hendro Wijaya (Owner)"}
                        </Link>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface"}>
                        {"Inventory Restocked"}
                      </TableCell>
                      <TableCell className={"px-lg py-md font-mono text-mono-md text-on-primary-surface"}>
                        <Link href={"/owner/inventory"} className={"hover:underline"}>
                          {"SKU #SA-ANC-01"}
                        </Link>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-sm text-text-secondary tabular-nums"}>
                        {"11 Dec 2026, 17:15"}
                      </TableCell>
                      <TableCell className={"px-lg py-md"}>
                        <span className={"px-sm py-xs rounded-full bg-success-surface text-on-success-surface font-label text-label-sm"}>
                          {"Success"}
                        </span>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-right"}>
                        <Button type={"button"} className={"h-9 px-md rounded border border-border bg-surface text-label-md font-label text-on-surface hover:bg-surface-container"} variant={"ghost"}>
                          {"View"}
                        </Button>
                      </TableCell>
                    </TableRow>
                    <TableRow className={"log-row hover:bg-surface-container"} data-actor={"Hendro Wijaya"} data-action={"Store Admin Created"} data-resource={"ADM #002"}>
                      <TableCell className={"px-lg py-md font-label text-label-lg text-on-surface"}>
                        <Link href={"/owner/profile"} className={"hover:text-primary-dark hover:underline"}>
                          {"Hendro Wijaya (Owner)"}
                        </Link>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface"}>
                        {"Store Admin Created"}
                      </TableCell>
                      <TableCell className={"px-lg py-md font-mono text-mono-md text-on-primary-surface"}>
                        <Link href={"/owner/accounts/budi-santoso"} className={"hover:underline"}>
                          {"ADM #002"}
                        </Link>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-sm text-text-secondary tabular-nums"}>
                        {"02 Sep 2026, 10:15"}
                      </TableCell>
                      <TableCell className={"px-lg py-md"}>
                        <span className={"px-sm py-xs rounded-full bg-success-surface text-on-success-surface font-label text-label-sm"}>
                          {"Success"}
                        </span>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-right"}>
                        <Button type={"button"} className={"h-9 px-md rounded border border-border bg-surface text-label-md font-label text-on-surface hover:bg-surface-container"} variant={"ghost"}>
                          {"View"}
                        </Button>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </Card>
          </main>
        </div>
      </div>
      <div id={"log-modal"} hidden role={"dialog"} aria-modal={"true"} aria-labelledby={"log-modal-title"} className={"fixed inset-0 z-50 flex items-center justify-center p-lg bg-on-surface/40"}>
        <div className={"w-full max-w-md rounded-md border border-border bg-surface p-xl flex flex-col gap-md"}>
          <div className={"flex items-center justify-between"}>
            <h2 id={"log-modal-title"} className={"font-title text-title-lg text-on-surface"}>
              {"Audit Log Detail"}
            </h2>
            <Button type={"button"} aria-label={"Close dialog"} className={"p-xs rounded hover:bg-surface-container"} variant={"ghost"}>
              <DesignIcon className={"w-4 h-4"} aria-hidden={"true"} name={"x"} />
            </Button>
          </div>
          <p id={"log-modal-res"} className={"font-mono text-mono-md text-on-primary-surface"} />
          <p id={"log-modal-body"} className={"text-body-md text-on-surface p-md rounded border border-border bg-surface-container"} />
          <div className={"flex items-center justify-between gap-sm pt-sm"}>
            <Link id={"log-modal-link"} href={"/owner/products"} className={"font-label text-label-md text-on-primary-surface hover:underline"}>
              {"Open Resource"}
            </Link>
            <Button type={"button"} className={"h-11 px-xl rounded bg-primary-dark text-on-primary-dark font-label text-label-lg"} variant={"ghost"}>
              {"Close"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
