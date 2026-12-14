import { DesignIcon } from "@/components/design-image-and-icon"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"

export function OwnerSalesAnalyticsView() {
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
            <Link href={"/owner/sales"} aria-current={"page"} className={"flex items-center gap-md h-11 px-md rounded bg-primary-surface text-on-primary-surface font-label text-label-lg"}>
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
                {"Sales Analytics"}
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
                  {"Sales Analytics"}
                </h1>
                <p className={"text-body-md text-text-secondary"}>
                  {"Revenue trends, category performance, and period-over-period comparisons."}
                </p>
              </div>
              <div className={"inline-flex rounded-md border border-border bg-surface p-1 gap-1"} role={"tablist"} aria-label={"Analytics period"}>
                <Button type={"button"} className={"osa-period h-9 px-md rounded font-label text-label-md text-text-secondary hover:bg-surface-container"} data-period={"daily"} variant={"ghost"}>
                  {"Daily"}
                </Button>
                <Button type={"button"} className={"osa-period h-9 px-md rounded font-label text-label-md text-text-secondary hover:bg-surface-container"} data-period={"weekly"} variant={"ghost"}>
                  {"Weekly"}
                </Button>
                <Button type={"button"} className={"osa-period h-9 px-md rounded font-label text-label-md bg-primary-dark text-on-primary-dark"} data-period={"monthly"} variant={"ghost"}>
                  {"Monthly"}
                </Button>
                <Button type={"button"} className={"osa-period h-9 px-md rounded font-label text-label-md text-text-secondary hover:bg-surface-container"} data-period={"yearly"} variant={"ghost"}>
                  {"Yearly"}
                </Button>
              </div>
            </div>
            <section className={"grid grid-cols-1 sm:grid-cols-3 gap-lg"}>
              <article className={"p-xl rounded-md border border-border bg-surface flex flex-col gap-xs"}>
                <span className={"font-label text-label-md text-text-secondary"}>
                  {"Selected Period Revenue"}
                </span>
                <p id={"osa-rev"} className={"font-headline text-headline-lg text-on-surface tabular-nums"}>
                  {"Rp 148.600.000"}
                </p>
                <span id={"osa-comp"} className={"text-body-sm text-on-success-surface"}>
                  {"+18.4% vs previous month (Rp 125.500.000)"}
                </span>
              </article>
              <article className={"p-xl rounded-md border border-border bg-surface flex flex-col gap-xs"}>
                <span className={"font-label text-label-md text-text-secondary"}>
                  {"Completed Orders"}
                </span>
                <p id={"osa-ord"} className={"font-headline text-headline-lg text-on-surface tabular-nums"}>
                  {"412"}
                </p>
                <span className={"text-body-sm text-text-secondary"}>
                  {"Conversion rate: 3.8%"}
                </span>
              </article>
              <article className={"p-xl rounded-md border border-border bg-surface flex flex-col gap-xs"}>
                <span className={"font-label text-label-md text-text-secondary"}>
                  {"Average Order Value"}
                </span>
                <p id={"osa-aov"} className={"font-headline text-headline-lg text-primary-dark tabular-nums"}>
                  {"Rp 360.680"}
                </p>
                <span className={"text-body-sm text-on-success-surface"}>
                  {"+5.1% vs previous period"}
                </span>
              </article>
            </section>
            <div className={"grid grid-cols-1 lg:grid-cols-12 gap-xl"}>
              <Card className={"py-0 lg:col-span-7 p-xl rounded-md border border-border bg-surface flex flex-col gap-lg"}>
                <h2 className={"font-title text-title-lg text-on-surface"}>
                  {"Revenue Trend"}
                </h2>
                <div className={"grid grid-cols-6 gap-md items-end h-52 pt-lg border-b border-border pb-md"}>
                  <div className={"flex flex-col items-center gap-xs h-full justify-end"}>
                    <div className={"w-full max-w-[40px] rounded-t bg-primary-light h-[54%]"} />
                    <span className={"text-body-sm text-text-secondary"}>
                      {"P1"}
                    </span>
                  </div>
                  <div className={"flex flex-col items-center gap-xs h-full justify-end"}>
                    <div className={"w-full max-w-[40px] rounded-t bg-primary-light h-[62%]"} />
                    <span className={"text-body-sm text-text-secondary"}>
                      {"P2"}
                    </span>
                  </div>
                  <div className={"flex flex-col items-center gap-xs h-full justify-end"}>
                    <div className={"w-full max-w-[40px] rounded-t bg-primary-light h-[58%]"} />
                    <span className={"text-body-sm text-text-secondary"}>
                      {"P3"}
                    </span>
                  </div>
                  <div className={"flex flex-col items-center gap-xs h-full justify-end"}>
                    <div className={"w-full max-w-[40px] rounded-t bg-primary-light h-[74%]"} />
                    <span className={"text-body-sm text-text-secondary"}>
                      {"P4"}
                    </span>
                  </div>
                  <div className={"flex flex-col items-center gap-xs h-full justify-end"}>
                    <div className={"w-full max-w-[40px] rounded-t bg-primary-light h-[82%]"} />
                    <span className={"text-body-sm text-text-secondary"}>
                      {"P5"}
                    </span>
                  </div>
                  <div className={"flex flex-col items-center gap-xs h-full justify-end"}>
                    <div className={"w-full max-w-[40px] rounded-t bg-primary-dark h-[95%]"} />
                    <span className={"text-body-sm font-label text-on-surface"}>
                      {"Current"}
                    </span>
                  </div>
                </div>
              </Card>
              <Card className={"py-0 lg:col-span-5 p-xl rounded-md border border-border bg-surface flex flex-col gap-lg"}>
                <h2 className={"font-title text-title-lg text-on-surface"}>
                  {"Category Performance"}
                </h2>
                <div className={"flex flex-col gap-md"}>
                  <div className={"flex flex-col gap-xs"}>
                    <div className={"flex justify-between text-body-md"}>
                      <span className={"font-label text-on-surface"}>
                        {"Home & Living"}
                      </span>
                      <span className={"tabular-nums text-on-surface"}>
                        {"Rp 78.400.000 (52.8%)"}
                      </span>
                    </div>
                    <div className={"h-2.5 rounded-full bg-surface-container overflow-hidden"}>
                      <div className={"h-full bg-primary-dark w-[53%]"} />
                    </div>
                  </div>
                  <div className={"flex flex-col gap-xs"}>
                    <div className={"flex justify-between text-body-md"}>
                      <span className={"font-label text-on-surface"}>
                        {"Electronics"}
                      </span>
                      <span className={"tabular-nums text-on-surface"}>
                        {"Rp 42.100.000 (28.3%)"}
                      </span>
                    </div>
                    <div className={"h-2.5 rounded-full bg-surface-container overflow-hidden"}>
                      <div className={"h-full bg-primary w-[28%]"} />
                    </div>
                  </div>
                  <div className={"flex flex-col gap-xs"}>
                    <div className={"flex justify-between text-body-md"}>
                      <span className={"font-label text-on-surface"}>
                        {"Beverages & Coffee"}
                      </span>
                      <span className={"tabular-nums text-on-surface"}>
                        {"Rp 28.100.000 (18.9%)"}
                      </span>
                    </div>
                    <div className={"h-2.5 rounded-full bg-surface-container overflow-hidden"}>
                      <div className={"h-full bg-primary-light w-[19%]"} />
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}
