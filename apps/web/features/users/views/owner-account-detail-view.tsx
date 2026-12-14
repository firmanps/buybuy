import { DesignIcon } from "@/components/design-image-and-icon"
import { OwnerAccountsSidebar } from "@/components/layout/owner-accounts-sidebar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"

export function OwnerAccountDetailView() {
  return (
    <div className={"bg-surface-container text-on-surface font-body antialiased min-h-dvh flex flex-col"}>

      <div className={"flex flex-1 min-h-dvh"} data-stitch-vh={"min-h-dvh===min-h-screen"}>
        <OwnerAccountsSidebar />
        <div className={"flex-1 flex flex-col min-w-0"}>
          <header className={"h-16 bg-surface border-b border-border px-xl flex items-center justify-between gap-lg"}>
            <nav aria-label={"Breadcrumb"} className={"flex items-center gap-sm text-body-md"}>
              <Link href={"/owner/accounts"} className={"inline-flex items-center gap-xs text-text-secondary hover:text-on-surface"}>
                <DesignIcon className={"w-4 h-4"} aria-hidden={"true"} name={"arrow-left"} />
                <span>
                  {"Admins & Users"}
                </span>
              </Link>
              <DesignIcon className={"w-4 h-4 text-text-secondary"} aria-hidden={"true"} name={"chevron-right"} />
              <span className={"font-label text-label-lg text-on-surface"}>
                {"Budi Santoso"}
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
            <Card className={"py-0 p-xl rounded-md border border-border bg-surface flex flex-wrap items-center justify-between gap-lg"}>
              <div className={"flex items-center gap-lg"}>
                <div className={"w-16 h-16 rounded-full bg-primary-surface text-on-primary-surface font-headline text-headline-md flex items-center justify-center shrink-0"}>
                  {"BS"}
                </div>
                <div className={"flex flex-col gap-xs"}>
                  <div className={"flex flex-wrap items-center gap-sm"}>
                    <h1 className={"font-headline text-headline-md text-on-surface"}>
                      {"Budi Santoso"}
                    </h1>
                    <span className={"px-sm py-xs rounded-full bg-primary-surface text-on-primary-surface font-label text-label-sm"}>
                      {"Store Admin"}
                    </span>
                    <span id={"detail-status-badge"} className={"px-sm py-xs rounded-full bg-success-surface text-on-success-surface font-label text-label-sm"}>
                      {"Active"}
                    </span>
                  </div>
                  <p className={"text-body-md text-text-secondary"}>
                    {"budi.santoso@buybuy.id · +62 811-2234-8890 · ID #ADM-002"}
                  </p>
                </div>
              </div>
              <div className={"flex items-center gap-sm"}>
                <Button id={"toggle-user-btn"} type={"button"} className={"h-11 px-xl rounded bg-error text-on-error font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"} variant={"ghost"}>
                  {" Suspend Account "}
                </Button>
              </div>
            </Card>
            <div className={"grid grid-cols-1 lg:grid-cols-12 gap-xl"}>
              <div className={"lg:col-span-5 flex flex-col gap-xl"}>
                <Card className={"py-0 p-xl rounded-md border border-border bg-surface flex flex-col gap-lg"}>
                  <h2 className={"font-title text-title-lg text-on-surface"}>
                    {"Account Information"}
                  </h2>
                  <dl className={"grid grid-cols-2 gap-md text-body-md"}>
                    <div>
                      <dt className={"text-body-sm text-text-secondary"}>
                        {"Email Verification"}
                      </dt>
                      <dd className={"font-label text-label-lg text-on-success-surface mt-xs"}>
                        {"Verified (02 Sep 2026)"}
                      </dd>
                    </div>
                    <div>
                      <dt className={"text-body-sm text-text-secondary"}>
                        {"Assigned Date"}
                      </dt>
                      <dd className={"font-label text-label-lg text-on-surface mt-xs tabular-nums"}>
                        {"02 Sep 2026"}
                      </dd>
                    </div>
                    <div>
                      <dt className={"text-body-sm text-text-secondary"}>
                        {"Last Login"}
                      </dt>
                      <dd className={"font-label text-label-lg text-on-surface mt-xs tabular-nums"}>
                        {"12 Dec 2026, 09:14"}
                      </dd>
                    </div>
                    <div>
                      <dt className={"text-body-sm text-text-secondary"}>
                        {"Assigned Store"}
                      </dt>
                      <dd className={"font-label text-label-lg text-on-surface mt-xs"}>
                        {"BuyBuy Official Store"}
                      </dd>
                    </div>
                  </dl>
                </Card>
                <Card className={"py-0 p-xl rounded-md border border-border bg-surface flex flex-col gap-lg"}>
                  <h2 className={"font-title text-title-lg text-on-surface"}>
                    {"Store Admin Permissions"}
                  </h2>
                  <ul className={"flex flex-col gap-sm text-body-md text-on-surface"}>
                    <li className={"flex items-center gap-sm"}>
                      <DesignIcon className={"w-4 h-4 text-on-success-surface shrink-0"} aria-hidden={"true"} name={"check-circle-2"} />
                      <span>
                        {"Publish & edit products, categories, and stock"}
                      </span>
                    </li>
                    <li className={"flex items-center gap-sm"}>
                      <DesignIcon className={"w-4 h-4 text-on-success-surface shrink-0"} aria-hidden={"true"} name={"check-circle-2"} />
                      <span>
                        {"Process online orders, shipments, and reviews"}
                      </span>
                    </li>
                    <li className={"flex items-center gap-sm"}>
                      <DesignIcon className={"w-4 h-4 text-text-secondary shrink-0"} aria-hidden={"true"} name={"shield-alert"} />
                      <span className={"text-text-secondary"}>
                        {"No access to financial reports, COGS, or expenses"}
                      </span>
                    </li>
                  </ul>
                </Card>
              </div>
              <Card className={"py-0 lg:col-span-7 p-xl rounded-md border border-border bg-surface flex flex-col gap-lg"}>
                <h2 className={"font-title text-title-lg text-on-surface"}>
                  {"Recent Operational Activity"}
                </h2>
                <div className={"flex flex-col divide-y divide-border"}>
                  <div className={"py-md flex items-start justify-between gap-md"}>
                    <div>
                      <p className={"font-label text-label-lg text-on-surface"}>
                        {"Published Store Product"}
                      </p>
                      <p className={"text-body-sm text-text-secondary"}>
                        {"Pour-Over Ceramic Dripper V60 Set (SKU KN-V60-01)"}
                      </p>
                    </div>
                    <span className={"text-body-sm text-text-secondary tabular-nums shrink-0"}>
                      {"12 Dec 2026, 08:45"}
                    </span>
                  </div>
                  <div className={"py-md flex items-start justify-between gap-md"}>
                    <div>
                      <p className={"font-label text-label-lg text-on-surface"}>
                        {"Updated Order Shipment"}
                      </p>
                      <p className={"text-body-sm text-text-secondary"}>
                        {"Order INV-20261210-8790 marked Shipped via SiCepat REG"}
                      </p>
                    </div>
                    <span className={"text-body-sm text-text-secondary tabular-nums shrink-0"}>
                      {"11 Dec 2026, 16:20"}
                    </span>
                  </div>
                  <div className={"py-md flex items-start justify-between gap-md"}>
                    <div>
                      <p className={"font-label text-label-lg text-on-surface"}>
                        {"Adjusted Stock Level"}
                      </p>
                      <p className={"text-body-sm text-text-secondary"}>
                        {"Studio ANC Wireless Headphones (+20 units received)"}
                      </p>
                    </div>
                    <span className={"text-body-sm text-text-secondary tabular-nums shrink-0"}>
                      {"09 Dec 2026, 11:05"}
                    </span>
                  </div>
                  <div className={"py-md flex items-start justify-between gap-md"}>
                    <div>
                      <p className={"font-label text-label-lg text-on-surface"}>
                        {"Password Changed"}
                      </p>
                      <p className={"text-body-sm text-text-secondary"}>
                        {"Account security credentials updated"}
                      </p>
                    </div>
                    <span className={"text-body-sm text-text-secondary tabular-nums shrink-0"}>
                      {"01 Dec 2026, 19:30"}
                    </span>
                  </div>
                </div>
              </Card>
            </div>
          </main>
        </div>
      </div>
      <div id={"user-confirm-modal"} hidden role={"dialog"} aria-modal={"true"} aria-labelledby={"user-modal-title"} className={"fixed inset-0 z-50 flex items-center justify-center p-lg bg-on-surface/40"}>
        <div className={"w-full max-w-md rounded-md border border-border bg-surface p-xl flex flex-col gap-lg"}>
          <div className={"flex items-start justify-between gap-md"}>
            <h2 id={"user-modal-title"} className={"font-title text-title-lg text-on-surface"}>
              {"Suspend Account"}
            </h2>
            <Button type={"button"} aria-label={"Close dialog"} className={"p-xs rounded hover:bg-surface-container"} variant={"ghost"}>
              <DesignIcon className={"w-4 h-4"} aria-hidden={"true"} name={"x"} />
            </Button>
          </div>
          <p id={"user-modal-body"} className={"text-body-md text-text-secondary"}>
            {"Are you sure you want to suspend Budi Santoso? Active sessions will be revoked."}
          </p>
          <div className={"flex items-center justify-end gap-sm pt-sm border-t border-border"}>
            <Button type={"button"} className={"h-11 px-lg rounded border border-border bg-surface text-on-surface font-label text-label-lg hover:bg-surface-container"} variant={"ghost"}>
              {"Cancel"}
            </Button>
            <Button type={"button"} id={"user-modal-confirm-btn"} className={"h-11 px-xl rounded bg-error text-on-error font-label text-label-lg hover:opacity-90"} variant={"ghost"}>
              {"Confirm Suspend"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
