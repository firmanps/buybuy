import { DesignIcon } from "@/components/design-image-and-icon"
import { OwnerTransactionsSidebar } from "@/components/layout/owner-transactions-sidebar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import Link from "next/link"

export function OwnerTransactionMonitoringView() {
  return (
    <div className={"bg-surface-container text-on-surface font-body antialiased min-h-dvh flex flex-col"}>

      <div className={"flex flex-1 min-h-dvh"} data-stitch-vh={"min-h-dvh===min-h-screen"}>
        <OwnerTransactionsSidebar />
        <div className={"flex-1 flex flex-col min-w-0"}>
          <header className={"h-16 bg-surface border-b border-border px-xl flex items-center justify-between gap-lg"}>
            <nav aria-label={"Breadcrumb"} className={"flex items-center gap-sm text-body-md"}>
              <Link href={"/owner"} className={"text-text-secondary hover:text-on-surface"}>
                {"Owner"}
              </Link>
              <DesignIcon className={"w-4 h-4 text-text-secondary"} aria-hidden={"true"} name={"chevron-right"} />
              <span className={"font-label text-label-lg text-on-surface"}>
                {"Transaction Monitoring"}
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
                {"Transaction & Settlement Monitoring"}
              </h1>
              <p className={"text-body-md text-text-secondary"}>
                {"Online payment gateway settlements, processing fees, and net store revenue for BuyBuy Official Store."}
              </p>
            </div>
            <section className={"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg"}>
              <article className={"p-xl rounded-md border border-border bg-surface flex flex-col gap-sm"}>
                <span className={"font-label text-label-md text-text-secondary"}>
                  {"Settled Volume (Dec)"}
                </span>
                <p className={"font-headline text-headline-lg text-on-surface tabular-nums"}>
                  {"Rp 148.600.000"}
                </p>
                <span className={"text-body-sm text-on-success-surface"}>
                  {"312 settled payments"}
                </span>
              </article>
              <article className={"p-xl rounded-md border border-border bg-surface flex flex-col gap-sm"}>
                <span className={"font-label text-label-md text-text-secondary"}>
                  {"Pending Payments"}
                </span>
                <p className={"font-headline text-headline-lg text-on-surface tabular-nums"}>
                  {"6"}
                </p>
                <span className={"text-body-sm text-on-warning-surface"}>
                  {"Awaiting VA / QRIS"}
                </span>
              </article>
              <article className={"p-xl rounded-md border border-border bg-surface flex flex-col gap-sm"}>
                <span className={"font-label text-label-md text-text-secondary"}>
                  {"Gateway Fees (Dec)"}
                </span>
                <p className={"font-headline text-headline-lg text-on-surface tabular-nums"}>
                  {"Rp 1.486.000"}
                </p>
                <span className={"text-body-sm text-text-secondary"}>
                  {"1.0% avg. processing fee"}
                </span>
              </article>
              <article className={"p-xl rounded-md border border-border bg-surface flex flex-col gap-sm"}>
                <span className={"font-label text-label-md text-text-secondary"}>
                  {"Success Rate"}
                </span>
                <p className={"font-headline text-headline-lg text-on-surface tabular-nums"}>
                  {"99.2%"}
                </p>
                <span className={"text-body-sm text-on-success-surface"}>
                  {"Payment Gateway Healthy"}
                </span>
              </article>
            </section>
            <Card className={"gap-0 py-0 rounded-md border border-border bg-surface overflow-hidden"}>
              <div className={"p-lg border-b border-border flex flex-wrap items-center justify-between gap-md"}>
                <div className={"relative flex items-center w-full sm:w-80"}>
                  <DesignIcon className={"w-4 h-4 text-text-secondary absolute left-md pointer-events-none"} aria-hidden={"true"} name={"search"} />
                  <Input id={"tx-search"} type={"search"} placeholder={"Search payment ref or order #..."} aria-label={"Search transactions"} className={"h-11 w-full pl-10 pr-md rounded border border-border bg-surface-container text-body-md text-on-surface placeholder:text-text-secondary focus:bg-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} />
                </div>
                <div className={"flex flex-wrap items-center gap-sm"}>
                  <select id={"tx-status-filter"} aria-label={"Filter by payment status"} className={"h-11 px-md rounded border border-border bg-surface text-body-md text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"}>
                    <option value={"all"}>
                      {"All Statuses"}
                    </option>
                    <option value={"Success"}>
                      {"Success"}
                    </option>
                    <option value={"Pending"}>
                      {"Pending"}
                    </option>
                    <option value={"Failed"}>
                      {"Failed"}
                    </option>
                    <option value={"Expired"}>
                      {"Expired"}
                    </option>
                  </select>
                  <Input type={"date"} aria-label={"Filter date"} className={"h-11 px-md rounded border border-border bg-surface text-body-md text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} defaultValue={"2026-12-12"} />
                </div>
              </div>
              <div className={"overflow-x-auto"}>
                <Table className={"w-full text-left border-collapse"}>
                  <TableHeader className={"bg-surface-container border-b border-border"}>
                    <TableRow>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Payment Ref"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Order #"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Customer"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Method"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Gross Amount"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Gateway Fee"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Net Settled"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Status"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Date"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary text-right"}>
                        {"Action"}
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody className={"divide-y divide-border"}>
                    <TableRow className={"tx-row hover:bg-surface-container"} data-ref={"PAY-992184"} data-order={"INV-20261211-8841"} data-status={"Success"}>
                      <TableCell className={"px-lg py-md font-mono text-mono-md text-on-surface"}>
                        {"PAY-992184"}
                      </TableCell>
                      <TableCell className={"px-lg py-md font-mono text-mono-md text-on-primary-surface"}>
                        <Link href={"/owner/orders/INV-20261211-8841"} className={"hover:underline"}>
                          {"INV-20261211-8841"}
                        </Link>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface"}>
                        {"Nadia Kusuma"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface"}>
                        {"BCA Virtual Account"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface tabular-nums"}>
                        {"Rp 303.000"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-text-secondary tabular-nums"}>
                        {"Rp 4.000"}
                      </TableCell>
                      <TableCell className={"px-lg py-md font-label text-label-md text-on-success-surface tabular-nums"}>
                        {"Rp 299.000"}
                      </TableCell>
                      <TableCell className={"px-lg py-md"}>
                        <span className={"px-sm py-xs rounded-full bg-success-surface text-on-success-surface font-label text-label-sm"}>
                          {"Success"}
                        </span>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-sm text-text-secondary tabular-nums"}>
                        {"11 Dec 2026, 14:20"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-right"}>
                        <Link href={"/owner/transactions/PAY-992184"} className={"h-9 px-md inline-flex items-center rounded border border-border bg-surface text-label-md font-label text-on-surface hover:bg-surface-container"}>
                          {"Inspect"}
                        </Link>
                      </TableCell>
                    </TableRow>
                    <TableRow className={"tx-row hover:bg-surface-container"} data-ref={"PAY-992179"} data-order={"INV-20261210-8790"} data-status={"Success"}>
                      <TableCell className={"px-lg py-md font-mono text-mono-md text-on-surface"}>
                        {"PAY-992179"}
                      </TableCell>
                      <TableCell className={"px-lg py-md font-mono text-mono-md text-on-primary-surface"}>
                        <Link href={"/owner/orders/INV-20261211-8841"} className={"hover:underline"}>
                          {"INV-20261210-8790"}
                        </Link>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface"}>
                        {"Nadia Kusuma"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface"}>
                        {"QRIS Instant"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface tabular-nums"}>
                        {"Rp 420.000"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-text-secondary tabular-nums"}>
                        {"Rp 2.940"}
                      </TableCell>
                      <TableCell className={"px-lg py-md font-label text-label-md text-on-success-surface tabular-nums"}>
                        {"Rp 417.060"}
                      </TableCell>
                      <TableCell className={"px-lg py-md"}>
                        <span className={"px-sm py-xs rounded-full bg-success-surface text-on-success-surface font-label text-label-sm"}>
                          {"Success"}
                        </span>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-sm text-text-secondary tabular-nums"}>
                        {"10 Dec 2026, 16:46"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-right"}>
                        <Link href={"/owner/transactions/PAY-992184"} className={"h-9 px-md inline-flex items-center rounded border border-border bg-surface text-label-md font-label text-on-surface hover:bg-surface-container"}>
                          {"Inspect"}
                        </Link>
                      </TableCell>
                    </TableRow>
                    <TableRow className={"tx-row hover:bg-surface-container"} data-ref={"PAY-992160"} data-order={"INV-20261208-8612"} data-status={"Pending"}>
                      <TableCell className={"px-lg py-md font-mono text-mono-md text-on-surface"}>
                        {"PAY-992160"}
                      </TableCell>
                      <TableCell className={"px-lg py-md font-mono text-mono-md text-on-primary-surface"}>
                        <Link href={"/owner/orders/INV-20261211-8841"} className={"hover:underline"}>
                          {"INV-20261208-8612"}
                        </Link>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface"}>
                        {"Dina Permata"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface"}>
                        {"Mandiri VA"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface tabular-nums"}>
                        {"Rp 1.250.000"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-text-secondary tabular-nums"}>
                        {"Rp 4.000"}
                      </TableCell>
                      <TableCell className={"px-lg py-md font-label text-label-md text-text-secondary tabular-nums"}>
                        {"Rp 1.246.000"}
                      </TableCell>
                      <TableCell className={"px-lg py-md"}>
                        <span className={"px-sm py-xs rounded-full bg-warning-surface text-on-warning-surface font-label text-label-sm"}>
                          {"Pending"}
                        </span>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-sm text-text-secondary tabular-nums"}>
                        {"08 Dec 2026, 10:05"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-right"}>
                        <Link href={"/owner/transactions/PAY-992184"} className={"h-9 px-md inline-flex items-center rounded border border-border bg-surface text-label-md font-label text-on-surface hover:bg-surface-container"}>
                          {"Inspect"}
                        </Link>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
              <div className={"px-lg py-md border-t border-border flex flex-wrap items-center justify-between gap-md"}>
                <span className={"text-body-sm text-text-secondary tabular-nums"}>
                  {"Showing 1–3 of 312 transactions"}
                </span>
                <div className={"flex items-center gap-xs"}>
                  <Button type={"button"} disabled className={"h-9 px-md rounded border border-border text-label-md font-label text-text-secondary opacity-50"} variant={"ghost"}>
                    {"Previous"}
                  </Button>
                  <Button type={"button"} className={"h-9 px-md rounded bg-primary-dark text-on-primary-dark text-label-md font-label"} variant={"ghost"}>
                    {"1"}
                  </Button>
                  <Button type={"button"} className={"h-9 px-md rounded border border-border text-label-md font-label text-on-surface hover:bg-surface-container"} variant={"ghost"}>
                    {"Next"}
                  </Button>
                </div>
              </div>
            </Card>
          </main>
        </div>
      </div>
    </div>
  )
}
