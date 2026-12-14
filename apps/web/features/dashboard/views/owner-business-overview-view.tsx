import { DesignIcon } from "@/components/design-image-and-icon"
import { Card } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import Link from "next/link"

export function OwnerBusinessOverviewView() {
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
            <Link href={"/owner"} aria-current={"page"} className={"flex items-center gap-md h-11 px-md rounded bg-primary-surface text-on-primary-surface font-label text-label-lg"}>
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
              <span className={"text-text-secondary"}>
                {"Owner"}
              </span>
              <DesignIcon className={"w-4 h-4 text-text-secondary"} aria-hidden={"true"} name={"chevron-right"} />
              <span className={"font-label text-label-lg text-on-surface"}>
                {"Business Overview"}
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
                <h1 data-design-text-token={"headline-lg"} className={"font-headline text-headline-lg text-on-surface"}>
                  {"Business Overview"}
                </h1>
                <p className={"text-body-md text-text-secondary"}>
                  {"Financial performance, profitability, and strategic KPIs for BuyBuy Official Store (Dec 2026)."}
                </p>
              </div>
              <div className={"flex flex-wrap items-center gap-sm"}>
                <Link href={"/owner/expenses"} className={"h-11 px-lg rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-lg inline-flex items-center gap-xs"}>
                  <DesignIcon className={"w-4 h-4 text-primary-dark"} aria-hidden={"true"} name={"plus"} />
                  <span>
                    {"Record Expense"}
                  </span>
                </Link>
                <Link href={"/owner/financial-reports"} className={"h-11 px-xl rounded bg-primary-dark text-on-primary-dark hover:bg-primary-hover font-label text-label-lg inline-flex items-center gap-xs"}>
                  <DesignIcon className={"w-4 h-4"} aria-hidden={"true"} name={"file-spreadsheet"} />
                  <span>
                    {"Financial Reports"}
                  </span>
                </Link>
              </div>
            </div>
            <section aria-label={"Financial metrics"} className={"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg"}>
              <Link href={"/owner/sales"} className={"p-xl rounded-md border border-border bg-surface hover:border-primary transition-colors duration-state-change flex flex-col gap-sm"}>
                <div className={"flex items-center justify-between"}>
                  <h2 className={"font-label text-label-md text-text-secondary"}>
                    {"Total Revenue"}
                  </h2>
                  <span className={"w-8 h-8 rounded bg-primary-surface text-on-primary-surface flex items-center justify-center"}>
                    <DesignIcon className={"w-4 h-4"} aria-hidden={"true"} name={"trending-up"} />
                  </span>
                </div>
                <p className={"font-headline text-headline-lg text-on-surface tabular-nums"}>
                  {"Rp 148.600.000"}
                </p>
                <p className={"text-body-sm text-on-success-surface"}>
                  {"+18.4% sales growth MoM"}
                </p>
              </Link>
              <Link href={"/owner/financial-reports"} className={"p-xl rounded-md border border-border bg-surface hover:border-primary transition-colors duration-state-change flex flex-col gap-sm"}>
                <div className={"flex items-center justify-between"}>
                  <h2 className={"font-label text-label-md text-text-secondary"}>
                    {"Gross Profit"}
                  </h2>
                  <span className={"w-8 h-8 rounded bg-success-surface text-on-success-surface flex items-center justify-center"}>
                    <DesignIcon className={"w-4 h-4"} aria-hidden={"true"} name={"bar-chart-2"} />
                  </span>
                </div>
                <p className={"font-headline text-headline-lg text-on-surface tabular-nums"}>
                  {"Rp 62.412.000"}
                </p>
                <p className={"text-body-sm text-text-secondary"}>
                  {"42.0% gross margin"}
                </p>
              </Link>
              <Link href={"/owner/expenses"} className={"p-xl rounded-md border border-border bg-surface hover:border-primary transition-colors duration-state-change flex flex-col gap-sm"}>
                <div className={"flex items-center justify-between"}>
                  <h2 className={"font-label text-label-md text-text-secondary"}>
                    {"Operating Expenses"}
                  </h2>
                  <span className={"w-8 h-8 rounded bg-warning-surface text-on-warning-surface flex items-center justify-center"}>
                    <DesignIcon className={"w-4 h-4"} aria-hidden={"true"} name={"wallet"} />
                  </span>
                </div>
                <p className={"font-headline text-headline-lg text-on-surface tabular-nums"}>
                  {"Rp 19.850.000"}
                </p>
                <p className={"text-body-sm text-text-secondary"}>
                  {"Ads, staff, warehouse & ops"}
                </p>
              </Link>
              <Link href={"/owner/financial-reports"} className={"p-xl rounded-md border border-border bg-surface hover:border-primary transition-colors duration-state-change flex flex-col gap-sm"}>
                <div className={"flex items-center justify-between"}>
                  <h2 className={"font-label text-label-md text-text-secondary"}>
                    {"Net Profit"}
                  </h2>
                  <span className={"w-8 h-8 rounded bg-success-surface text-on-success-surface flex items-center justify-center"}>
                    <DesignIcon className={"w-4 h-4"} aria-hidden={"true"} name={"check-circle-2"} />
                  </span>
                </div>
                <p className={"font-headline text-headline-lg text-on-success-surface tabular-nums"}>
                  {"Rp 42.562.000"}
                </p>
                <p className={"text-body-sm text-on-success-surface"}>
                  {"28.6% net profit margin"}
                </p>
              </Link>
            </section>
            <section aria-label={"Order and inventory valuation metrics"} className={"grid grid-cols-1 sm:grid-cols-3 gap-lg"}>
              <Link href={"/owner/orders"} className={"p-lg rounded-md border border-border bg-surface hover:border-primary flex items-center justify-between"}>
                <div>
                  <span className={"font-label text-label-md text-text-secondary"}>
                    {"Total Orders (MTD)"}
                  </span>
                  <p className={"font-headline text-headline-md text-on-surface tabular-nums mt-xs"}>
                    {"412"}
                  </p>
                </div>
                <span className={"px-sm py-xs rounded-full bg-success-surface text-on-success-surface font-label text-label-sm"}>
                  {"+12.6%"}
                </span>
              </Link>
              <Link href={"/owner/sales"} className={"p-lg rounded-md border border-border bg-surface hover:border-primary flex items-center justify-between"}>
                <div>
                  <span className={"font-label text-label-md text-text-secondary"}>
                    {"Average Order Value"}
                  </span>
                  <p className={"font-headline text-headline-md text-on-surface tabular-nums mt-xs"}>
                    {"Rp 360.680"}
                  </p>
                </div>
                <span className={"px-sm py-xs rounded-full bg-primary-surface text-on-primary-surface font-label text-label-sm"}>
                  {"+5.1%"}
                </span>
              </Link>
              <Link href={"/owner/inventory"} className={"p-lg rounded-md border border-border bg-surface hover:border-primary flex items-center justify-between"}>
                <div>
                  <span className={"font-label text-label-md text-text-secondary"}>
                    {"Inventory Asset Value (COGS)"}
                  </span>
                  <p className={"font-headline text-headline-md text-on-surface tabular-nums mt-xs"}>
                    {"Rp 84.200.000"}
                  </p>
                </div>
                <span className={"px-sm py-xs rounded-full bg-surface-container border border-border text-text-secondary font-label text-label-sm"}>
                  {"44 SKUs"}
                </span>
              </Link>
            </section>
            <div className={"grid grid-cols-1 lg:grid-cols-12 gap-xl"}>
              <Card className={"py-0 lg:col-span-7 p-xl rounded-md border border-border bg-surface flex flex-col gap-lg"}>
                <div className={"flex flex-wrap items-center justify-between gap-md"}>
                  <div>
                    <h2 className={"font-title text-title-lg text-on-surface"}>
                      {"Revenue vs. Net Profit (Last 6 Months)"}
                    </h2>
                    <p className={"text-body-sm text-text-secondary"}>
                      {"Monthly gross revenue compared against net profit after COGS and expenses"}
                    </p>
                  </div>
                  <Link href={"/owner/sales"} className={"font-label text-label-md text-primary-dark hover:underline"}>
                    {"Full Analytics"}
                  </Link>
                </div>
                <div className={"grid grid-cols-6 gap-md items-end h-52 pt-lg border-b border-border pb-md"}>
                  <div className={"flex flex-col items-center gap-xs h-full justify-end"}>
                    <div className={"w-full max-w-[36px] flex items-end gap-1 h-full justify-center"}>
                      <div className={"w-3.5 rounded-t bg-primary-light h-[58%]"} title={"Revenue"} />
                      <div className={"w-3.5 rounded-t bg-primary-dark h-[22%]"} title={"Net Profit"} />
                    </div>
                    <span className={"text-body-sm text-text-secondary"}>
                      {"Jul"}
                    </span>
                  </div>
                  <div className={"flex flex-col items-center gap-xs h-full justify-end"}>
                    <div className={"w-full max-w-[36px] flex items-end gap-1 h-full justify-center"}>
                      <div className={"w-3.5 rounded-t bg-primary-light h-[65%]"} />
                      <div className={"w-3.5 rounded-t bg-primary-dark h-[26%]"} />
                    </div>
                    <span className={"text-body-sm text-text-secondary"}>
                      {"Aug"}
                    </span>
                  </div>
                  <div className={"flex flex-col items-center gap-xs h-full justify-end"}>
                    <div className={"w-full max-w-[36px] flex items-end gap-1 h-full justify-center"}>
                      <div className={"w-3.5 rounded-t bg-primary-light h-[70%]"} />
                      <div className={"w-3.5 rounded-t bg-primary-dark h-[28%]"} />
                    </div>
                    <span className={"text-body-sm text-text-secondary"}>
                      {"Sep"}
                    </span>
                  </div>
                  <div className={"flex flex-col items-center gap-xs h-full justify-end"}>
                    <div className={"w-full max-w-[36px] flex items-end gap-1 h-full justify-center"}>
                      <div className={"w-3.5 rounded-t bg-primary-light h-[76%]"} />
                      <div className={"w-3.5 rounded-t bg-primary-dark h-[31%]"} />
                    </div>
                    <span className={"text-body-sm text-text-secondary"}>
                      {"Oct"}
                    </span>
                  </div>
                  <div className={"flex flex-col items-center gap-xs h-full justify-end"}>
                    <div className={"w-full max-w-[36px] flex items-end gap-1 h-full justify-center"}>
                      <div className={"w-3.5 rounded-t bg-primary-light h-[84%]"} />
                      <div className={"w-3.5 rounded-t bg-primary-dark h-[34%]"} />
                    </div>
                    <span className={"text-body-sm text-text-secondary"}>
                      {"Nov"}
                    </span>
                  </div>
                  <div className={"flex flex-col items-center gap-xs h-full justify-end"}>
                    <div className={"w-full max-w-[36px] flex items-end gap-1 h-full justify-center"}>
                      <div className={"w-3.5 rounded-t bg-primary-light h-[96%]"} />
                      <div className={"w-3.5 rounded-t bg-primary-dark h-[40%]"} />
                    </div>
                    <span className={"text-body-sm font-label text-on-surface"}>
                      {"Dec"}
                    </span>
                  </div>
                </div>
                <div className={"flex items-center gap-lg text-body-sm text-text-secondary"}>
                  <span className={"inline-flex items-center gap-xs"}>
                    <span className={"w-3 h-3 rounded-sm bg-primary-light"} />
                    {"Revenue"}
                  </span>
                  <span className={"inline-flex items-center gap-xs"}>
                    <span className={"w-3 h-3 rounded-sm bg-primary-dark"} />
                    {"Net Profit"}
                  </span>
                </div>
              </Card>
              <Card className={"py-0 lg:col-span-5 p-xl rounded-md border border-border bg-surface flex flex-col gap-lg"}>
                <div className={"flex items-center justify-between"}>
                  <h2 className={"font-title text-title-lg text-on-surface"}>
                    {"Top Profitable Products"}
                  </h2>
                  <Link href={"/owner/products"} className={"font-label text-label-md text-primary-dark hover:underline"}>
                    {"View Cost & Margins"}
                  </Link>
                </div>
                <div className={"flex flex-col divide-y divide-border"}>
                  <div className={"py-md flex items-center justify-between gap-md"}>
                    <div>
                      <p className={"font-title text-title-md text-on-surface"}>
                        {"Pour-Over Ceramic Dripper V60 Set"}
                      </p>
                      <p className={"text-body-sm text-text-secondary tabular-nums"}>
                        {"142 sold · Cost Rp 155.000 · Margin 45.6%"}
                      </p>
                    </div>
                    <span className={"font-label text-label-lg text-on-success-surface tabular-nums"}>
                      {"+Rp 18.460.000"}
                    </span>
                  </div>
                  <div className={"py-md flex items-center justify-between gap-md"}>
                    <div>
                      <p className={"font-title text-title-md text-on-surface"}>
                        {"Gooseneck Pour Kettle 600ml"}
                      </p>
                      <p className={"text-body-sm text-text-secondary tabular-nums"}>
                        {"89 sold · Cost Rp 220.000 · Margin 43.6%"}
                      </p>
                    </div>
                    <span className={"font-label text-label-lg text-on-success-surface tabular-nums"}>
                      {"+Rp 15.130.000"}
                    </span>
                  </div>
                  <div className={"py-md flex items-center justify-between gap-md"}>
                    <div>
                      <p className={"font-title text-title-md text-on-surface"}>
                        {"Precision Pour-Over Coffee Scale"}
                      </p>
                      <p className={"text-body-sm text-text-secondary tabular-nums"}>
                        {"45 sold · Cost Rp 185.000 · Margin 41.8%"}
                      </p>
                    </div>
                    <span className={"font-label text-label-lg text-on-success-surface tabular-nums"}>
                      {"+Rp 5.985.000"}
                    </span>
                  </div>
                </div>
              </Card>
            </div>
            <Card className={"gap-0 py-0 rounded-md border border-border bg-surface overflow-hidden"}>
              <div className={"p-lg border-b border-border flex items-center justify-between"}>
                <h2 className={"font-title text-title-lg text-on-surface"}>
                  {"Recent Financial & Governance Activity"}
                </h2>
                <Link href={"/owner/audit-logs"} className={"font-label text-label-md text-primary-dark hover:underline"}>
                  {"Full Audit Logs"}
                </Link>
              </div>
              <div className={"overflow-x-auto"}>
                <Table className={"w-full text-left border-collapse"}>
                  <TableHeader className={"bg-surface-container border-b border-border"}>
                    <TableRow>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Timestamp"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Actor"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Action"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Impact"}
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody className={"divide-y divide-border"}>
                    <TableRow className={"hover:bg-surface-container"}>
                      <TableCell className={"px-lg py-md text-body-sm text-text-secondary tabular-nums"}>
                        {"11 Dec 2026, 09:14"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface"}>
                        {"System Payment"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface"}>
                        {"Order INV-20261211-8841 settled via BCA VA"}
                      </TableCell>
                      <TableCell className={"px-lg py-md font-label text-label-md text-on-success-surface tabular-nums"}>
                        {"+Rp 592.000"}
                      </TableCell>
                    </TableRow>
                    <TableRow className={"hover:bg-surface-container"}>
                      <TableCell className={"px-lg py-md text-body-sm text-text-secondary tabular-nums"}>
                        {"10 Dec 2026, 15:20"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface"}>
                        {"Hendro Wijaya (Owner)"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface"}>
                        {"Recorded Meta Ads & Marketplace Campaign Expense"}
                      </TableCell>
                      <TableCell className={"px-lg py-md font-label text-label-md text-on-error-surface tabular-nums"}>
                        {"-Rp 4.500.000"}
                      </TableCell>
                    </TableRow>
                    <TableRow className={"hover:bg-surface-container"}>
                      <TableCell className={"px-lg py-md text-body-sm text-text-secondary tabular-nums"}>
                        {"09 Dec 2026, 11:05"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface"}>
                        {"Budi Santoso (Store Admin)"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface"}>
                        {"Published product KN-V60-01 directly to storefront"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-sm text-text-secondary"}>
                        {"Catalog Live"}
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
