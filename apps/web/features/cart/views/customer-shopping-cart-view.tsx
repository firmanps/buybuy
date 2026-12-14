import { CustomerImagePlaceholder } from "@/components/customer-image-placeholder"
import { CustomerStorefrontHeader } from "@/components/layout/customer-storefront-header"
import { DesignIcon, DesignImage } from "@/components/design-image-and-icon"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import Link from "next/link"

export function CustomerShoppingCartView() {
  return (
    <div className={"bg-surface-container text-on-surface font-body antialiased min-h-dvh flex flex-col"}>

      <CustomerStorefrontHeader />
      <main className={"flex-1 max-w-[1280px] w-full mx-auto px-lg lg:px-xl py-xl flex flex-col gap-xl"}>
        <div className={"flex flex-wrap items-center justify-between gap-md"}>
          <div>
            <h1 className={"font-headline text-headline-lg text-on-surface"}>
              {"Shopping Cart"}
            </h1>
            <p className={"text-body-md text-text-secondary"}>
              {"Review your selected items, adjust quantities, and proceed to single-store checkout."}
            </p>
          </div>
        </div>
        <div id={"cart-layout"} className={"grid grid-cols-1 lg:grid-cols-3 gap-xl items-start"}>
          <div className={"lg:col-span-2 flex flex-col gap-lg"}>
            <Card className={"ring-0! gap-0 py-0 rounded-md border border-border bg-surface overflow-hidden"}>
              <div className={"p-lg bg-surface-container/60 border-b border-border flex items-center justify-between"}>
                <label className={"inline-flex items-center gap-md cursor-pointer"}>
                  <input id={"select-all-cart"} type={"checkbox"} className={"w-4 h-4 rounded border-border text-primary-dark focus:ring-primary"} defaultChecked />
                  <span className={"font-title text-title-md text-on-surface"}>
                    {"Select All Available Items"}
                  </span>
                </label>
                <span className={"text-body-sm text-text-secondary"}>
                  {"BuyBuy Official Store"}
                </span>
              </div>
              <div className={"divide-y divide-border"}>
                <div className={"cart-item p-lg flex flex-wrap sm:flex-nowrap items-center justify-between gap-3"} data-price={"285000"}>
                  <div className={"flex min-w-0 basis-full items-center gap-3 sm:flex-1 sm:basis-auto"}>
                    <input type={"checkbox"} className={"item-check w-4 h-4 rounded border-border text-primary-dark focus:ring-primary shrink-0"} aria-label={"Select Pour-Over Ceramic Dripper V60 Set"} defaultChecked />
                    <DesignImage src={"/images/design/790a4a2a9625.png"} alt={"Pour-Over Ceramic Dripper V60 Set"} className={"w-16 h-16 rounded object-cover border border-border shrink-0"} />
                    <div className={"flex flex-col gap-xs min-w-0"}>
                      <Link href={"/products/v60-dripper"} className={"font-title text-title-md text-on-surface hover:text-primary-dark sm:truncate"}>
                        {"Pour-Over Ceramic Dripper V60 Set"}
                      </Link>
                      <span className={"font-label text-label-md text-primary-dark tabular-nums"}>
                        {"Rp 285.000"}
                      </span>
                    </div>
                  </div>
                  <div className={"flex w-full items-center gap-2 sm:w-auto sm:gap-3"}>
                    <div className={"inline-flex items-center border border-border rounded bg-surface"}>
                      <Button type={"button"} className={"qty-dec size-7 p-0 sm:size-9 flex items-center justify-center hover:bg-surface-container"} aria-label={"Decrease quantity"} variant={"ghost"}>
                        {"-"}
                      </Button>
                      <Input type={"number"} min={"1"} className={"item-qty h-7 w-8 p-0 sm:h-9 sm:w-12 text-center border-x border-border text-body-md tabular-nums focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} aria-label={"Quantity"} defaultValue={"2"} />
                      <Button type={"button"} className={"qty-inc size-7 p-0 sm:size-9 flex items-center justify-center hover:bg-surface-container"} aria-label={"Increase quantity"} variant={"ghost"}>
                        {"+"}
                      </Button>
                    </div>
                    <span className={"item-subtotal ml-auto shrink-0 whitespace-nowrap text-right font-title text-body-md text-on-surface tabular-nums sm:w-28 sm:text-title-md"}>
                      {"Rp 570.000"}
                    </span>
                    <Button type={"button"} className={"btn-remove size-8 p-0 text-text-secondary hover:text-on-error-surface"} aria-label={"Remove item"} variant={"ghost"}>
                      <DesignIcon className={"w-4 h-4"} aria-hidden={"true"} name={"trash-2"} />
                    </Button>
                  </div>
                </div>
                <div className={"p-lg flex flex-wrap sm:flex-nowrap items-center justify-between gap-md bg-surface-container/60"}>
                  <div className={"flex items-center gap-md flex-1 min-w-0"}>
                    <input type={"checkbox"} disabled className={"w-4 h-4 rounded border-border shrink-0"} aria-label={"Manual Burr Coffee Grinder Matte unavailable"} />
                    <CustomerImagePlaceholder alt={"Manual Burr Coffee Grinder Matte"} kind="coffee" className={"w-16 h-16 rounded object-cover border border-border shrink-0"} />
                    <div className={"flex flex-col gap-xs min-w-0"}>
                      <span className={"font-title text-title-md text-on-surface truncate"}>
                        {"Manual Burr Coffee Grinder Matte"}
                      </span>
                      <span className={"px-sm py-0.5 rounded-full bg-error-surface text-on-error-surface font-label text-label-sm w-fit"}>
                        {"Out of Stock · Unavailable for checkout"}
                      </span>
                    </div>
                  </div>
                  <Button type={"button"} className={"btn-remove-static text-body-sm text-on-error-surface hover:underline font-label"} variant={"ghost"}>
                    {"Remove"}
                  </Button>
                </div>
                <div className={"cart-item p-lg flex flex-wrap sm:flex-nowrap items-center justify-between gap-3"} data-price={"1499000"}>
                  <div className={"flex min-w-0 basis-full items-center gap-3 sm:flex-1 sm:basis-auto"}>
                    <input type={"checkbox"} className={"item-check w-4 h-4 rounded border-border text-primary-dark focus:ring-primary shrink-0"} aria-label={"Select Studio ANC Wireless Headphones"} />
                    <DesignImage src={"/images/design/a313771c4523.png"} alt={"Studio ANC Wireless Headphones"} className={"w-16 h-16 rounded object-cover border border-border shrink-0"} />
                    <div className={"flex flex-col gap-xs min-w-0"}>
                      <Link href={"/products/v60-dripper"} className={"font-title text-title-md text-on-surface hover:text-primary-dark sm:truncate"}>
                        {"Studio ANC Wireless Headphones"}
                      </Link>
                      <div className={"flex items-center gap-sm"}>
                        <span className={"font-label text-label-md text-primary-dark tabular-nums"}>
                          {"Rp 1.499.000"}
                        </span>
                        <span className={"px-sm py-0.5 rounded-full bg-primary-surface text-on-primary-surface font-label text-label-sm"}>
                          {"In Stock"}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className={"flex w-full items-center gap-2 sm:w-auto sm:gap-3"}>
                    <div className={"inline-flex items-center border border-border rounded bg-surface"}>
                      <Button type={"button"} className={"qty-dec size-7 p-0 sm:size-9 flex items-center justify-center hover:bg-surface-container"} aria-label={"Decrease quantity"} variant={"ghost"}>
                        {"-"}
                      </Button>
                      <Input type={"number"} min={"1"} className={"item-qty h-7 w-8 p-0 sm:h-9 sm:w-12 text-center border-x border-border text-body-md tabular-nums focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} aria-label={"Quantity"} defaultValue={"1"} />
                      <Button type={"button"} className={"qty-inc size-7 p-0 sm:size-9 flex items-center justify-center hover:bg-surface-container"} aria-label={"Increase quantity"} variant={"ghost"}>
                        {"+"}
                      </Button>
                    </div>
                    <span className={"item-subtotal ml-auto shrink-0 whitespace-nowrap text-right font-title text-body-md text-on-surface tabular-nums sm:w-28 sm:text-title-md"}>
                      {"Rp 1.499.000"}
                    </span>
                    <Button type={"button"} className={"btn-remove size-8 p-0 text-text-secondary hover:text-on-error-surface"} aria-label={"Remove item"} variant={"ghost"}>
                      <DesignIcon className={"w-4 h-4"} aria-hidden={"true"} name={"trash-2"} />
                    </Button>
                  </div>
                </div>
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
                  {"Selected Items"}
                </span>
                <span id={"sum-count"} className={"font-label text-label-lg text-on-surface tabular-nums"}>
                  {"2 items"}
                </span>
              </div>
              <div className={"flex items-center justify-between"}>
                <span className={"text-text-secondary"}>
                  {"Fulfillment"}
                </span>
                <span className={"font-label text-label-md text-on-surface"}>
                  {"BuyBuy Official Store"}
                </span>
              </div>
            </div>
            <div className={"flex items-center justify-between"}>
              <span className={"font-title text-title-md text-on-surface"}>
                {"Subtotal"}
              </span>
              <span id={"sum-total"} className={"font-headline text-headline-md text-primary-dark tabular-nums"}>
                {"Rp 570.000"}
              </span>
            </div>
            <Link id={"btn-checkout"} href={"/checkout"} className={"h-11 px-xl rounded bg-primary-dark text-on-primary-dark hover:bg-primary-hover font-label text-label-lg inline-flex items-center justify-center"}>
              {"Proceed to Checkout"}
            </Link>
          </aside>
        </div>
        <Card id={"cart-empty"} hidden className={"ring-0! rounded-md border border-border bg-surface px-2xl! py-2xl! text-center flex flex-col items-center gap-md"}>
          <span className={"w-12 h-12 rounded-full bg-primary-surface text-on-primary-surface flex items-center justify-center"}>
            <DesignIcon className={"w-6 h-6"} aria-hidden={"true"} name={"shopping-cart"} />
          </span>
          <h2 className={"font-title text-title-lg text-on-surface"}>
            {"Your shopping cart is empty"}
          </h2>
          <p className={"text-body-md text-text-secondary max-w-md"}>
            {"Explore BuyBuy Official Store and add products to your cart."}
          </p>
          <Link href={"/products"} className={"h-11 px-xl rounded bg-primary-dark text-on-primary-dark hover:bg-primary-hover font-label text-label-lg inline-flex items-center"}>
            {"Continue Shopping"}
          </Link>
        </Card>
      </main>
    </div>
  )
}
