import { DesignIcon, DesignImage } from "@/components/design-image-and-icon"
import { AdminOrdersSidebar } from "@/components/layout/admin-orders-sidebar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"

export function AdminOrderDetailView() {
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
              <Link href={"/admin/orders"} className={"text-text-secondary hover:text-on-surface"}>
                {"Orders"}
              </Link>
              <DesignIcon className={"w-4 h-4 text-text-secondary"} aria-hidden={"true"} name={"chevron-right"} />
              <span className={"font-label text-label-lg text-on-surface"}>
                {"INV-20261211-8841"}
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
            <div className={"flex flex-wrap items-start justify-between gap-md"}>
              <div className={"flex flex-col gap-xs"}>
                <div className={"flex flex-wrap items-center gap-sm"}>
                  <h1 className={"font-headline text-headline-lg text-on-surface font-mono"}>
                    {"INV-20261211-8841"}
                  </h1>
                  <span id={"od-status-badge"} className={"px-sm py-xs rounded-full bg-warning-surface text-on-warning-surface font-label text-label-sm"}>
                    {"To Process"}
                  </span>
                  <span className={"px-sm py-xs rounded-full bg-success-surface text-on-success-surface font-label text-label-sm"}>
                    {"Payment Confirmed"}
                  </span>
                </div>
                <p className={"text-body-md text-text-secondary"}>
                  {"Placed on 11 Dec 2026, 14:20 WIB · Please confirm and pack before 12 Dec 2026, 23:59 WIB."}
                </p>
              </div>
              <div className={"flex flex-wrap items-center gap-sm"}>
                <Button type={"button"} id={"btn-cancel-order"} className={"h-11 px-lg rounded border border-border bg-surface text-on-error-surface hover:bg-error-surface font-label text-label-lg"} variant={"ghost"}>
                  {"Cancel Order"}
                </Button>
                <Button type={"button"} id={"btn-process-order"} className={"h-11 px-xl rounded bg-primary-dark text-on-primary-dark hover:bg-primary-hover font-label text-label-lg"} variant={"ghost"}>
                  {"Process Order"}
                </Button>
                <Link id={"btn-prepare-shipment"} hidden href={"/admin/shipments"} className={"inline-flex items-center justify-center gap-sm h-11 px-xl rounded bg-primary-dark text-on-primary-dark hover:bg-primary-hover font-label text-label-lg"}>
                  <DesignIcon className={"w-4 h-4"} aria-hidden={"true"} name={"truck"} />
                  <span>
                    {"Prepare Shipment"}
                  </span>
                </Link>
              </div>
            </div>
            <div id={"od-feedback"} hidden className={"p-lg rounded-md border border-success bg-success-surface text-on-success-surface flex items-center justify-between gap-md"}>
              <div className={"flex items-center gap-sm"}>
                <DesignIcon className={"w-5 h-5 shrink-0"} aria-hidden={"true"} name={"check-circle-2"} />
                <span id={"od-feedback-text"} className={"font-label text-label-lg"}>
                  {"Order confirmed! Ready to prepare shipment."}
                </span>
              </div>
              <Link href={"/admin/shipments"} className={"font-label text-label-md underline"}>
                {"Go to Shipments"}
              </Link>
            </div>
            <div className={"grid grid-cols-1 lg:grid-cols-3 gap-xl"}>
              <div className={"lg:col-span-2 flex flex-col gap-xl"}>
                <Card className={"gap-0 py-0 rounded-md border border-border bg-surface overflow-hidden"}>
                  <div className={"p-lg border-b border-border flex items-center justify-between"}>
                    <h2 className={"font-title text-title-lg text-on-surface"}>
                      {"Purchased Products (3 items)"}
                    </h2>
                  </div>
                  <div className={"divide-y divide-border"}>
                    <div className={"p-lg flex items-center justify-between gap-md"}>
                      <div className={"flex items-center gap-md"}>
                        <DesignImage src={"/images/design/790a4a2a9625.png"} alt={"V60 Ceramic Coffee Dripper 02"} className={"w-14 h-14 rounded object-cover border border-border shrink-0"} />
                        <div className={"flex flex-col"}>
                          <span className={"font-label text-label-lg text-on-surface"}>
                            {"V60 Ceramic Coffee Dripper 02"}
                          </span>
                          <span className={"font-mono text-label-sm text-text-secondary"}>
                            {"SKU: KN-DRP-001"}
                          </span>
                          <span className={"text-body-sm text-text-secondary"}>
                            {"Rp 285.000 × 2"}
                          </span>
                        </div>
                      </div>
                      <span className={"font-label text-label-lg text-on-surface tabular-nums whitespace-nowrap"}>
                        {"Rp 570.000"}
                      </span>
                    </div>
                  </div>
                  <div className={"p-lg bg-surface-container/60 border-t border-border flex flex-col gap-sm text-body-md"}>
                    <div className={"flex items-center justify-between"}>
                      <span className={"text-text-secondary"}>
                        {"Products Subtotal"}
                      </span>
                      <span className={"text-on-surface tabular-nums"}>
                        {"Rp 570.000"}
                      </span>
                    </div>
                    <div className={"flex items-center justify-between"}>
                      <span className={"text-text-secondary"}>
                        {"Shipping Cost (JNE Regular · 1.2 kg)"}
                      </span>
                      <span className={"text-on-surface tabular-nums"}>
                        {"Rp 22.000"}
                      </span>
                    </div>
                    <div className={"flex items-center justify-between pt-sm border-t border-border"}>
                      <span className={"font-title text-title-md text-on-surface"}>
                        {"Total Payment"}
                      </span>
                      <span className={"font-headline text-title-lg text-primary-dark tabular-nums"}>
                        {"Rp 592.000"}
                      </span>
                    </div>
                  </div>
                </Card>
                <Card className={"py-0 rounded-md border border-border bg-surface p-xl flex flex-col gap-lg"}>
                  <h2 className={"font-title text-title-lg text-on-surface"}>
                    {"Order Timeline"}
                  </h2>
                  <ol id={"od-timeline"} className={"flex flex-col gap-md"}>
                    <li className={"flex items-center gap-md"}>
                      <span className={"w-3 h-3 rounded-full bg-success shrink-0"} />
                      <div className={"flex flex-wrap items-center justify-between gap-sm flex-1"}>
                        <span className={"font-label text-label-lg text-on-surface"}>
                          {"Payment Confirmed via BCA Virtual Account"}
                        </span>
                        <span className={"text-body-sm text-text-secondary"}>
                          {"11 Dec 2026, 14:22 WIB"}
                        </span>
                      </div>
                    </li>
                    <li className={"flex items-center gap-md"}>
                      <span className={"w-3 h-3 rounded-full bg-primary shrink-0"} />
                      <div className={"flex flex-wrap items-center justify-between gap-sm flex-1"}>
                        <span className={"font-label text-label-lg text-on-surface"}>
                          {"Order Placed by Nadia Kusuma"}
                        </span>
                        <span className={"text-body-sm text-text-secondary"}>
                          {"11 Dec 2026, 14:20 WIB"}
                        </span>
                      </div>
                    </li>
                  </ol>
                </Card>
              </div>
              <div className={"flex flex-col gap-xl"}>
                <Card className={"py-0 rounded-md border border-border bg-surface p-xl flex flex-col gap-md"}>
                  <h2 className={"font-title text-title-lg text-on-surface"}>
                    {"Customer Information"}
                  </h2>
                  <div className={"flex items-center gap-md"}>
                    <DesignImage src={"https://lh3.googleusercontent.com/aida/ALJJyrA6AJJKGAOLt50BYksmoDC6mDemRrZuTFBSxO-ID9It36HK1V2tDtixbTWHz-dCgjG5vmzwFOZ3PbbPXFzeE7qZMdFa9ej2GCBUf-ghZMU8dxSxytW-LzWKPUTJJDE0ByG3wXxKQEr_4xGWaEu8NWYsf277DvhO3ywsFpMF8-PsIKsVMn9nD7rlFcelrTuqbhv4L_F4CkvbDGGC-dlYE45IGLUCbqPcLWqHFBHHZASh-c86nbs"} alt={"Nadia Kusuma"} className={"w-11 h-11 rounded-full object-cover border border-border"} />
                    <div className={"flex flex-col"}>
                      <span className={"font-label text-label-lg text-on-surface"}>
                        {"Nadia Kusuma"}
                      </span>
                      <span className={"text-body-sm text-text-secondary"}>
                        {"nadia.kusuma@mail.id"}
                      </span>
                    </div>
                  </div>
                  <div className={"pt-sm border-t border-border flex flex-col gap-xs text-body-md"}>
                    <span className={"text-text-secondary"}>
                      {"Phone: "}
                      <strong className={"font-label text-on-surface"}>
                        {"+62 812-8840-1129"}
                      </strong>
                    </span>
                    <span className={"text-text-secondary"}>
                      {"Payment Method: "}
                      <strong className={"font-label text-on-surface"}>
                        {"BCA Virtual Account"}
                      </strong>
                    </span>
                  </div>
                </Card>
                <Card className={"py-0 rounded-md border border-border bg-surface p-xl flex flex-col gap-md"}>
                  <h2 className={"font-title text-title-lg text-on-surface"}>
                    {"Shipping Information"}
                  </h2>
                  <div className={"flex flex-col gap-xs text-body-md"}>
                    <span className={"font-label text-label-lg text-on-surface"}>
                      {"Nadia Kusuma"}
                    </span>
                    <p className={"text-text-secondary"}>
                      {"Jl. Kemang Raya No. 45B, Bangka, Mampang Prapatan, Kota Jakarta Selatan, DKI Jakarta 12730"}
                    </p>
                  </div>
                  <div className={"pt-md border-t border-border flex flex-col gap-sm text-body-md"}>
                    <div className={"flex items-center justify-between"}>
                      <span className={"text-text-secondary"}>
                        {"Selected Courier"}
                      </span>
                      <span className={"font-label text-label-md text-on-surface"}>
                        {"JNE Regular (2–3 days)"}
                      </span>
                    </div>
                    <div className={"flex items-center justify-between"}>
                      <span className={"text-text-secondary"}>
                        {"Tracking Number"}
                      </span>
                      <span className={"font-mono text-label-md text-text-secondary"}>
                        {"Not yet assigned"}
                      </span>
                    </div>
                    <Link href={"/admin/shipments/004198223109"} className={"inline-flex items-center justify-center gap-sm h-11 px-md rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-md mt-xs"}>
                      <DesignIcon className={"w-4 h-4 text-primary-dark"} aria-hidden={"true"} name={"truck"} />
                      <span>
                        {"View Shipment Page"}
                      </span>
                    </Link>
                  </div>
                </Card>
              </div>
            </div>
          </main>
        </div>
      </div>
      <div id={"cancel-modal"} hidden className={"fixed inset-0 z-50 bg-on-surface/40 flex items-center justify-center p-lg"} role={"dialog"} aria-modal={"true"} aria-labelledby={"cancel-modal-title"}>
        <div className={"w-full max-w-md rounded-md border border-border bg-surface p-xl flex flex-col gap-lg"}>
          <div className={"flex items-start justify-between gap-md"}>
            <div>
              <h2 id={"cancel-modal-title"} className={"font-title text-title-lg text-on-surface"}>
                {"Cancel Order"}
              </h2>
              <p className={"text-body-sm text-text-secondary"}>
                {"Cancelling will refund the buyer and restore reserved stock."}
              </p>
            </div>
            <Button type={"button"} id={"cancel-close"} aria-label={"Close dialog"} className={"w-9 h-9 rounded border border-border bg-surface text-text-secondary hover:text-on-surface flex items-center justify-center"} variant={"ghost"}>
              <DesignIcon className={"w-4 h-4"} aria-hidden={"true"} name={"x"} />
            </Button>
          </div>
          <div className={"flex flex-col gap-xs"}>
            <label htmlFor={"cancel-reason"} className={"font-label text-label-md text-on-surface"}>
              {"Cancellation Reason"}
            </label>
            <select id={"cancel-reason"} className={"h-11 px-md rounded border border-border bg-surface text-body-md text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"}>
              <option value={"Out of stock"}>
                {"Product out of stock"}
              </option>
              <option value={"Buyer request"}>
                {"Requested by buyer"}
              </option>
              <option value={"Unable to ship"}>
                {"Unable to fulfill within SLA"}
              </option>
            </select>
          </div>
          <div className={"flex items-center justify-end gap-sm pt-sm border-t border-border"}>
            <Button type={"button"} id={"cancel-dismiss"} className={"h-11 px-lg rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-lg"} variant={"ghost"}>
              {"Keep Order"}
            </Button>
            <Button type={"button"} id={"cancel-confirm"} className={"h-11 px-xl rounded bg-error text-on-primary-dark hover:opacity-90 font-label text-label-lg"} variant={"ghost"}>
              {"Confirm Cancel"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
