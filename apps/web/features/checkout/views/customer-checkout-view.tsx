import { DesignIcon, DesignImage } from "@/components/design-image-and-icon"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import Link from "next/link"

export function CustomerCheckoutView() {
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
              {"BuyBuy Checkout"}
            </span>
          </Link>
          <Link href={"/cart"} className={"font-label text-label-md text-primary-dark hover:underline"}>
            {"Back to Cart"}
          </Link>
        </div>
      </header>
      <main className={"flex-1 max-w-[1280px] w-full mx-auto px-lg lg:px-xl py-xl flex flex-col gap-xl"}>
        <h1 className={"font-headline text-headline-lg text-on-surface"}>
          {"Checkout"}
        </h1>
        <div className={"grid grid-cols-1 lg:grid-cols-3 gap-xl items-start"}>
          <div className={"lg:col-span-2 flex flex-col gap-xl"}>
            <Card className={"ring-0! rounded-md border border-border bg-surface px-4! py-4! sm:px-xl! sm:py-xl! flex flex-col gap-md"}>
              <div className={"flex flex-wrap items-center justify-between gap-md"}>
                <h2 className={"font-title text-title-lg text-on-surface flex items-center gap-sm"}>
                  <DesignIcon className={"w-5 h-5 text-primary-dark"} aria-hidden={"true"} name={"map-pin"} />
                  <span>
                    {"Shipping Address"}
                  </span>
                </h2>
                <div className={"flex flex-wrap items-center gap-x-2 gap-y-1"}>
                  <Button type={"button"} id={"btn-change-addr"} className={"h-9 px-md rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-md"} variant={"ghost"}>
                    {"Change Address"}
                  </Button>
                  <Link href={"/account/addresses"} className={"h-9 px-md rounded border border-border bg-surface text-primary-dark hover:bg-primary-surface font-label text-label-md inline-flex items-center"}>
                    {"Add New Address"}
                  </Link>
                </div>
              </div>
              <div id={"co-addr-box"} className={"p-lg rounded bg-surface-container border border-border flex flex-col gap-xs"}>
                <div className={"flex items-center gap-sm"}>
                  <span id={"co-addr-name"} className={"font-label text-label-lg text-on-surface"}>
                    {"Nadia Kusuma"}
                  </span>
                  <span className={"px-sm py-0.5 rounded-full bg-primary-surface text-on-primary-surface font-label text-label-sm"}>
                    {"Default"}
                  </span>
                  <span id={"co-addr-phone"} className={"w-full text-body-sm text-text-secondary sm:w-auto"}>
                    {"+62 812-8840-1129"}
                  </span>
                </div>
                <p id={"co-addr-text"} className={"text-body-md text-text-secondary"}>
                  {"Jl. Kemang Raya No. 45B, Bangka, Mampang Prapatan, Kota Jakarta Selatan, DKI Jakarta 12730"}
                </p>
              </div>
            </Card>
            <Card className={"ring-0! gap-0 py-0 rounded-md border border-border bg-surface overflow-hidden"}>
              <div className={"p-lg bg-surface-container/60 border-b border-border flex items-center justify-between"}>
                <span className={"font-title text-title-md text-on-surface"}>
                  {"Order Items"}
                </span>
                <span className={"text-body-sm text-text-secondary"}>
                  {"BuyBuy Official Store"}
                </span>
              </div>
              <div className={"p-lg divide-y divide-border"}>
                <div className={"flex items-center justify-between gap-2 py-sm sm:gap-4"}>
                  <div className={"flex min-w-0 items-center gap-2 sm:gap-3"}>
                    <DesignImage src={"/images/design/790a4a2a9625.png"} alt={"Pour-Over Ceramic Dripper V60 Set"} className={"size-12 shrink-0 rounded border object-cover sm:size-14"} />
                    <div className={"flex flex-col"}>
                      <span className={"font-label text-label-lg text-on-surface"}>
                        {"Pour-Over Ceramic Dripper V60 Set"}
                      </span>
                      <span className={"text-body-sm text-text-secondary"}>
                        {"Rp 285.000 × 2"}
                      </span>
                    </div>
                  </div>
                  <span className={"shrink-0 whitespace-nowrap font-label text-label-lg text-on-surface tabular-nums"}>
                    {"Rp 570.000"}
                  </span>
                </div>
              </div>
              <div className={"p-lg border-t border-border flex flex-col gap-xs"}>
                <label htmlFor={"co-notes"} className={"font-label text-label-md text-on-surface"}>
                  {"Order Notes (Optional)"}
                </label>
                <Input id={"co-notes"} type={"text"} placeholder={"Leave a packing or delivery note (e.g., pack with extra bubble wrap)..."} className={"h-11 px-md rounded border border-border bg-surface text-body-md text-on-surface placeholder:text-text-secondary focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} />
              </div>
            </Card>
            <Card className={"ring-0! rounded-md border border-border bg-surface px-4! py-4! sm:px-xl! sm:py-xl! flex flex-col gap-md"}>
              <h2 className={"font-title text-title-lg text-on-surface"}>
                {"Shipping Courier"}
              </h2>
              <div className={"grid grid-cols-1 sm:grid-cols-3 gap-md"}>
                <label className={"co-courier p-lg rounded-md border-2 border-primary bg-primary-surface/40 cursor-pointer flex flex-col gap-xs"}>
                  <div className={"flex items-center justify-between"}>
                    <span className={"font-label text-label-lg text-on-surface"}>
                      {"JNE Regular"}
                    </span>
                    <input type={"radio"} name={"courier"} className={"text-primary-dark focus:ring-primary"} defaultChecked defaultValue={"22000"} />
                  </div>
                  <span className={"font-label text-label-md text-primary-dark tabular-nums"}>
                    {"Rp 22.000"}
                  </span>
                  <span className={"text-body-sm text-text-secondary"}>
                    {"Est. 2–3 days"}
                  </span>
                </label>
                <label className={"co-courier p-lg rounded-md border border-border bg-surface cursor-pointer flex flex-col gap-xs hover:border-primary"}>
                  <div className={"flex items-center justify-between"}>
                    <span className={"font-label text-label-lg text-on-surface"}>
                      {"SiCepat REG"}
                    </span>
                    <input type={"radio"} name={"courier"} className={"text-primary-dark focus:ring-primary"} defaultValue={"20000"} />
                  </div>
                  <span className={"font-label text-label-md text-primary-dark tabular-nums"}>
                    {"Rp 20.000"}
                  </span>
                  <span className={"text-body-sm text-text-secondary"}>
                    {"Est. 2–3 days"}
                  </span>
                </label>
                <label className={"co-courier p-lg rounded-md border border-border bg-surface cursor-pointer flex flex-col gap-xs hover:border-primary"}>
                  <div className={"flex items-center justify-between"}>
                    <span className={"font-label text-label-lg text-on-surface"}>
                      {"J&T Express"}
                    </span>
                    <input type={"radio"} name={"courier"} className={"text-primary-dark focus:ring-primary"} defaultValue={"24000"} />
                  </div>
                  <span className={"font-label text-label-md text-primary-dark tabular-nums"}>
                    {"Rp 24.000"}
                  </span>
                  <span className={"text-body-sm text-text-secondary"}>
                    {"Est. 1–2 days"}
                  </span>
                </label>
              </div>
            </Card>
            <Card className={"ring-0! rounded-md border border-border bg-surface px-4! py-4! sm:px-xl! sm:py-xl! flex flex-col gap-md"}>
              <h2 className={"font-title text-title-lg text-on-surface"}>
                {"Payment Method"}
              </h2>
              <div className={"grid grid-cols-1 sm:grid-cols-2 gap-md"}>
                <label className={"p-lg rounded-md border border-border bg-surface cursor-pointer flex items-center justify-between hover:border-primary"}>
                  <span className={"font-label text-label-lg text-on-surface"}>
                    {"BCA Virtual Account"}
                  </span>
                  <input type={"radio"} name={"pay"} className={"text-primary-dark focus:ring-primary"} defaultChecked defaultValue={"BCA Virtual Account"} />
                </label>
                <label className={"p-lg rounded-md border border-border bg-surface cursor-pointer flex items-center justify-between hover:border-primary"}>
                  <span className={"font-label text-label-lg text-on-surface"}>
                    {"Mandiri Virtual Account"}
                  </span>
                  <input type={"radio"} name={"pay"} className={"text-primary-dark focus:ring-primary"} defaultValue={"Mandiri Virtual Account"} />
                </label>
                <label className={"p-lg rounded-md border border-border bg-surface cursor-pointer flex items-center justify-between hover:border-primary"}>
                  <span className={"font-label text-label-lg text-on-surface"}>
                    {"QRIS Instant Payment"}
                  </span>
                  <input type={"radio"} name={"pay"} className={"text-primary-dark focus:ring-primary"} defaultValue={"QRIS"} />
                </label>
                <label className={"p-lg rounded-md border border-border bg-surface cursor-pointer flex items-center justify-between hover:border-primary"}>
                  <span className={"font-label text-label-lg text-on-surface"}>
                    {"BNI Virtual Account"}
                  </span>
                  <input type={"radio"} name={"pay"} className={"text-primary-dark focus:ring-primary"} defaultValue={"BNI Virtual Account"} />
                </label>
              </div>
            </Card>
          </div>
          <aside className={"lg:sticky lg:top-24 rounded-md border border-border bg-surface p-xl flex flex-col gap-lg"}>
            <h2 className={"font-title text-title-lg text-on-surface"}>
              {"Order Summary"}
            </h2>
            <div className={"flex flex-col gap-sm text-body-md border-b border-border pb-md"}>
              <div className={"flex items-center justify-between"}>
                <span className={"text-text-secondary"}>
                  {"Product Subtotal (2 items)"}
                </span>
                <span className={"text-on-surface tabular-nums"}>
                  {"Rp 570.000"}
                </span>
              </div>
              <div className={"flex items-center justify-between"}>
                <span className={"text-text-secondary"}>
                  {"Shipping Fee"}
                </span>
                <span id={"co-ship-fee"} className={"text-on-surface tabular-nums"}>
                  {"Rp 22.000"}
                </span>
              </div>
            </div>
            <div className={"flex items-center justify-between"}>
              <span className={"font-title text-title-md text-on-surface"}>
                {"Total Payment"}
              </span>
              <span id={"co-total"} className={"font-headline text-headline-md text-primary-dark tabular-nums"}>
                {"Rp 592.000"}
              </span>
            </div>
            <Link href={"/orders/INV-20261211-8841/payment"} className={"h-11 px-xl rounded bg-primary-dark text-on-primary-dark hover:bg-primary-hover font-label text-label-lg inline-flex items-center justify-center"}>
              {"Place Order"}
            </Link>
          </aside>
        </div>
      </main>
      <div id={"addr-modal"} hidden className={"fixed inset-0 z-50 bg-on-surface/40 flex items-center justify-center p-lg"} role={"dialog"} aria-modal={"true"} aria-labelledby={"addr-modal-title"}>
        <div className={"w-full max-w-lg rounded-md border border-border bg-surface p-xl flex flex-col gap-lg"}>
          <div className={"flex items-center justify-between"}>
            <h2 id={"addr-modal-title"} className={"font-title text-title-lg text-on-surface"}>
              {"Select Shipping Address"}
            </h2>
            <Button type={"button"} id={"addr-close"} aria-label={"Close"} className={"w-9 h-9 rounded border border-border flex items-center justify-center"} variant={"ghost"}>
              <DesignIcon className={"w-4 h-4"} aria-hidden={"true"} name={"x"} />
            </Button>
          </div>
          <div className={"flex flex-col gap-sm"}>
            <Button type={"button"} className={"pick-addr p-md rounded border border-primary bg-primary-surface/40 text-left"} data-name={"Nadia Kusuma"} data-phone={"+62 812-8840-1129"} data-text={"Jl. Kemang Raya No. 45B, Bangka, Mampang Prapatan, Kota Jakarta Selatan, DKI Jakarta 12730"} variant={"ghost"}>
              <span className={"font-label text-label-lg text-on-surface block"}>
                {"Home · Nadia Kusuma"}
              </span>
              <span className={"text-body-sm text-text-secondary"}>
                {"Jl. Kemang Raya No. 45B, Jakarta Selatan 12730"}
              </span>
            </Button>
            <Button type={"button"} className={"pick-addr p-md rounded border border-border bg-surface hover:border-primary text-left"} data-name={"Nadia Kusuma (Office)"} data-phone={"+62 812-8840-1129"} data-text={"Menara Sudirman Lt. 12, Jl. Jend. Sudirman Kav. 60, Jakarta Selatan 12190"} variant={"ghost"}>
              <span className={"font-label text-label-lg text-on-surface block"}>
                {"Office · Nadia Kusuma"}
              </span>
              <span className={"text-body-sm text-text-secondary"}>
                {"Menara Sudirman Lt. 12, Jakarta Selatan 12190"}
              </span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
