import { DesignIcon } from "@/components/design-image-and-icon"
import { AdminShipmentsSidebar } from "@/components/layout/admin-shipments-sidebar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"

export function AdminShipmentDetailView() {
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
              <Link href={"/admin/shipments"} className={"text-text-secondary hover:text-on-surface"}>
                {"Shipments"}
              </Link>
              <DesignIcon className={"w-4 h-4 text-text-secondary"} aria-hidden={"true"} name={"chevron-right"} />
              <span className={"font-label text-label-lg text-on-surface font-mono"}>
                {"004198223109"}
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
                    {"004198223109"}
                  </h1>
                  <span id={"sd-status-badge"} className={"px-sm py-xs rounded-full bg-primary-surface text-on-primary-surface font-label text-label-sm"}>
                    {"In Transit"}
                  </span>
                </div>
                <p className={"text-body-md text-text-secondary"}>
                  {"Courier: SiCepat REG · Order "}
                  <Link href={"/admin/orders/INV-20261211-8841"} className={"font-mono text-primary-dark hover:underline"}>
                    {"INV-20261210-8790"}
                  </Link>
                </p>
              </div>
              <Button type={"button"} id={"btn-sim-deliver"} className={"h-11 px-lg rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-lg"} variant={"ghost"}>
                {"Simulate Courier Update"}
              </Button>
            </div>
            <div className={"grid grid-cols-1 lg:grid-cols-3 gap-xl"}>
              <Card className={"py-0 lg:col-span-2 rounded-md border border-border bg-surface p-xl flex flex-col gap-lg"}>
                <h2 className={"font-title text-title-lg text-on-surface"}>
                  {"Shipment Tracking Timeline"}
                </h2>
                <ol id={"sd-timeline"} className={"flex flex-col gap-lg"}>
                  <li className={"flex items-center gap-md"}>
                    <span className={"w-3 h-3 rounded-full bg-primary shrink-0"} />
                    <div className={"flex-1 flex flex-wrap items-center justify-between gap-sm"}>
                      <div>
                        <p className={"font-label text-label-lg text-on-surface"}>
                          {"Package arrived at Surabaya Hub"}
                        </p>
                        <p className={"text-body-sm text-text-secondary"}>
                          {"Sorted for local courier delivery to Tegalsari, Surabaya"}
                        </p>
                      </div>
                      <span className={"text-body-sm text-text-secondary"}>
                        {"11 Dec 2026, 08:15 WIB"}
                      </span>
                    </div>
                  </li>
                  <li className={"flex items-center gap-md"}>
                    <span className={"w-3 h-3 rounded-full bg-border shrink-0"} />
                    <div className={"flex-1 flex flex-wrap items-center justify-between gap-sm"}>
                      <div>
                        <p className={"font-label text-label-lg text-on-surface"}>
                          {"Departed from Jakarta Sorting Center"}
                        </p>
                        <p className={"text-body-sm text-text-secondary"}>
                          {"In transit via linehaul express"}
                        </p>
                      </div>
                      <span className={"text-body-sm text-text-secondary"}>
                        {"10 Dec 2026, 22:40 WIB"}
                      </span>
                    </div>
                  </li>
                  <li className={"flex items-center gap-md"}>
                    <span className={"w-3 h-3 rounded-full bg-border shrink-0"} />
                    <div className={"flex-1 flex flex-wrap items-center justify-between gap-sm"}>
                      <div>
                        <p className={"font-label text-label-lg text-on-surface"}>
                          {"Picked up by SiCepat Courier"}
                        </p>
                        <p className={"text-body-sm text-text-secondary"}>
                          {"Collected from BuyBuy Official Store warehouse"}
                        </p>
                      </div>
                      <span className={"text-body-sm text-text-secondary"}>
                        {"10 Dec 2026, 17:30 WIB"}
                      </span>
                    </div>
                  </li>
                  <li className={"flex items-center gap-md"}>
                    <span className={"w-3 h-3 rounded-full bg-border shrink-0"} />
                    <div className={"flex-1 flex flex-wrap items-center justify-between gap-sm"}>
                      <div>
                        <p className={"font-label text-label-lg text-on-surface"}>
                          {"Tracking Number Assigned"}
                        </p>
                        <p className={"text-body-sm text-text-secondary"}>
                          {"Store Admin created shipment for order INV-20261210-8790"}
                        </p>
                      </div>
                      <span className={"text-body-sm text-text-secondary"}>
                        {"10 Dec 2026, 17:02 WIB"}
                      </span>
                    </div>
                  </li>
                </ol>
              </Card>
              <div className={"flex flex-col gap-xl"}>
                <Card className={"py-0 rounded-md border border-border bg-surface p-xl flex flex-col gap-md"}>
                  <h2 className={"font-title text-title-lg text-on-surface"}>
                    {"Courier & Cost"}
                  </h2>
                  <div className={"flex flex-col gap-sm text-body-md"}>
                    <div className={"flex items-center justify-between"}>
                      <span className={"text-text-secondary"}>
                        {"Courier Service"}
                      </span>
                      <span className={"font-label text-label-md text-on-surface"}>
                        {"SiCepat REG"}
                      </span>
                    </div>
                    <div className={"flex items-center justify-between"}>
                      <span className={"text-text-secondary"}>
                        {"Tracking Number"}
                      </span>
                      <span className={"font-mono text-label-md text-on-surface"}>
                        {"004198223109"}
                      </span>
                    </div>
                    <div className={"flex items-center justify-between"}>
                      <span className={"text-text-secondary"}>
                        {"Package Weight"}
                      </span>
                      <span className={"text-on-surface tabular-nums"}>
                        {"650 g"}
                      </span>
                    </div>
                    <div className={"flex items-center justify-between pt-sm border-t border-border"}>
                      <span className={"text-text-secondary"}>
                        {"Shipping Cost"}
                      </span>
                      <span className={"font-label text-label-lg text-on-surface tabular-nums"}>
                        {"Rp 24.000"}
                      </span>
                    </div>
                  </div>
                </Card>
                <Card className={"py-0 rounded-md border border-border bg-surface p-xl flex flex-col gap-md"}>
                  <h2 className={"font-title text-title-lg text-on-surface"}>
                    {"Order & Customer"}
                  </h2>
                  <div className={"flex flex-col gap-xs text-body-md"}>
                    <span className={"font-label text-label-lg text-on-surface"}>
                      {"Clara Wijaya"}
                    </span>
                    <span className={"text-text-secondary"}>
                      {"+62 813-4490-7721"}
                    </span>
                    <p className={"text-text-secondary pt-xs"}>
                      {"Jl. Basuki Rahmat No. 112, Kedungdoro, Tegalsari, Kota Surabaya, Jawa Timur 60261"}
                    </p>
                  </div>
                  <div className={"pt-sm border-t border-border flex items-center justify-between text-body-md"}>
                    <span className={"text-text-secondary"}>
                      {"Precision Pour-Over Coffee Scale × 1"}
                    </span>
                    <span className={"font-label text-label-md text-on-surface tabular-nums"}>
                      {"Rp 318.000"}
                    </span>
                  </div>
                  <Link href={"/admin/orders/INV-20261211-8841"} className={"inline-flex items-center justify-center h-11 px-md rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-md"}>
                    {"View Full Order"}
                  </Link>
                </Card>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}
