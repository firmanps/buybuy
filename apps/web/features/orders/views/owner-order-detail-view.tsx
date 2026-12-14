import { DesignIcon, DesignImage } from "@/components/design-image-and-icon"
import { OwnerOrdersSidebar } from "@/components/layout/owner-orders-sidebar"
import { Card } from "@/components/ui/card"
import Link from "next/link"

export function OwnerOrderDetailView() {
  return (
    <div className={"bg-surface-container text-on-surface font-body antialiased min-h-dvh flex flex-col"}>

      <div className={"flex flex-1 min-h-dvh"} data-stitch-vh={"min-h-dvh===min-h-screen"}>
        <OwnerOrdersSidebar />
        <div className={"flex-1 flex flex-col min-w-0"}>
          <header className={"h-16 bg-surface border-b border-border px-xl flex items-center justify-between gap-lg"}>
            <nav aria-label={"Breadcrumb"} className={"flex items-center gap-sm text-body-md"}>
              <Link href={"/owner/orders"} className={"inline-flex items-center gap-xs text-text-secondary hover:text-on-surface"}>
                <DesignIcon className={"w-4 h-4"} aria-hidden={"true"} name={"arrow-left"} />
                <span>
                  {"Orders"}
                </span>
              </Link>
              <DesignIcon className={"w-4 h-4 text-text-secondary"} aria-hidden={"true"} name={"chevron-right"} />
              <span className={"font-mono text-mono-md text-on-surface"}>
                {"INV-20261211-8841"}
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
            <Card className={"py-0 p-xl rounded-md border border-border bg-surface flex flex-wrap items-center justify-between gap-md"}>
              <div>
                <div className={"flex flex-wrap items-center gap-sm"}>
                  <h1 className={"font-headline text-headline-md text-on-surface font-mono"}>
                    {"INV-20261211-8841"}
                  </h1>
                  <span className={"px-sm py-xs rounded-full bg-success-surface text-on-success-surface font-label text-label-sm"}>
                    {"Payment: Paid"}
                  </span>
                  <span className={"px-sm py-xs rounded-full bg-primary-surface text-on-primary-surface font-label text-label-sm"}>
                    {"Order: Processing"}
                  </span>
                  <span className={"px-sm py-xs rounded-full bg-warning-surface text-on-warning-surface font-label text-label-sm"}>
                    {"Shipment: Packed"}
                  </span>
                </div>
                <p className={"text-body-sm text-text-secondary mt-xs"}>
                  {"Placed on 11 Dec 2026, 14:20 · BuyBuy Official Store online order"}
                </p>
              </div>
              <Link href={"/owner/transactions/PAY-992184"} className={"h-11 px-lg inline-flex items-center rounded border border-border bg-surface text-on-surface font-label text-label-lg hover:bg-surface-container"}>
                {"View Transaction"}
              </Link>
            </Card>
            <div className={"grid grid-cols-1 lg:grid-cols-12 gap-xl"}>
              <div className={"lg:col-span-7 flex flex-col gap-xl"}>
                <Card className={"gap-0 py-0 rounded-md border border-border bg-surface overflow-hidden"}>
                  <div className={"p-lg border-b border-border"}>
                    <h2 className={"font-title text-title-lg text-on-surface"}>
                      {"Purchased Products"}
                    </h2>
                  </div>
                  <div className={"divide-y divide-border"}>
                    <div className={"p-lg flex items-center justify-between gap-md"}>
                      <div className={"flex items-center gap-md"}>
                        <DesignImage src={"/images/design/790a4a2a9625.png"} alt={"Pour-Over Ceramic Dripper V60 Set"} className={"w-12 h-12 rounded object-cover border border-border"} />
                        <div>
                          <p className={"font-label text-label-lg text-on-surface"}>
                            {"Pour-Over Ceramic Dripper V60 Set"}
                          </p>
                          <p className={"text-body-sm text-text-secondary"}>
                            {"SKU KN-V60-01 · Qty: 1 × Rp 285.000 (COGS: Rp 152.000)"}
                          </p>
                        </div>
                      </div>
                      <span className={"font-label text-label-lg text-on-surface tabular-nums"}>
                        {"Rp 285.000"}
                      </span>
                    </div>
                  </div>
                  <div className={"p-lg bg-surface-container border-t border-border flex flex-col gap-xs text-body-md"}>
                    <div className={"flex justify-between"}>
                      <span className={"text-text-secondary"}>
                        {"Subtotal"}
                      </span>
                      <span className={"tabular-nums"}>
                        {"Rp 285.000"}
                      </span>
                    </div>
                    <div className={"flex justify-between"}>
                      <span className={"text-text-secondary"}>
                        {"Shipping (JNE Reguler)"}
                      </span>
                      <span className={"tabular-nums"}>
                        {"Rp 18.000"}
                      </span>
                    </div>
                    <div className={"flex justify-between pt-sm border-t border-border font-title text-title-md text-on-surface"}>
                      <span>
                        {"Total Paid"}
                      </span>
                      <span className={"tabular-nums"}>
                        {"Rp 303.000"}
                      </span>
                    </div>
                  </div>
                </Card>
                <Card className={"py-0 p-xl rounded-md border border-border bg-surface flex flex-col gap-lg"}>
                  <h2 className={"font-title text-title-lg text-on-surface"}>
                    {"Order & Shipment Timeline"}
                  </h2>
                  <div className={"flex flex-col gap-md"}>
                    <div className={"flex items-start gap-md"}>
                      <span className={"w-2.5 h-2.5 rounded-full bg-primary-dark mt-1.5 shrink-0"} />
                      <div>
                        <p className={"font-label text-label-lg text-on-surface"}>
                          {"Package Packed by Store Admin"}
                        </p>
                        <p className={"text-body-sm text-text-secondary"}>
                          {"12 Dec 2026, 11:20 · Packed by Budi Santoso, awaiting JNE courier pickup"}
                        </p>
                      </div>
                    </div>
                    <div className={"flex items-start gap-md"}>
                      <span className={"w-2.5 h-2.5 rounded-full bg-success mt-1.5 shrink-0"} />
                      <div>
                        <p className={"font-label text-label-lg text-on-surface"}>
                          {"Payment Confirmed"}
                        </p>
                        <p className={"text-body-sm text-text-secondary"}>
                          {"11 Dec 2026, 14:20 · Virtual Account BCA · "}
                          <Link href={"/owner/transactions/PAY-992184"} className={"text-on-primary-surface hover:underline"}>
                            {"Ref #PAY-992184"}
                          </Link>
                        </p>
                      </div>
                    </div>
                    <div className={"flex items-start gap-md"}>
                      <span className={"w-2.5 h-2.5 rounded-full bg-outline mt-1.5 shrink-0"} />
                      <div>
                        <p className={"font-label text-label-lg text-on-surface"}>
                          {"Order Created"}
                        </p>
                        <p className={"text-body-sm text-text-secondary"}>
                          {"11 Dec 2026, 14:15 · Placed by Nadia Kusuma"}
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
              <div className={"lg:col-span-5 flex flex-col gap-xl"}>
                <Card className={"py-0 p-xl rounded-md border border-border bg-surface flex flex-col gap-sm"}>
                  <h2 className={"font-title text-title-lg text-on-surface"}>
                    {"Order Economics (Owner)"}
                  </h2>
                  <div className={"flex justify-between text-body-md"}>
                    <span className={"text-text-secondary"}>
                      {"Product Revenue"}
                    </span>
                    <span className={"tabular-nums text-on-surface"}>
                      {"Rp 285.000"}
                    </span>
                  </div>
                  <div className={"flex justify-between text-body-md"}>
                    <span className={"text-text-secondary"}>
                      {"Product COGS"}
                    </span>
                    <span className={"tabular-nums text-on-surface"}>
                      {"- Rp 152.000"}
                    </span>
                  </div>
                  <div className={"flex justify-between text-body-md"}>
                    <span className={"text-text-secondary"}>
                      {"Gateway Fee (BCA VA)"}
                    </span>
                    <span className={"tabular-nums text-on-surface"}>
                      {"- Rp 4.000"}
                    </span>
                  </div>
                  <div className={"flex justify-between pt-sm border-t border-border font-title text-title-md"}>
                    <span className={"text-on-surface"}>
                      {"Net Order Profit"}
                    </span>
                    <span className={"tabular-nums text-on-success-surface"}>
                      {"Rp 129.000 (45.3%)"}
                    </span>
                  </div>
                </Card>
                <Card className={"py-0 p-xl rounded-md border border-border bg-surface flex flex-col gap-sm"}>
                  <h2 className={"font-title text-title-lg text-on-surface"}>
                    {"Customer Information"}
                  </h2>
                  <p className={"font-label text-label-lg text-on-surface"}>
                    {"Nadia Kusuma"}
                  </p>
                  <p className={"text-body-sm text-text-secondary"}>
                    {"nadia.kusuma@buybuy.id · +62 812-8490-3310"}
                  </p>
                  <Link href={"/owner/accounts/budi-santoso"} className={"font-label text-label-md text-on-primary-surface hover:underline mt-xs"}>
                    {"View Customer Profile"}
                  </Link>
                </Card>
                <Card className={"py-0 p-xl rounded-md border border-border bg-surface flex flex-col gap-sm"}>
                  <h2 className={"font-title text-title-lg text-on-surface"}>
                    {"Shipping Address"}
                  </h2>
                  <p className={"font-label text-label-lg text-on-surface"}>
                    {"Home — South Jakarta"}
                  </p>
                  <p className={"text-body-md text-text-secondary"}>
                    {"Jl. Kemang Raya No. 42, Bangka, Mampang Prapatan, Jakarta Selatan 12730"}
                  </p>
                </Card>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}
