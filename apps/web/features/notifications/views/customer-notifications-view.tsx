import { CustomerAccountNav } from "@/components/layout/customer-account-nav"
import { DesignIcon } from "@/components/design-image-and-icon"
import { CustomerAccountHeader } from "@/components/layout/customer-account-header"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"

export function CustomerNotificationsView() {
  return (
    <div className={"bg-surface-container text-on-surface font-body antialiased min-h-dvh flex flex-col"}>

      <CustomerAccountHeader />
      <main className={"flex-1 max-w-[1280px] w-full mx-auto px-lg lg:px-xl py-xl flex flex-col lg:flex-row gap-4 lg:gap-xl items-start"}>
        <CustomerAccountNav activeHref="/account/notifications" />
        <div className={"flex-1 w-full flex flex-col gap-xl"}>
          <div className={"flex flex-wrap items-center justify-between gap-md"}>
            <div>
              <h1 className={"font-headline text-headline-lg text-on-surface"}>
                {"Notifications"}
              </h1>
              <p className={"text-body-md text-text-secondary"}>
                {"Order status updates, payment confirmations, and delivery alerts."}
              </p>
            </div>
            <Button type={"button"} id={"cn-mark-all"} className={"h-11 px-lg rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-lg"} variant={"ghost"}>
              {"Mark All as Read"}
            </Button>
          </div>
          <div className={"flex flex-wrap items-center gap-xs border-b border-border pb-md"} role={"tablist"}>
            <Button type={"button"} className={"cn-tab h-9 px-md rounded font-label text-label-md bg-primary-surface text-on-primary-surface"} data-filter={"all"} variant={"ghost"}>
              {"All"}
            </Button>
            <Button type={"button"} className={"cn-tab h-9 px-md rounded font-label text-label-md text-text-secondary hover:bg-surface"} data-filter={"unread"} variant={"ghost"}>
              {"Unread"}
            </Button>
            <Button type={"button"} className={"cn-tab h-9 px-md rounded font-label text-label-md text-text-secondary hover:bg-surface"} data-filter={"payment"} variant={"ghost"}>
              {"Payments"}
            </Button>
            <Button type={"button"} className={"cn-tab h-9 px-md rounded font-label text-label-md text-text-secondary hover:bg-surface"} data-filter={"order"} variant={"ghost"}>
              {"Orders & Shipments"}
            </Button>
          </div>
          <Card className={"ring-0! gap-0 py-0 rounded-md border border-border bg-surface divide-y divide-border overflow-hidden"}>
            <article className={"cn-item p-lg flex flex-wrap items-center justify-between gap-md bg-primary-surface/40"} data-cat={"order"} data-unread={"true"}>
              <div className={"flex items-center gap-md"}>
                <span className={"w-10 h-10 rounded-full bg-primary-surface text-on-primary-surface flex items-center justify-center shrink-0"}>
                  <DesignIcon className={"w-5 h-5"} aria-hidden={"true"} name={"truck"} />
                </span>
                <div className={"flex flex-col gap-xs"}>
                  <div className={"flex items-center gap-sm"}>
                    <span className={"cn-dot w-2 h-2 rounded-full bg-primary shrink-0"} />
                    <h2 className={"font-label text-label-lg text-on-surface"}>
                      {"Package In Transit · INV-20261210-8790"}
                    </h2>
                  </div>
                  <p className={"text-body-md text-text-secondary"}>
                    {"Your SiCepat REG shipment has arrived at Surabaya Hub."}
                  </p>
                  <span className={"text-body-sm text-text-secondary"}>
                    {"11 Dec 2026, 08:15 WIB"}
                  </span>
                </div>
              </div>
              <Link href={"/orders/INV-20261211-8841"} className={"h-9 px-md rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-md inline-flex items-center"}>
                {"Track Order"}
              </Link>
            </article>
            <article className={"cn-item p-lg flex flex-wrap items-center justify-between gap-md bg-primary-surface/40"} data-cat={"payment"} data-unread={"true"}>
              <div className={"flex items-center gap-md"}>
                <span className={"w-10 h-10 rounded-full bg-warning-surface text-on-warning-surface flex items-center justify-center shrink-0"}>
                  <DesignIcon className={"w-5 h-5"} aria-hidden={"true"} name={"clock"} />
                </span>
                <div className={"flex flex-col gap-xs"}>
                  <div className={"flex items-center gap-sm"}>
                    <span className={"cn-dot w-2 h-2 rounded-full bg-primary shrink-0"} />
                    <h2 className={"font-label text-label-lg text-on-surface"}>
                      {"Payment Expiration Reminder · INV-20261211-8850"}
                    </h2>
                  </div>
                  <p className={"text-body-md text-text-secondary"}>
                    {"Complete your Rp 378.000 BCA Virtual Account transfer before expiration."}
                  </p>
                  <span className={"text-body-sm text-text-secondary"}>
                    {"11 Dec 2026, 15:15 WIB"}
                  </span>
                </div>
              </div>
              <Link href={"/orders/INV-20261211-8841/payment"} className={"h-9 px-md rounded bg-primary-dark text-on-primary-dark hover:bg-primary-hover font-label text-label-md inline-flex items-center"}>
                {"Pay Now"}
              </Link>
            </article>
            <article className={"cn-item p-lg flex flex-wrap items-center justify-between gap-md"} data-cat={"order"} data-unread={"false"}>
              <div className={"flex items-center gap-md"}>
                <span className={"w-10 h-10 rounded-full bg-success-surface text-on-success-surface flex items-center justify-center shrink-0"}>
                  <DesignIcon className={"w-5 h-5"} aria-hidden={"true"} name={"check-circle-2"} />
                </span>
                <div className={"flex flex-col gap-xs"}>
                  <h2 className={"font-label text-label-lg text-on-surface"}>
                    {"Order Completed · INV-20261208-8612"}
                  </h2>
                  <p className={"text-body-md text-text-secondary"}>
                    {"Thank you for confirming receipt of Pour-Over Ceramic Dripper V60 Set."}
                  </p>
                  <span className={"text-body-sm text-text-secondary"}>
                    {"09 Dec 2026, 16:40 WIB"}
                  </span>
                </div>
              </div>
              <Link href={"/orders/INV-20261211-8841/items/v60-dripper/review"} className={"h-9 px-md rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-md inline-flex items-center"}>
                {"Write Review"}
              </Link>
            </article>
          </Card>
          <div id={"cn-empty"} hidden className={"rounded-md border border-border bg-surface p-2xl text-center"}>
            <p className={"font-title text-title-md text-on-surface"}>
              {"All caught up! No unread notifications."}
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}
