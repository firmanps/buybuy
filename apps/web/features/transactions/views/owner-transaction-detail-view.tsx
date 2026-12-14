import { DesignIcon } from "@/components/design-image-and-icon"
import { OwnerTransactionsSidebar } from "@/components/layout/owner-transactions-sidebar"
import { Card } from "@/components/ui/card"
import Link from "next/link"

export function OwnerTransactionDetailView() {
  return (
    <div className={"bg-surface-container text-on-surface font-body antialiased min-h-dvh flex flex-col"}>

      <div className={"flex flex-1 min-h-dvh"} data-stitch-vh={"min-h-dvh===min-h-screen"}>
        <OwnerTransactionsSidebar />
        <div className={"flex-1 flex flex-col min-w-0"}>
          <header className={"h-16 bg-surface border-b border-border px-xl flex items-center justify-between gap-lg"}>
            <nav aria-label={"Breadcrumb"} className={"flex items-center gap-sm text-body-md"}>
              <Link href={"/owner/transactions"} className={"inline-flex items-center gap-xs text-text-secondary hover:text-on-surface"}>
                <DesignIcon className={"w-4 h-4"} aria-hidden={"true"} name={"arrow-left"} />
                <span>
                  {"Transactions"}
                </span>
              </Link>
              <DesignIcon className={"w-4 h-4 text-text-secondary"} aria-hidden={"true"} name={"chevron-right"} />
              <span className={"font-mono text-mono-md text-on-surface"}>
                {"PAY-992184"}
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
                <div className={"flex items-center gap-sm"}>
                  <h1 className={"font-headline text-headline-md text-on-surface font-mono"}>
                    {"PAY-992184"}
                  </h1>
                  <span className={"px-sm py-xs rounded-full bg-success-surface text-on-success-surface font-label text-label-sm"}>
                    {"Settled"}
                  </span>
                </div>
                <p className={"text-body-sm text-text-secondary mt-xs"}>
                  {"BuyBuy Official Store Payment Gateway · Settled on 11 Dec 2026, 14:20 WIB"}
                </p>
              </div>
              <Link href={"/owner/orders/INV-20261211-8841"} className={"h-11 px-lg inline-flex items-center rounded border border-border bg-surface text-on-surface font-label text-label-lg hover:bg-surface-container"}>
                {"View Order INV-20261211-8841"}
              </Link>
            </Card>
            <div className={"grid grid-cols-1 lg:grid-cols-2 gap-xl"}>
              <Card className={"py-0 p-xl rounded-md border border-border bg-surface flex flex-col gap-lg"}>
                <h2 className={"font-title text-title-lg text-on-surface"}>
                  {"Payment Gateway Record"}
                </h2>
                <dl className={"grid grid-cols-2 gap-lg"}>
                  <div>
                    <dt className={"text-body-sm text-text-secondary"}>
                      {"Payment Reference"}
                    </dt>
                    <dd className={"font-mono text-mono-md text-on-surface mt-xs"}>
                      {"PAY-992184"}
                    </dd>
                  </div>
                  <div>
                    <dt className={"text-body-sm text-text-secondary"}>
                      {"Gateway Provider"}
                    </dt>
                    <dd className={"font-label text-label-lg text-on-surface mt-xs"}>
                      {"BuyBuy Pay (VA)"}
                    </dd>
                  </div>
                  <div>
                    <dt className={"text-body-sm text-text-secondary"}>
                      {"Payment Method"}
                    </dt>
                    <dd className={"font-label text-label-lg text-on-surface mt-xs"}>
                      {"BCA Virtual Account"}
                    </dd>
                  </div>
                  <div>
                    <dt className={"text-body-sm text-text-secondary"}>
                      {"Virtual Account #"}
                    </dt>
                    <dd className={"font-mono text-mono-md text-on-surface mt-xs"}>
                      {"8801 0812 8490 3310"}
                    </dd>
                  </div>
                  <div>
                    <dt className={"text-body-sm text-text-secondary"}>
                      {"Gross Paid"}
                    </dt>
                    <dd className={"font-headline text-headline-md text-on-surface tabular-nums mt-xs"}>
                      {"Rp 303.000"}
                    </dd>
                  </div>
                  <div>
                    <dt className={"text-body-sm text-text-secondary"}>
                      {"Currency"}
                    </dt>
                    <dd className={"font-label text-label-lg text-on-surface mt-xs"}>
                      {"IDR"}
                    </dd>
                  </div>
                </dl>
              </Card>
              <Card className={"py-0 p-xl rounded-md border border-border bg-surface flex flex-col gap-lg"}>
                <h2 className={"font-title text-title-lg text-on-surface"}>
                  {"Settlement & Customer"}
                </h2>
                <div className={"p-md rounded border border-border bg-surface-container flex flex-col gap-xs text-body-md"}>
                  <div className={"flex justify-between"}>
                    <span className={"text-text-secondary"}>
                      {"Gross Amount"}
                    </span>
                    <span className={"tabular-nums text-on-surface"}>
                      {"Rp 303.000"}
                    </span>
                  </div>
                  <div className={"flex justify-between"}>
                    <span className={"text-text-secondary"}>
                      {"Gateway Fee (BCA VA)"}
                    </span>
                    <span className={"tabular-nums text-on-surface"}>
                      {"- Rp 4.000"}
                    </span>
                  </div>
                  <div className={"flex justify-between pt-xs border-t border-border font-title text-title-md"}>
                    <span className={"text-on-surface"}>
                      {"Net Store Settlement"}
                    </span>
                    <span className={"tabular-nums text-on-success-surface"}>
                      {"Rp 299.000"}
                    </span>
                  </div>
                </div>
                <div className={"p-md rounded border border-border bg-surface-container flex items-center justify-between"}>
                  <div>
                    <p className={"text-body-sm text-text-secondary"}>
                      {"Customer"}
                    </p>
                    <p className={"font-label text-label-lg text-on-surface"}>
                      {"Nadia Kusuma (nadia.kusuma@buybuy.id)"}
                    </p>
                  </div>
                  <Link href={"/owner/accounts/budi-santoso"} className={"font-label text-label-md text-on-primary-surface hover:underline"}>
                    {"Profile"}
                  </Link>
                </div>
              </Card>
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}
