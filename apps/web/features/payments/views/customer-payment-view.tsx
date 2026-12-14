import { DesignIcon } from "@/components/design-image-and-icon"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"

export function CustomerPaymentView() {
  return (
    <div className={"bg-surface-container text-on-surface font-body antialiased min-h-dvh flex flex-col"}>

      <header className={"sticky top-0 z-30 bg-surface border-b border-border"}>
        <div className={"max-w-[1280px] mx-auto px-lg lg:px-xl h-[72px] flex items-center justify-between gap-lg"}>
          <Link href={"/"} className={"flex items-center gap-sm"}>
            <svg width={"36"} height={"36"} viewBox={"0 0 36 36"} fill={"none"} aria-hidden={"true"}>
              <rect width={"36"} height={"36"} rx={"10"} fill={"#F0F9FF"} />
              <path d={"M12 13V11C12 7.68629 14.6863 5 18 5C21.3137 5 24 7.68629 24 11V13"} stroke={"#0EA5E9"} strokeWidth={"2.2"} strokeLinecap={"round"} />
              <rect x={"8"} y={"12"} width={"20"} height={"18"} rx={"4"} fill={"#0EA5E9"} />
              <path d={"M15 16.5H18.5C19.8807 16.5 21 17.5074 21 18.75C21 19.65 20.41 20.42 19.55 20.76C20.58 21.08 21.3 21.95 21.3 23C21.3 24.3807 20.11 25.5 18.65 25.5H15V16.5Z"} stroke={"#FFFFFF"} strokeWidth={"1.8"} strokeLinejoin={"round"} />
              <path d={"M15 20.9H18.8"} stroke={"#FFFFFF"} strokeWidth={"1.8"} strokeLinecap={"round"} />
            </svg>
            <span className={"font-headline text-title-lg text-on-surface tracking-tight"}>
              {"BuyBuy Payment"}
            </span>
          </Link>
          <Link href={"/orders"} className={"font-label text-label-md text-primary-dark hover:underline"}>
            {"My Orders"}
          </Link>
        </div>
      </header>
      <main className={"flex-1 max-w-3xl w-full mx-auto px-lg lg:px-xl py-xl flex flex-col gap-xl"}>
        <Card id={"state-awaiting"} className={"ring-0! pay-panel rounded-md border border-border bg-surface px-4! py-4! sm:px-xl! sm:py-xl! flex flex-col gap-xl"}>
          <div className={"flex flex-wrap items-center justify-between gap-md border-b border-border pb-lg"}>
            <div>
              <span className={"px-sm py-xs rounded-full bg-warning-surface text-on-warning-surface font-label text-label-sm"}>
                {"Awaiting Payment"}
              </span>
              <h1 className={"font-headline text-headline-lg text-on-surface mt-sm"}>
                {"Complete Your Payment"}
              </h1>
              <p className={"text-body-md text-text-secondary"}>
                {"Order Reference: "}
                <span className={"font-mono text-on-surface"}>
                  {"INV-20261211-8841"}
                </span>
              </p>
            </div>
            <div className={"text-left sm:text-right"}>
              <span className={"text-body-sm text-text-secondary block"}>
                {"Pay Before"}
              </span>
              <span id={"pay-countdown"} className={"font-headline text-title-lg text-on-warning-surface font-mono tabular-nums"}>
                {"23:45:12"}
              </span>
            </div>
          </div>
          <div className={"p-lg rounded-md bg-primary-surface/50 border border-primary-light flex flex-wrap items-center justify-between gap-md"}>
            <div className={"flex flex-col gap-xs"}>
              <span className={"text-body-sm text-text-secondary"}>
                {"BCA Virtual Account Number"}
              </span>
              <span id={"va-number"} className={"break-all font-mono text-title-lg text-on-surface tracking-wide sm:text-headline-md"}>
                {"8801081288401129"}
              </span>
            </div>
            <Button type={"button"} id={"btn-copy-va"} className={"h-11 px-lg rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-md inline-flex items-center gap-xs"} variant={"ghost"}>
              <DesignIcon className={"w-4 h-4 text-primary-dark"} aria-hidden={"true"} name={"copy"} />
              <span>
                {"Copy VA Number"}
              </span>
            </Button>
          </div>
          <div className={"flex items-center justify-between p-lg rounded-md border border-border bg-surface-container"}>
            <span className={"font-title text-title-md text-on-surface"}>
              {"Total Payment"}
            </span>
            <span className={"font-headline text-headline-md text-primary-dark tabular-nums"}>
              {"Rp 592.000"}
            </span>
          </div>
          <div className={"flex flex-col gap-sm"}>
            <h2 className={"font-title text-title-md text-on-surface"}>
              {"Payment Instructions (m-BCA)"}
            </h2>
            <ol className={"list-decimal list-inside text-body-md text-text-secondary flex flex-col gap-xs"}>
              <li>
                {"Open BCA Mobile and select "}
                <strong>
                  {"m-Transfer"}
                </strong>
                {" > "}
                <strong>
                  {"BCA Virtual Account"}
                </strong>
                {"."}
              </li>
              <li>
                {"Enter Virtual Account number "}
                <span className={"font-mono text-on-surface"}>
                  {"8801081288401129"}
                </span>
                {" and confirm."}
              </li>
              <li>
                {"Verify the bill amount ("}
                <strong>
                  {"Rp 592.000"}
                </strong>
                {") and enter your m-BCA PIN."}
              </li>
            </ol>
          </div>
          <div className={"flex flex-wrap items-center justify-end gap-md pt-md border-t border-border"}>
            <Link href={"/orders"} className={"h-11 px-lg rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-lg inline-flex items-center"}>
              {"View Order"}
            </Link>
            <Button type={"button"} id={"btn-check-status"} className={"h-11 px-xl rounded bg-primary-dark text-white! hover:bg-primary-hover font-label text-label-lg"} variant={"ghost"}>
              {"Check Payment Status"}
            </Button>
          </div>
        </Card>
        <Card id={"state-success"} hidden className={"ring-0! pay-panel rounded-md border border-border bg-surface px-2xl! py-2xl! text-center flex flex-col items-center gap-lg"}>
          <span className={"w-14 h-14 rounded-full bg-success-surface text-on-success-surface flex items-center justify-center"}>
            <DesignIcon className={"w-8 h-8"} aria-hidden={"true"} name={"check-circle-2"} />
          </span>
          <h1 className={"font-headline text-headline-lg text-on-surface"}>
            {"Payment Confirmed!"}
          </h1>
          <p className={"text-body-md text-text-secondary max-w-md"}>
            {"We received Rp 592.000 for order "}
            <span className={"font-mono text-on-surface"}>
              {"INV-20261211-8841"}
            </span>
            {". BuyBuy Official Store has been notified to prepare your shipment."}
          </p>
          <div className={"flex flex-wrap items-center justify-center gap-md pt-sm"}>
            <Link href={"/orders/INV-20261211-8841"} className={"h-11 px-xl rounded bg-primary-dark text-on-primary-dark hover:bg-primary-hover font-label text-label-lg inline-flex items-center"}>
              {"View Order & Track"}
            </Link>
            <Link href={"/products"} className={"h-11 px-xl rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-lg inline-flex items-center"}>
              {"Continue Shopping"}
            </Link>
          </div>
        </Card>
        <Card id={"state-failed"} hidden className={"ring-0! pay-panel rounded-md border border-border bg-surface px-2xl! py-2xl! text-center flex flex-col items-center gap-lg"}>
          <span className={"w-14 h-14 rounded-full bg-error-surface text-on-error-surface flex items-center justify-center"}>
            <DesignIcon className={"w-8 h-8"} aria-hidden={"true"} name={"x-circle"} />
          </span>
          <h1 className={"font-headline text-headline-lg text-on-surface"}>
            {"Payment Failed"}
          </h1>
          <p className={"text-body-md text-text-secondary max-w-md"}>
            {"The payment gateway could not verify your transfer for "}
            <span className={"font-mono text-on-surface"}>
              {"INV-20261211-8841"}
            </span>
            {". You can retry with the same or another payment method."}
          </p>
          <div className={"flex flex-wrap items-center justify-center gap-md pt-sm"}>
            <Button type={"button"} id={"btn-retry-pay"} className={"h-11 px-xl rounded bg-primary-dark text-white! hover:bg-primary-hover font-label text-label-lg"} variant={"ghost"}>
              {"Retry Payment"}
            </Button>
            <Link href={"/orders"} className={"h-11 px-xl rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-lg inline-flex items-center"}>
              {"View Order"}
            </Link>
          </div>
        </Card>
        <Card id={"state-expired"} hidden className={"ring-0! pay-panel rounded-md border border-border bg-surface px-2xl! py-2xl! text-center flex flex-col items-center gap-lg"}>
          <span className={"w-14 h-14 rounded-full bg-warning-surface text-on-warning-surface flex items-center justify-center"}>
            <DesignIcon className={"w-8 h-8"} aria-hidden={"true"} name={"clock"} />
          </span>
          <h1 className={"font-headline text-headline-lg text-on-surface"}>
            {"Payment Window Expired"}
          </h1>
          <p className={"text-body-md text-text-secondary max-w-md"}>
            {"The 24-hour payment window for "}
            <span className={"font-mono text-on-surface"}>
              {"INV-20261211-8841"}
            </span>
            {" has elapsed and the order was automatically cancelled."}
          </p>
          <div className={"flex flex-wrap items-center justify-center gap-md pt-sm"}>
            <Link href={"/products"} className={"h-11 px-xl rounded bg-primary-dark text-on-primary-dark hover:bg-primary-hover font-label text-label-lg inline-flex items-center"}>
              {"Continue Shopping"}
            </Link>
            <Link href={"/orders"} className={"h-11 px-xl rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-lg inline-flex items-center"}>
              {"View Orders"}
            </Link>
          </div>
        </Card>
      </main>
    </div>
  )
}
