import { DesignIcon } from "@/components/design-image-and-icon"
import { AdminShipmentsSidebar } from "@/components/layout/admin-shipments-sidebar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import Link from "next/link"

export function AdminShipmentManagementView() {
  return (
    <div className={"bg-surface-container text-on-surface font-body antialiased min-h-dvh flex flex-col"}>

      <div className={"flex flex-1 min-h-dvh"} data-stitch-vh={"min-h-dvh===min-h-screen"}>
        <AdminShipmentsSidebar />
        <div className={"flex-1 flex flex-col min-w-0"}>
          <header className={"h-16 bg-surface border-b border-border px-xl flex items-center justify-between gap-lg"}>
            <nav aria-label={"Breadcrumb"} className={"flex items-center gap-sm text-body-md"}>
              <Link href={"/admin"} className={"text-text-secondary hover:text-on-surface"}>
                {"Store Admin"}
              </Link>
              <DesignIcon className={"w-4 h-4 text-text-secondary"} aria-hidden={"true"} name={"chevron-right"} />
              <span className={"font-label text-label-lg text-on-surface"}>
                {"Shipments"}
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
                  {"Shipment Management"}
                </h1>
                <p className={"text-body-md text-text-secondary"}>
                  {"Assign tracking numbers, dispatch packages, and monitor courier deliveries."}
                </p>
              </div>
            </div>
            <section aria-label={"Shipment summary"} className={"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg"}>
              <article className={"p-lg rounded-md border border-border bg-surface flex flex-col gap-xs"}>
                <span className={"font-label text-label-md text-text-secondary"}>
                  {"Ready to Ship"}
                </span>
                <p className={"font-headline text-headline-lg text-on-warning-surface tabular-nums"}>
                  {"2"}
                </p>
                <span className={"text-body-sm text-text-secondary"}>
                  {"Awaiting tracking number"}
                </span>
              </article>
              <article className={"p-lg rounded-md border border-border bg-surface flex flex-col gap-xs"}>
                <span className={"font-label text-label-md text-text-secondary"}>
                  {"In Transit"}
                </span>
                <p className={"font-headline text-headline-lg text-on-primary-surface tabular-nums"}>
                  {"4"}
                </p>
                <span className={"text-body-sm text-text-secondary"}>
                  {"With courier partners"}
                </span>
              </article>
              <article className={"p-lg rounded-md border border-border bg-surface flex flex-col gap-xs"}>
                <span className={"font-label text-label-md text-text-secondary"}>
                  {"Delivered (30d)"}
                </span>
                <p className={"font-headline text-headline-lg text-on-success-surface tabular-nums"}>
                  {"172"}
                </p>
                <span className={"text-body-sm text-text-secondary"}>
                  {"98.8% on-time delivery"}
                </span>
              </article>
              <article className={"p-lg rounded-md border border-border bg-surface flex flex-col gap-xs"}>
                <span className={"font-label text-label-md text-text-secondary"}>
                  {"Avg. Shipping Cost"}
                </span>
                <p className={"font-headline text-headline-lg text-on-surface tabular-nums"}>
                  {"Rp 21.500"}
                </p>
                <span className={"text-body-sm text-text-secondary"}>
                  {"Across JNE, J&T, SiCepat"}
                </span>
              </article>
            </section>
            <Card className={"gap-0 py-0 rounded-md border border-border bg-surface overflow-hidden"}>
              <div className={"p-lg border-b border-border flex flex-wrap items-center justify-between gap-md"}>
                <div className={"relative flex items-center w-full sm:w-80"}>
                  <DesignIcon className={"w-4 h-4 text-text-secondary absolute left-md pointer-events-none"} aria-hidden={"true"} name={"search"} />
                  <Input id={"sh-search"} type={"search"} placeholder={"Search order #, customer, or tracking #..."} aria-label={"Search shipments"} className={"h-11 w-full pl-10 pr-md rounded border border-border bg-surface-container text-body-md text-on-surface placeholder:text-text-secondary focus:bg-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} />
                </div>
                <div className={"flex flex-wrap items-center gap-sm"}>
                  <select id={"sh-status-filter"} aria-label={"Filter by shipment status"} className={"h-11 px-md rounded border border-border bg-surface text-body-md text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"}>
                    <option value={"all"}>
                      {"All Statuses"}
                    </option>
                    <option value={"Ready to Ship"}>
                      {"Ready to Ship"}
                    </option>
                    <option value={"In Transit"}>
                      {"In Transit"}
                    </option>
                    <option value={"Delivered"}>
                      {"Delivered"}
                    </option>
                  </select>
                </div>
              </div>
              <div className={"overflow-x-auto"}>
                <Table className={"w-full text-left border-collapse"}>
                  <TableHeader className={"bg-surface-container border-b border-border"}>
                    <TableRow>
                      <TableHead scope={"col"} className={"py-md px-lg font-label text-label-md text-text-secondary"}>
                        {"Order Reference"}
                      </TableHead>
                      <TableHead scope={"col"} className={"py-md px-lg font-label text-label-md text-text-secondary"}>
                        {"Customer"}
                      </TableHead>
                      <TableHead scope={"col"} className={"py-md px-lg font-label text-label-md text-text-secondary"}>
                        {"Courier"}
                      </TableHead>
                      <TableHead scope={"col"} className={"py-md px-lg font-label text-label-md text-text-secondary"}>
                        {"Tracking Number"}
                      </TableHead>
                      <TableHead scope={"col"} className={"py-md px-lg font-label text-label-md text-text-secondary"}>
                        {"Shipping Cost"}
                      </TableHead>
                      <TableHead scope={"col"} className={"py-md px-lg font-label text-label-md text-text-secondary"}>
                        {"Status"}
                      </TableHead>
                      <TableHead scope={"col"} className={"py-md px-lg font-label text-label-md text-text-secondary text-right"}>
                        {"Action"}
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody className={"divide-y divide-border text-body-md"}>
                    <TableRow className={"sh-row hover:bg-surface-container/40"} data-order={"INV-20261211-8836"} data-courier={"JNE Regular"} data-status={"Ready to Ship"} data-query={"inv-20261211-8836 bagas pratama jne"}>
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
                            {"Bandung, Jawa Barat"}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className={"py-md px-lg col-courier"}>
                        {"JNE Regular"}
                      </TableCell>
                      <TableCell className={"py-md px-lg font-mono text-label-md text-text-secondary col-tracking"}>
                        {"—"}
                      </TableCell>
                      <TableCell className={"py-md px-lg tabular-nums"}>
                        {"Rp 18.000"}
                      </TableCell>
                      <TableCell className={"py-md px-lg col-badge"}>
                        <span className={"px-sm py-xs rounded-full bg-warning-surface text-on-warning-surface font-label text-label-sm"}>
                          {"Ready to Ship"}
                        </span>
                      </TableCell>
                      <TableCell className={"py-md px-lg text-right col-action"}>
                        <Button type={"button"} className={"btn-create-ship inline-flex items-center gap-xs h-9 px-md rounded bg-primary-dark text-on-primary-dark hover:bg-primary-hover font-label text-label-md"} variant={"ghost"}>
                          {"Create Shipment"}
                        </Button>
                      </TableCell>
                    </TableRow>
                    <TableRow className={"sh-row hover:bg-surface-container/40"} data-order={"INV-20261211-8841"} data-courier={"JNE Regular"} data-status={"Ready to Ship"} data-query={"inv-20261211-8841 nadia kusuma jne"}>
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
                      <TableCell className={"py-md px-lg col-courier"}>
                        {"JNE Regular"}
                      </TableCell>
                      <TableCell className={"py-md px-lg font-mono text-label-md text-text-secondary col-tracking"}>
                        {"—"}
                      </TableCell>
                      <TableCell className={"py-md px-lg tabular-nums"}>
                        {"Rp 22.000"}
                      </TableCell>
                      <TableCell className={"py-md px-lg col-badge"}>
                        <span className={"px-sm py-xs rounded-full bg-warning-surface text-on-warning-surface font-label text-label-sm"}>
                          {"Ready to Ship"}
                        </span>
                      </TableCell>
                      <TableCell className={"py-md px-lg text-right col-action"}>
                        <Button type={"button"} className={"btn-create-ship inline-flex items-center gap-xs h-9 px-md rounded bg-primary-dark text-on-primary-dark hover:bg-primary-hover font-label text-label-md"} variant={"ghost"}>
                          {"Create Shipment"}
                        </Button>
                      </TableCell>
                    </TableRow>
                    <TableRow className={"sh-row hover:bg-surface-container/40"} data-order={"INV-20261210-8790"} data-courier={"SiCepat REG"} data-status={"In Transit"} data-query={"inv-20261210-8790 clara wijaya sicepat 004198223109"}>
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
                            {"Surabaya, Jawa Timur"}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className={"py-md px-lg col-courier"}>
                        {"SiCepat REG"}
                      </TableCell>
                      <TableCell className={"py-md px-lg font-mono text-label-md text-on-surface col-tracking"}>
                        {"004198223109"}
                      </TableCell>
                      <TableCell className={"py-md px-lg tabular-nums"}>
                        {"Rp 24.000"}
                      </TableCell>
                      <TableCell className={"py-md px-lg col-badge"}>
                        <span className={"px-sm py-xs rounded-full bg-primary-surface text-on-primary-surface font-label text-label-sm"}>
                          {"In Transit"}
                        </span>
                      </TableCell>
                      <TableCell className={"py-md px-lg text-right col-action"}>
                        <Link href={"/admin/shipments/004198223109"} className={"inline-flex items-center justify-center h-9 px-md rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-md"}>
                          {"View Tracking"}
                        </Link>
                      </TableCell>
                    </TableRow>
                    <TableRow className={"sh-row hover:bg-surface-container/40"} data-order={"INV-20261208-8612"} data-courier={"J&T Express"} data-status={"Delivered"} data-query={"inv-20261208-8612 siti rahma j&t jp9928172635"}>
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
                            {"Semarang, Jawa Tengah"}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className={"py-md px-lg col-courier"}>
                        {"J&T Express"}
                      </TableCell>
                      <TableCell className={"py-md px-lg font-mono text-label-md text-on-surface col-tracking"}>
                        {"JP9928172635"}
                      </TableCell>
                      <TableCell className={"py-md px-lg tabular-nums"}>
                        {"Rp 18.000"}
                      </TableCell>
                      <TableCell className={"py-md px-lg col-badge"}>
                        <span className={"px-sm py-xs rounded-full bg-success-surface text-on-success-surface font-label text-label-sm"}>
                          {"Delivered"}
                        </span>
                      </TableCell>
                      <TableCell className={"py-md px-lg text-right col-action"}>
                        <Link href={"/admin/shipments/004198223109"} className={"inline-flex items-center justify-center h-9 px-md rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-md"}>
                          {"View Tracking"}
                        </Link>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
              <div className={"p-lg border-t border-border flex flex-wrap items-center justify-between gap-md"}>
                <span id={"sh-count"} className={"text-body-sm text-text-secondary"}>
                  {"Showing 4 of 4 shipments"}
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
      <div id={"ship-modal"} hidden className={"fixed inset-0 z-50 bg-on-surface/40 flex items-center justify-center p-lg"} role={"dialog"} aria-modal={"true"} aria-labelledby={"ship-modal-title"}>
        <div className={"w-full max-w-md rounded-md border border-border bg-surface p-xl flex flex-col gap-lg"}>
          <div className={"flex items-start justify-between gap-md"}>
            <div>
              <h2 id={"ship-modal-title"} className={"font-title text-title-lg text-on-surface"}>
                {"Create Shipment"}
              </h2>
              <p id={"ship-order-label"} className={"font-mono text-label-md text-text-secondary"}>
                {"INV-..."}
              </p>
            </div>
            <Button type={"button"} id={"ship-close"} aria-label={"Close dialog"} className={"w-9 h-9 rounded border border-border bg-surface text-text-secondary hover:text-on-surface flex items-center justify-center"} variant={"ghost"}>
              <DesignIcon className={"w-4 h-4"} aria-hidden={"true"} name={"x"} />
            </Button>
          </div>
          <div className={"flex flex-col gap-md"}>
            <div className={"flex flex-col gap-xs"}>
              <label htmlFor={"ship-courier"} className={"font-label text-label-md text-on-surface"}>
                {"Courier Service"}
              </label>
              <select id={"ship-courier"} className={"h-11 px-md rounded border border-border bg-surface text-body-md text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"}>
                <option value={"JNE Regular"}>
                  {"JNE Regular"}
                </option>
                <option value={"J&T Express"}>
                  {"J&T Express"}
                </option>
                <option value={"SiCepat REG"}>
                  {"SiCepat REG"}
                </option>
                <option value={"AnterAja Regular"}>
                  {"AnterAja Regular"}
                </option>
              </select>
            </div>
            <div className={"flex flex-col gap-xs"}>
              <label htmlFor={"ship-tracking"} className={"font-label text-label-md text-on-surface"}>
                {"Tracking Number (Resi)"}
              </label>
              <Input id={"ship-tracking"} type={"text"} placeholder={"e.g., JNE8829104451"} className={"h-11 px-md rounded border border-border bg-surface font-mono text-body-md text-on-surface placeholder:text-text-secondary focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} />
            </div>
          </div>
          <div className={"flex items-center justify-end gap-sm pt-sm border-t border-border"}>
            <Button type={"button"} id={"ship-cancel"} className={"h-11 px-lg rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-lg"} variant={"ghost"}>
              {"Cancel"}
            </Button>
            <Button type={"button"} id={"ship-save"} className={"h-11 px-xl rounded bg-primary-dark text-on-primary-dark hover:bg-primary-hover font-label text-label-lg"} variant={"ghost"}>
              {"Confirm Dispatch"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
