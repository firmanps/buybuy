import { CustomerImagePlaceholder } from "@/components/customer-image-placeholder"
import { DesignIcon } from "@/components/design-image-and-icon"
import { CustomerOrderHeader } from "@/components/layout/customer-order-header"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"

export function CustomerOrderDetailTrackingView() {
  return (
    <div className={"bg-surface-container text-on-surface font-body antialiased min-h-dvh flex flex-col"}>

      <CustomerOrderHeader />
      <main className={"flex-1 max-w-[1280px] w-full mx-auto px-lg lg:px-xl py-xl flex flex-col gap-xl"}>
        <div className={"flex flex-wrap items-start justify-between gap-md"}>
          <div className={"flex flex-col gap-xs"}>
            <div className={"flex flex-wrap items-center gap-sm"}>
              <h1 className={"font-headline text-headline-lg text-on-surface font-mono"}>
                {"INV-20261210-8790"}
              </h1>
              <span id={"cod-badge"} className={"px-sm py-xs rounded-full bg-primary-surface text-on-primary-surface font-label text-label-sm"}>
                {"In Transit"}
              </span>
            </div>
            <p className={"text-body-md text-text-secondary"}>
              {"Ordered on 10 Dec 2026 · Estimated Delivery: 12 Dec 2026"}
            </p>
          </div>
          <div className={"flex flex-wrap items-center gap-sm"}>
            <Button type={"button"} id={"btn-confirm-receipt"} className={"h-11 px-xl rounded bg-primary-dark text-white! hover:bg-primary-hover font-label text-label-lg"} variant={"ghost"}>
              {"Confirm Receipt"}
            </Button>
            <Link id={"btn-write-review"} hidden href={"/orders/INV-20261211-8841/items/v60-dripper/review"} className={"h-11 px-xl rounded bg-primary-dark text-on-primary-dark hover:bg-primary-hover font-label text-label-lg inline-flex items-center"}>
              {"Write Review"}
            </Link>
          </div>
        </div>
        <div className={"grid grid-cols-1 lg:grid-cols-3 gap-xl"}>
          <div className={"lg:col-span-2 flex flex-col gap-xl"}>
            <Card className={"ring-0! rounded-md border border-border bg-surface px-4! py-4! sm:px-xl! sm:py-xl! flex flex-col gap-lg"}>
              <div className={"flex flex-wrap items-center justify-between gap-md border-b border-border pb-md"}>
                <div>
                  <h2 className={"font-title text-title-lg text-on-surface"}>
                    {"Shipment Tracking"}
                  </h2>
                  <p className={"text-body-sm text-text-secondary"}>
                    {"Courier: "}
                    <strong>
                      {"SiCepat REG"}
                    </strong>
                  </p>
                </div>
                <div className={"flex items-center gap-sm"}>
                  <span className={"font-mono text-label-md text-on-surface"}>
                    {"004198223109"}
                  </span>
                  <Button type={"button"} id={"btn-copy-resi"} className={"h-9 px-md rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-sm inline-flex items-center gap-xs"} variant={"ghost"}>
                    <DesignIcon className={"w-3.5 h-3.5 text-primary-dark"} aria-hidden={"true"} name={"copy"} />
                    <span>
                      {"Copy"}
                    </span>
                  </Button>
                </div>
              </div>
              <div className={"grid grid-cols-3 sm:grid-cols-6 gap-sm text-center text-body-sm"}>
                <div className={"p-sm rounded bg-primary-surface text-on-primary-surface font-label"}>
                  {"Preparing"}
                </div>
                <div className={"p-sm rounded bg-primary-surface text-on-primary-surface font-label"}>
                  {"Ready to Ship"}
                </div>
                <div className={"p-sm rounded bg-primary-surface text-on-primary-surface font-label"}>
                  {"Picked Up"}
                </div>
                <div className={"p-sm rounded bg-primary-dark text-on-primary-dark font-label"}>
                  {"In Transit"}
                </div>
                <div className={"p-sm rounded bg-surface-container text-text-secondary"}>
                  {"Out for Delivery"}
                </div>
                <div id={"stage-delivered"} className={"p-sm rounded bg-surface-container text-text-secondary"}>
                  {"Delivered"}
                </div>
              </div>
              <ol id={"cod-timeline"} className={"flex flex-col gap-md pt-sm"}>
                <li className={"flex items-center gap-md"}>
                  <span className={"w-3 h-3 rounded-full bg-primary shrink-0"} />
                  <div className={"flex-1 flex flex-wrap items-center justify-between gap-sm"}>
                    <span className={"font-label text-label-md text-on-surface"}>
                      {"In Transit · Arrived at Surabaya Sorting Hub"}
                    </span>
                    <span className={"text-body-sm text-text-secondary"}>
                      {"11 Dec 2026, 08:15 WIB"}
                    </span>
                  </div>
                </li>
                <li className={"flex items-center gap-md"}>
                  <span className={"w-3 h-3 rounded-full bg-border shrink-0"} />
                  <div className={"flex-1 flex flex-wrap items-center justify-between gap-sm"}>
                    <span className={"font-label text-label-md text-on-surface"}>
                      {"Picked Up by SiCepat Courier"}
                    </span>
                    <span className={"text-body-sm text-text-secondary"}>
                      {"10 Dec 2026, 17:30 WIB"}
                    </span>
                  </div>
                </li>
                <li className={"flex items-center gap-md"}>
                  <span className={"w-3 h-3 rounded-full bg-border shrink-0"} />
                  <div className={"flex-1 flex flex-wrap items-center justify-between gap-sm"}>
                    <span className={"font-label text-label-md text-on-surface"}>
                      {"Ready to Ship · Tracking Number Assigned"}
                    </span>
                    <span className={"text-body-sm text-text-secondary"}>
                      {"10 Dec 2026, 17:02 WIB"}
                    </span>
                  </div>
                </li>
                <li className={"flex items-center gap-md"}>
                  <span className={"w-3 h-3 rounded-full bg-border shrink-0"} />
                  <div className={"flex-1 flex flex-wrap items-center justify-between gap-sm"}>
                    <span className={"font-label text-label-md text-on-surface"}>
                      {"Preparing Order · Payment Confirmed via QRIS"}
                    </span>
                    <span className={"text-body-sm text-text-secondary"}>
                      {"10 Dec 2026, 16:46 WIB"}
                    </span>
                  </div>
                </li>
              </ol>
            </Card>
            <Card className={"ring-0! gap-0 py-0 rounded-md border border-border bg-surface overflow-hidden"}>
              <div className={"p-lg bg-surface-container/60 border-b border-border flex items-center justify-between"}>
                <span className={"font-title text-title-md text-on-surface flex items-center gap-xs"}>
                  <DesignIcon className={"w-4 h-4 text-primary-dark"} aria-hidden={"true"} name={"store"} />
                  {"BuyBuy Official Store"}
                </span>
              </div>
              <div className={"p-lg flex items-center justify-between gap-md"}>
                <div className={"flex items-center gap-md"}>
                  <CustomerImagePlaceholder alt={"Precision Pour-Over Coffee Scale"} kind="coffee" className={"w-16 h-16 rounded object-cover border border-border"} />
                  <div className={"flex flex-col"}>
                    <span className={"font-title text-title-md text-on-surface"}>
                      {"Precision Pour-Over Coffee Scale"}
                    </span>
                    <span className={"text-body-sm text-text-secondary"}>
                      {"Rp 318.000 × 1"}
                    </span>
                  </div>
                </div>
                <span className={"font-label text-label-lg text-on-surface tabular-nums"}>
                  {"Rp 318.000"}
                </span>
              </div>
            </Card>
          </div>
          <div className={"flex flex-col gap-xl"}>
            <Card className={"ring-0! rounded-md border border-border bg-surface px-4! py-4! sm:px-xl! sm:py-xl! flex flex-col gap-sm"}>
              <h2 className={"font-title text-title-lg text-on-surface"}>
                {"Shipping Address"}
              </h2>
              <span className={"font-label text-label-md text-on-surface"}>
                {"Nadia Kusuma"}
              </span>
              <span className={"text-body-sm text-text-secondary"}>
                {"+62 812-8840-1129"}
              </span>
              <p className={"text-body-md text-text-secondary"}>
                {"Jl. Kemang Raya No. 45B, Bangka, Mampang Prapatan, Jakarta Selatan 12730"}
              </p>
            </Card>
            <Card className={"ring-0! rounded-md border border-border bg-surface px-4! py-4! sm:px-xl! sm:py-xl! flex flex-col gap-sm text-body-md"}>
              <h2 className={"font-title text-title-lg text-on-surface"}>
                {"Payment Summary"}
              </h2>
              <div className={"flex justify-between"}>
                <span className={"text-text-secondary"}>
                  {"Method"}
                </span>
                <span className={"font-label text-on-surface"}>
                  {"QRIS"}
                </span>
              </div>
              <div className={"flex justify-between"}>
                <span className={"text-text-secondary"}>
                  {"Subtotal"}
                </span>
                <span className={"tabular-nums"}>
                  {"Rp 318.000"}
                </span>
              </div>
              <div className={"flex justify-between"}>
                <span className={"text-text-secondary"}>
                  {"Shipping"}
                </span>
                <span className={"tabular-nums"}>
                  {"Rp 24.000"}
                </span>
              </div>
              <div className={"flex justify-between pt-sm border-t border-border"}>
                <span className={"font-title text-title-md"}>
                  {"Total Paid"}
                </span>
                <span className={"font-headline text-title-lg text-primary-dark tabular-nums"}>
                  {"Rp 342.000"}
                </span>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
