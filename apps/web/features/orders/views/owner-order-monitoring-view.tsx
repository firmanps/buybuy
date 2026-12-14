import { DesignIcon } from "@/components/design-image-and-icon"
import { OwnerOrdersSidebar } from "@/components/layout/owner-orders-sidebar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import Link from "next/link"

export function OwnerOrderMonitoringView() {
  return (
    <div className={"bg-surface-container text-on-surface font-body antialiased min-h-dvh flex flex-col"}>

      <div className={"flex flex-1 min-h-dvh"} data-stitch-vh={"min-h-dvh===min-h-screen"}>
        <OwnerOrdersSidebar />
        <div className={"flex-1 flex flex-col min-w-0"}>
          <header className={"h-16 bg-surface border-b border-border px-xl flex items-center justify-between gap-lg"}>
            <nav aria-label={"Breadcrumb"} className={"flex items-center gap-sm text-body-md"}>
              <Link href={"/owner"} className={"text-text-secondary hover:text-on-surface"}>
                {"Owner"}
              </Link>
              <DesignIcon className={"w-4 h-4 text-text-secondary"} aria-hidden={"true"} name={"chevron-right"} />
              <span className={"font-label text-label-lg text-on-surface"}>
                {"Order Monitoring"}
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
                {"Store Order Monitoring"}
              </h1>
              <p className={"text-body-md text-text-secondary"}>
                {"Monitor BuyBuy Official Store online orders, payment status, fulfillment progress, and order margin."}
              </p>
            </div>
            <div className={"flex flex-wrap items-center gap-xs border-b border-border pb-md"} role={"tablist"} aria-label={"Order status tabs"}>
              <Button type={"button"} role={"tab"} aria-selected={"true"} className={"ord-tab h-10 px-lg rounded font-label text-label-lg bg-primary-surface text-on-primary-surface"} data-status={"all"} variant={"ghost"}>
                {"All Orders"}
              </Button>
              <Button type={"button"} role={"tab"} aria-selected={"false"} className={"ord-tab h-10 px-lg rounded font-label text-label-lg text-text-secondary hover:bg-surface"} data-status={"Processing"} variant={"ghost"}>
                {"Processing"}
              </Button>
              <Button type={"button"} role={"tab"} aria-selected={"false"} className={"ord-tab h-10 px-lg rounded font-label text-label-lg text-text-secondary hover:bg-surface"} data-status={"Shipped"} variant={"ghost"}>
                {"Shipped"}
              </Button>
              <Button type={"button"} role={"tab"} aria-selected={"false"} className={"ord-tab h-10 px-lg rounded font-label text-label-lg text-text-secondary hover:bg-surface"} data-status={"Completed"} variant={"ghost"}>
                {"Completed"}
              </Button>
              <Button type={"button"} role={"tab"} aria-selected={"false"} className={"ord-tab h-10 px-lg rounded font-label text-label-lg text-text-secondary hover:bg-surface"} data-status={"Cancelled"} variant={"ghost"}>
                {"Cancelled"}
              </Button>
            </div>
            <Card className={"gap-0 py-0 rounded-md border border-border bg-surface overflow-hidden"}>
              <div className={"p-lg border-b border-border flex flex-wrap items-center justify-between gap-md"}>
                <div className={"relative flex items-center w-full sm:w-80"}>
                  <DesignIcon className={"w-4 h-4 text-text-secondary absolute left-md pointer-events-none"} aria-hidden={"true"} name={"search"} />
                  <Input id={"ord-search"} type={"search"} placeholder={"Search order # or customer..."} aria-label={"Search orders"} className={"h-11 w-full pl-10 pr-md rounded border border-border bg-surface-container text-body-md text-on-surface placeholder:text-text-secondary focus:bg-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} />
                </div>
                <div className={"flex items-center gap-sm"}>
                  <Input type={"date"} aria-label={"Start date"} className={"h-11 px-md rounded border border-border bg-surface text-body-md text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} defaultValue={"2026-12-01"} />
                  <span className={"text-body-sm text-text-secondary"}>
                    {"to"}
                  </span>
                  <Input type={"date"} aria-label={"End date"} className={"h-11 px-md rounded border border-border bg-surface text-body-md text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} defaultValue={"2026-12-12"} />
                </div>
              </div>
              <div className={"overflow-x-auto"}>
                <Table className={"w-full text-left border-collapse"}>
                  <TableHeader className={"bg-surface-container border-b border-border"}>
                    <TableRow>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Order Number"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Customer"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Date"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Total"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Gross Profit"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Payment"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Order Status"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Shipment"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary text-right"}>
                        {"Action"}
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody className={"divide-y divide-border"}>
                    <TableRow className={"ord-row hover:bg-surface-container"} data-order={"INV-20261211-8841"} data-customer={"Nadia Kusuma"} data-status={"Processing"}>
                      <TableCell className={"px-lg py-md font-mono text-mono-md text-on-surface"}>
                        {"INV-20261211-8841"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface"}>
                        {"Nadia Kusuma"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-sm text-text-secondary tabular-nums"}>
                        {"11 Dec 2026"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface tabular-nums"}>
                        {"Rp 303.000"}
                      </TableCell>
                      <TableCell className={"px-lg py-md font-label text-label-md text-on-success-surface tabular-nums"}>
                        {"Rp 133.000"}
                      </TableCell>
                      <TableCell className={"px-lg py-md"}>
                        <span className={"px-sm py-xs rounded-full bg-success-surface text-on-success-surface font-label text-label-sm"}>
                          {"Paid"}
                        </span>
                      </TableCell>
                      <TableCell className={"px-lg py-md"}>
                        <span className={"px-sm py-xs rounded-full bg-primary-surface text-on-primary-surface font-label text-label-sm"}>
                          {"Processing"}
                        </span>
                      </TableCell>
                      <TableCell className={"px-lg py-md"}>
                        <span className={"px-sm py-xs rounded-full bg-warning-surface text-on-warning-surface font-label text-label-sm"}>
                          {"Packed"}
                        </span>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-right"}>
                        <Link href={"/owner/orders/INV-20261211-8841"} className={"h-9 px-md inline-flex items-center rounded border border-border bg-surface text-label-md font-label text-on-surface hover:bg-surface-container"}>
                          {"Detail"}
                        </Link>
                      </TableCell>
                    </TableRow>
                    <TableRow className={"ord-row hover:bg-surface-container"} data-order={"INV-20261210-8790"} data-customer={"Nadia Kusuma"} data-status={"Shipped"}>
                      <TableCell className={"px-lg py-md font-mono text-mono-md text-on-surface"}>
                        {"INV-20261210-8790"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface"}>
                        {"Nadia Kusuma"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-sm text-text-secondary tabular-nums"}>
                        {"10 Dec 2026"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface tabular-nums"}>
                        {"Rp 420.000"}
                      </TableCell>
                      <TableCell className={"px-lg py-md font-label text-label-md text-on-success-surface tabular-nums"}>
                        {"Rp 182.000"}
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
                      <TableCell className={"px-lg py-md"}>
                        <span className={"px-sm py-xs rounded-full bg-primary-surface text-on-primary-surface font-label text-label-sm"}>
                          {"In Transit"}
                        </span>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-right"}>
                        <Link href={"/owner/orders/INV-20261211-8841"} className={"h-9 px-md inline-flex items-center rounded border border-border bg-surface text-label-md font-label text-on-surface hover:bg-surface-container"}>
                          {"Detail"}
                        </Link>
                      </TableCell>
                    </TableRow>
                    <TableRow className={"ord-row hover:bg-surface-container"} data-order={"INV-20261208-8612"} data-customer={"Dina Permata"} data-status={"Completed"}>
                      <TableCell className={"px-lg py-md font-mono text-mono-md text-on-surface"}>
                        {"INV-20261208-8612"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface"}>
                        {"Dina Permata"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-sm text-text-secondary tabular-nums"}>
                        {"08 Dec 2026"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface tabular-nums"}>
                        {"Rp 1.250.000"}
                      </TableCell>
                      <TableCell className={"px-lg py-md font-label text-label-md text-on-success-surface tabular-nums"}>
                        {"Rp 490.000"}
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
                      <TableCell className={"px-lg py-md"}>
                        <span className={"px-sm py-xs rounded-full bg-success-surface text-on-success-surface font-label text-label-sm"}>
                          {"Delivered"}
                        </span>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-right"}>
                        <Link href={"/owner/orders/INV-20261211-8841"} className={"h-9 px-md inline-flex items-center rounded border border-border bg-surface text-label-md font-label text-on-surface hover:bg-surface-container"}>
                          {"Detail"}
                        </Link>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
              <div className={"px-lg py-md border-t border-border flex flex-wrap items-center justify-between gap-md"}>
                <span className={"text-body-sm text-text-secondary tabular-nums"}>
                  {"Showing 1–3 of 312 store orders"}
                </span>
                <div className={"flex items-center gap-xs"}>
                  <Button type={"button"} disabled className={"h-9 px-md rounded border border-border text-label-md font-label text-text-secondary opacity-50"} variant={"ghost"}>
                    {"Previous"}
                  </Button>
                  <Button type={"button"} className={"h-9 px-md rounded bg-primary-dark text-on-primary-dark text-label-md font-label"} variant={"ghost"}>
                    {"1"}
                  </Button>
                  <Button type={"button"} className={"h-9 px-md rounded border border-border text-label-md font-label text-on-surface hover:bg-surface-container"} variant={"ghost"}>
                    {"2"}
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
