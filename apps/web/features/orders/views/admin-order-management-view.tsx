import { DesignIcon } from "@/components/design-image-and-icon"
import { AdminOrdersSidebar } from "@/components/layout/admin-orders-sidebar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import Link from "next/link"

export function AdminOrderManagementView() {
  return (
    <div className={"bg-surface-container text-on-surface font-body antialiased min-h-dvh flex flex-col"}>

      <div className={"flex flex-1 min-h-dvh"} data-stitch-vh={"min-h-dvh===min-h-screen"}>
        <AdminOrdersSidebar />
        <div className={"flex-1 flex flex-col min-w-0"}>
          <header className={"h-16 bg-surface border-b border-border px-xl flex items-center justify-between gap-lg"}>
            <nav aria-label={"Breadcrumb"} className={"flex items-center gap-sm text-body-md"}>
              <Link href={"/admin"} className={"text-text-secondary hover:text-on-surface"}>
                {"Store Admin"}
              </Link>
              <DesignIcon className={"w-4 h-4 text-text-secondary"} aria-hidden={"true"} name={"chevron-right"} />
              <span className={"font-label text-label-lg text-on-surface"}>
                {"Orders"}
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
                <h1 className={"font-headline text-headline-lg text-on-surface"}>
                  {"Order Management"}
                </h1>
                <p className={"text-body-md text-text-secondary"}>
                  {"Confirm new paid orders, prepare shipments, and monitor delivery progress."}
                </p>
              </div>
              <Link href={"/admin/shipments"} className={"inline-flex items-center justify-center gap-sm h-11 px-lg rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-lg"}>
                <DesignIcon className={"w-4 h-4 text-primary-dark"} aria-hidden={"true"} name={"truck"} />
                <span>
                  {"Go to Shipments"}
                </span>
              </Link>
            </div>
            <div className={"flex flex-wrap items-center gap-xs border-b border-border pb-md"} role={"tablist"} aria-label={"Order status tabs"}>
              <Button type={"button"} role={"tab"} aria-selected={"true"} className={"so-tab h-9 px-md rounded font-label text-label-md bg-primary-surface text-on-primary-surface"} data-filter={"all"} variant={"ghost"}>
                {"All Orders"}
              </Button>
              <Button type={"button"} role={"tab"} aria-selected={"false"} className={"so-tab h-9 px-md rounded font-label text-label-md text-text-secondary hover:bg-surface"} data-filter={"Awaiting Payment"} variant={"ghost"}>
                {"Awaiting Payment"}
              </Button>
              <Button type={"button"} role={"tab"} aria-selected={"false"} className={"so-tab h-9 px-md rounded font-label text-label-md text-text-secondary hover:bg-surface"} data-filter={"To Process"} variant={"ghost"}>
                {"To Process"}
              </Button>
              <Button type={"button"} role={"tab"} aria-selected={"false"} className={"so-tab h-9 px-md rounded font-label text-label-md text-text-secondary hover:bg-surface"} data-filter={"To Ship"} variant={"ghost"}>
                {"To Ship"}
              </Button>
              <Button type={"button"} role={"tab"} aria-selected={"false"} className={"so-tab h-9 px-md rounded font-label text-label-md text-text-secondary hover:bg-surface"} data-filter={"Shipped"} variant={"ghost"}>
                {"Shipped"}
              </Button>
              <Button type={"button"} role={"tab"} aria-selected={"false"} className={"so-tab h-9 px-md rounded font-label text-label-md text-text-secondary hover:bg-surface"} data-filter={"Delivered"} variant={"ghost"}>
                {"Delivered"}
              </Button>
              <Button type={"button"} role={"tab"} aria-selected={"false"} className={"so-tab h-9 px-md rounded font-label text-label-md text-text-secondary hover:bg-surface"} data-filter={"Completed"} variant={"ghost"}>
                {"Completed"}
              </Button>
              <Button type={"button"} role={"tab"} aria-selected={"false"} className={"so-tab h-9 px-md rounded font-label text-label-md text-text-secondary hover:bg-surface"} data-filter={"Cancelled"} variant={"ghost"}>
                {"Cancelled"}
              </Button>
            </div>
            <Card className={"gap-0 py-0 rounded-md border border-border bg-surface overflow-hidden"}>
              <div className={"p-lg border-b border-border flex flex-wrap items-center justify-between gap-md"}>
                <div className={"relative flex items-center w-full sm:w-80"}>
                  <DesignIcon className={"w-4 h-4 text-text-secondary absolute left-md pointer-events-none"} aria-hidden={"true"} name={"search"} />
                  <Input id={"so-search"} type={"search"} placeholder={"Search order # or customer..."} aria-label={"Search orders"} className={"h-11 w-full pl-10 pr-md rounded border border-border bg-surface-container text-body-md text-on-surface placeholder:text-text-secondary focus:bg-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} />
                </div>
                <div className={"flex flex-wrap items-center gap-sm"}>
                  <select id={"so-date"} aria-label={"Filter by date range"} className={"h-11 px-md rounded border border-border bg-surface text-body-md text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"}>
                    <option value={"all"}>
                      {"All Dates"}
                    </option>
                    <option value={"today"}>
                      {"Today"}
                    </option>
                    <option value={"7d"}>
                      {"Last 7 Days"}
                    </option>
                    <option value={"30d"}>
                      {"Last 30 Days"}
                    </option>
                  </select>
                </div>
              </div>
              <div className={"overflow-x-auto"}>
                <Table className={"w-full text-left border-collapse"}>
                  <TableHeader className={"bg-surface-container border-b border-border"}>
                    <TableRow>
                      <TableHead scope={"col"} className={"py-md px-lg font-label text-label-md text-text-secondary"}>
                        {"Order Number"}
                      </TableHead>
                      <TableHead scope={"col"} className={"py-md px-lg font-label text-label-md text-text-secondary"}>
                        {"Customer"}
                      </TableHead>
                      <TableHead scope={"col"} className={"py-md px-lg font-label text-label-md text-text-secondary"}>
                        {"Purchased Products"}
                      </TableHead>
                      <TableHead scope={"col"} className={"py-md px-lg font-label text-label-md text-text-secondary"}>
                        {"Order Date"}
                      </TableHead>
                      <TableHead scope={"col"} className={"py-md px-lg font-label text-label-md text-text-secondary"}>
                        {"Total Amount"}
                      </TableHead>
                      <TableHead scope={"col"} className={"py-md px-lg font-label text-label-md text-text-secondary"}>
                        {"Payment"}
                      </TableHead>
                      <TableHead scope={"col"} className={"py-md px-lg font-label text-label-md text-text-secondary"}>
                        {"Order Status"}
                      </TableHead>
                      <TableHead scope={"col"} className={"py-md px-lg font-label text-label-md text-text-secondary text-right"}>
                        {"Action"}
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody className={"divide-y divide-border text-body-md"}>
                    <TableRow className={"so-row hover:bg-surface-container/40"} data-status={"To Process"} data-query={"inv-20261211-8841 nadia kusuma v60 ceramic"}>
                      <TableCell className={"py-md px-lg font-mono text-label-md"}>
                        <Link href={"/admin/orders/INV-20261211-8841"} className={"text-primary-dark hover:underline"}>
                          {"INV-20261211-8841"}
                        </Link>
                      </TableCell>
                      <TableCell className={"py-md px-lg"}>
                        <div className={"flex flex-col"}>
                          <span className={"font-label text-label-md text-on-surface"}>
                            {"Nadia Kusuma"}
                          </span>
                          <span className={"text-body-sm text-text-secondary"}>
                            {"Jakarta Selatan"}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className={"py-md px-lg"}>
                        <div className={"flex flex-col"}>
                          <span className={"text-on-surface"}>
                            {"V60 Ceramic Coffee Dripper 02 × 2"}
                          </span>
                          <span className={"text-body-sm text-text-secondary"}>
                            {"+1 other item"}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className={"py-md px-lg text-text-secondary whitespace-nowrap"}>
                        {"11 Dec 2026, 14:20"}
                      </TableCell>
                      <TableCell className={"py-md px-lg font-label text-label-lg text-on-surface tabular-nums whitespace-nowrap"}>
                        {"Rp 592.000"}
                      </TableCell>
                      <TableCell className={"py-md px-lg"}>
                        <span className={"px-sm py-xs rounded-full bg-success-surface text-on-success-surface font-label text-label-sm"}>
                          {"Paid"}
                        </span>
                      </TableCell>
                      <TableCell className={"py-md px-lg"}>
                        <span className={"px-sm py-xs rounded-full bg-warning-surface text-on-warning-surface font-label text-label-sm"}>
                          {"To Process"}
                        </span>
                      </TableCell>
                      <TableCell className={"py-md px-lg text-right whitespace-nowrap"}>
                        <Link href={"/admin/orders/INV-20261211-8841"} className={"inline-flex items-center justify-center h-9 px-md rounded bg-primary-dark text-on-primary-dark hover:bg-primary-hover font-label text-label-md"}>
                          {"Process Order"}
                        </Link>
                      </TableCell>
                    </TableRow>
                    <TableRow className={"so-row hover:bg-surface-container/40"} data-status={"To Ship"} data-query={"inv-20261211-8836 bagas pratama gooseneck kettle"}>
                      <TableCell className={"py-md px-lg font-mono text-label-md"}>
                        <Link href={"/admin/orders/INV-20261211-8841"} className={"text-primary-dark hover:underline"}>
                          {"INV-20261211-8836"}
                        </Link>
                      </TableCell>
                      <TableCell className={"py-md px-lg"}>
                        <div className={"flex flex-col"}>
                          <span className={"font-label text-label-md text-on-surface"}>
                            {"Bagas Pratama"}
                          </span>
                          <span className={"text-body-sm text-text-secondary"}>
                            {"Bandung"}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className={"py-md px-lg"}>
                        <span className={"text-on-surface"}>
                          {"Gooseneck Electric Kettle 800ml × 1"}
                        </span>
                      </TableCell>
                      <TableCell className={"py-md px-lg text-text-secondary whitespace-nowrap"}>
                        {"11 Dec 2026, 10:05"}
                      </TableCell>
                      <TableCell className={"py-md px-lg font-label text-label-lg text-on-surface tabular-nums whitespace-nowrap"}>
                        {"Rp 468.000"}
                      </TableCell>
                      <TableCell className={"py-md px-lg"}>
                        <span className={"px-sm py-xs rounded-full bg-success-surface text-on-success-surface font-label text-label-sm"}>
                          {"Paid"}
                        </span>
                      </TableCell>
                      <TableCell className={"py-md px-lg"}>
                        <span className={"px-sm py-xs rounded-full bg-primary-surface text-on-primary-surface font-label text-label-sm"}>
                          {"To Ship"}
                        </span>
                      </TableCell>
                      <TableCell className={"py-md px-lg text-right whitespace-nowrap"}>
                        <Link href={"/admin/shipments"} className={"inline-flex items-center justify-center h-9 px-md rounded bg-primary-dark text-on-primary-dark hover:bg-primary-hover font-label text-label-md"}>
                          {"Prepare Shipment"}
                        </Link>
                      </TableCell>
                    </TableRow>
                    <TableRow className={"so-row hover:bg-surface-container/40"} data-status={"Shipped"} data-query={"inv-20261210-8790 clara wijaya precision pour-over"}>
                      <TableCell className={"py-md px-lg font-mono text-label-md"}>
                        <Link href={"/admin/orders/INV-20261211-8841"} className={"text-primary-dark hover:underline"}>
                          {"INV-20261210-8790"}
                        </Link>
                      </TableCell>
                      <TableCell className={"py-md px-lg"}>
                        <div className={"flex flex-col"}>
                          <span className={"font-label text-label-md text-on-surface"}>
                            {"Clara Wijaya"}
                          </span>
                          <span className={"text-body-sm text-text-secondary"}>
                            {"Surabaya"}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className={"py-md px-lg"}>
                        <span className={"text-on-surface"}>
                          {"Precision Pour-Over Coffee Scale × 1"}
                        </span>
                      </TableCell>
                      <TableCell className={"py-md px-lg text-text-secondary whitespace-nowrap"}>
                        {"10 Dec 2026, 16:45"}
                      </TableCell>
                      <TableCell className={"py-md px-lg font-label text-label-lg text-on-surface tabular-nums whitespace-nowrap"}>
                        {"Rp 342.000"}
                      </TableCell>
                      <TableCell className={"py-md px-lg"}>
                        <span className={"px-sm py-xs rounded-full bg-success-surface text-on-success-surface font-label text-label-sm"}>
                          {"Paid"}
                        </span>
                      </TableCell>
                      <TableCell className={"py-md px-lg"}>
                        <span className={"px-sm py-xs rounded-full bg-primary-surface text-on-primary-surface font-label text-label-sm"}>
                          {"Shipped"}
                        </span>
                      </TableCell>
                      <TableCell className={"py-md px-lg text-right whitespace-nowrap"}>
                        <Link href={"/admin/shipments/004198223109"} className={"inline-flex items-center justify-center h-9 px-md rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-md"}>
                          {"Track Shipment"}
                        </Link>
                      </TableCell>
                    </TableRow>
                    <TableRow className={"so-row hover:bg-surface-container/40"} data-status={"Awaiting Payment"} data-query={"inv-20261211-8850 dimas santoso toraja sapan"}>
                      <TableCell className={"py-md px-lg font-mono text-label-md"}>
                        <Link href={"/admin/orders/INV-20261211-8841"} className={"text-primary-dark hover:underline"}>
                          {"INV-20261211-8850"}
                        </Link>
                      </TableCell>
                      <TableCell className={"py-md px-lg"}>
                        <div className={"flex flex-col"}>
                          <span className={"font-label text-label-md text-on-surface"}>
                            {"Dimas Santoso"}
                          </span>
                          <span className={"text-body-sm text-text-secondary"}>
                            {"Yogyakarta"}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className={"py-md px-lg"}>
                        <span className={"text-on-surface"}>
                          {"Toraja Sapan Specialty Beans 250g × 3"}
                        </span>
                      </TableCell>
                      <TableCell className={"py-md px-lg text-text-secondary whitespace-nowrap"}>
                        {"11 Dec 2026, 15:10"}
                      </TableCell>
                      <TableCell className={"py-md px-lg font-label text-label-lg text-on-surface tabular-nums whitespace-nowrap"}>
                        {"Rp 378.000"}
                      </TableCell>
                      <TableCell className={"py-md px-lg"}>
                        <span className={"px-sm py-xs rounded-full bg-surface-container text-text-secondary font-label text-label-sm"}>
                          {"Unpaid"}
                        </span>
                      </TableCell>
                      <TableCell className={"py-md px-lg"}>
                        <span className={"px-sm py-xs rounded-full bg-surface-container text-text-secondary font-label text-label-sm"}>
                          {"Awaiting Payment"}
                        </span>
                      </TableCell>
                      <TableCell className={"py-md px-lg text-right whitespace-nowrap"}>
                        <Link href={"/admin/orders/INV-20261211-8841"} className={"inline-flex items-center justify-center h-9 px-md rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-md"}>
                          {"View Details"}
                        </Link>
                      </TableCell>
                    </TableRow>
                    <TableRow className={"so-row hover:bg-surface-container/40"} data-status={"Completed"} data-query={"inv-20261208-8612 siti rahma v60 ceramic"}>
                      <TableCell className={"py-md px-lg font-mono text-label-md"}>
                        <Link href={"/admin/orders/INV-20261211-8841"} className={"text-primary-dark hover:underline"}>
                          {"INV-20261208-8612"}
                        </Link>
                      </TableCell>
                      <TableCell className={"py-md px-lg"}>
                        <div className={"flex flex-col"}>
                          <span className={"font-label text-label-md text-on-surface"}>
                            {"Siti Rahma"}
                          </span>
                          <span className={"text-body-sm text-text-secondary"}>
                            {"Semarang"}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className={"py-md px-lg"}>
                        <span className={"text-on-surface"}>
                          {"V60 Ceramic Coffee Dripper 02 × 1"}
                        </span>
                      </TableCell>
                      <TableCell className={"py-md px-lg text-text-secondary whitespace-nowrap"}>
                        {"08 Dec 2026, 11:30"}
                      </TableCell>
                      <TableCell className={"py-md px-lg font-label text-label-lg text-on-surface tabular-nums whitespace-nowrap"}>
                        {"Rp 303.000"}
                      </TableCell>
                      <TableCell className={"py-md px-lg"}>
                        <span className={"px-sm py-xs rounded-full bg-success-surface text-on-success-surface font-label text-label-sm"}>
                          {"Paid"}
                        </span>
                      </TableCell>
                      <TableCell className={"py-md px-lg"}>
                        <span className={"px-sm py-xs rounded-full bg-success-surface text-on-success-surface font-label text-label-sm"}>
                          {"Completed"}
                        </span>
                      </TableCell>
                      <TableCell className={"py-md px-lg text-right whitespace-nowrap"}>
                        <Link href={"/admin/orders/INV-20261211-8841"} className={"inline-flex items-center justify-center h-9 px-md rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-md"}>
                          {"View Details"}
                        </Link>
                      </TableCell>
                    </TableRow>
                    <TableRow className={"so-row hover:bg-surface-container/40"} data-status={"Cancelled"} data-query={"inv-20261207-8504 reza mahendra manual burr"}>
                      <TableCell className={"py-md px-lg font-mono text-label-md"}>
                        <Link href={"/admin/orders/INV-20261211-8841"} className={"text-primary-dark hover:underline"}>
                          {"INV-20261207-8504"}
                        </Link>
                      </TableCell>
                      <TableCell className={"py-md px-lg"}>
                        <div className={"flex flex-col"}>
                          <span className={"font-label text-label-md text-on-surface"}>
                            {"Reza Mahendra"}
                          </span>
                          <span className={"text-body-sm text-text-secondary"}>
                            {"Medan"}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className={"py-md px-lg"}>
                        <span className={"text-on-surface"}>
                          {"Manual Burr Coffee Grinder Matte × 1"}
                        </span>
                      </TableCell>
                      <TableCell className={"py-md px-lg text-text-secondary whitespace-nowrap"}>
                        {"07 Dec 2026, 19:02"}
                      </TableCell>
                      <TableCell className={"py-md px-lg font-label text-label-lg text-on-surface tabular-nums whitespace-nowrap"}>
                        {"Rp 395.000"}
                      </TableCell>
                      <TableCell className={"py-md px-lg"}>
                        <span className={"px-sm py-xs rounded-full bg-surface-container text-text-secondary font-label text-label-sm"}>
                          {"Refunded"}
                        </span>
                      </TableCell>
                      <TableCell className={"py-md px-lg"}>
                        <span className={"px-sm py-xs rounded-full bg-error-surface text-on-error-surface font-label text-label-sm"}>
                          {"Cancelled"}
                        </span>
                      </TableCell>
                      <TableCell className={"py-md px-lg text-right whitespace-nowrap"}>
                        <Link href={"/admin/orders/INV-20261211-8841"} className={"inline-flex items-center justify-center h-9 px-md rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-md"}>
                          {"View Details"}
                        </Link>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
              <div className={"p-lg border-t border-border flex flex-wrap items-center justify-between gap-md"}>
                <span id={"so-count"} className={"text-body-sm text-text-secondary"}>
                  {"Showing 6 of 6 orders"}
                </span>
                <div className={"flex items-center gap-xs"}>
                  <Button type={"button"} disabled className={"h-9 px-md rounded border border-border bg-surface text-text-secondary opacity-50 font-label text-label-md"} variant={"ghost"}>
                    {"Previous"}
                  </Button>
                  <Button type={"button"} className={"h-9 px-md rounded bg-primary-dark text-on-primary-dark font-label text-label-md"} variant={"ghost"}>
                    {"1"}
                  </Button>
                  <Button type={"button"} disabled className={"h-9 px-md rounded border border-border bg-surface text-text-secondary opacity-50 font-label text-label-md"} variant={"ghost"}>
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
