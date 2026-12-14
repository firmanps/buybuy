import { CustomerImagePlaceholder } from "@/components/customer-image-placeholder"
import { CustomerStorefrontHeader } from "@/components/layout/customer-storefront-header"
import { DesignIcon, DesignImage } from "@/components/design-image-and-icon"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import Link from "next/link"

export function CustomerProductDetailView() {
  return (
    <div className={"bg-surface-container text-on-surface font-body antialiased min-h-dvh flex flex-col pb-20 lg:pb-0"}>

      <CustomerStorefrontHeader />
      <main className={"flex-1 max-w-[1280px] w-full mx-auto px-lg lg:px-xl py-xl flex flex-col gap-xl"}>
        <div className={"flex flex-wrap items-center justify-between gap-md"}>
          <nav aria-label={"Breadcrumb"} className={"flex flex-wrap items-center gap-x-2 gap-y-1 text-body-sm text-text-secondary"}>
            <Link href={"/"} className={"hover:text-on-surface"}>
              {"Home"}
            </Link>
            <DesignIcon className={"w-3.5 h-3.5"} aria-hidden={"true"} name={"chevron-right"} />
            <Link href={"/products"} className={"hover:text-on-surface"}>
              {"Home & Living"}
            </Link>
            <DesignIcon className={"w-3.5 h-3.5"} aria-hidden={"true"} name={"chevron-right"} />
            <span className={"font-label text-on-surface"}>
              {"Pour-Over Ceramic Dripper V60 Set"}
            </span>
          </nav>
        </div>
        <Card className={"ring-0! rounded-md border border-border bg-surface px-4! py-4! sm:px-xl! sm:py-xl! grid grid-cols-1 lg:grid-cols-12 gap-2xl"}>
          <div className={"lg:col-span-5 flex flex-col gap-md"}>
            <div className={"aspect-square rounded-md border border-border bg-surface-container overflow-hidden"}>
              <DesignImage id={"pd-main-img"} src={"/images/design/790a4a2a9625.png"} alt={"Pour-Over Ceramic Dripper V60 Set"} className={"w-full h-full object-cover"} />
            </div>
          </div>
          <div className={"lg:col-span-7 flex flex-col gap-lg"}>
            <div className={"flex flex-col gap-sm"}>
              <h1 className={"font-headline text-headline-lg text-on-surface"}>
                {"Pour-Over Ceramic Dripper V60 Set (Size 02)"}
              </h1>
              <div className={"flex flex-wrap items-center gap-md text-body-md text-text-secondary"}>
                <span className={"inline-flex items-center gap-xs font-label text-on-surface"}>
                  <DesignIcon className={"w-4 h-4 text-warning fill-warning"} aria-hidden={"true"} name={"star"} />
                  {" 4.9 "}
                  <span className={"text-text-secondary font-body"}>
                    {"(128 reviews)"}
                  </span>
                </span>
                <span>
                  {"·"}
                </span>
                <span className={"tabular-nums"}>
                  {"340 sold"}
                </span>
                <span>
                  {"·"}
                </span>
                <span id={"pd-stock-badge"} className={"px-sm py-xs rounded-full bg-success-surface text-on-success-surface font-label text-label-sm"}>
                  {"42 units in stock"}
                </span>
              </div>
            </div>
            <div className={"p-lg rounded-md bg-surface-container flex items-baseline gap-md"}>
              <span className={"font-headline text-display-md-mobile text-primary-dark tabular-nums"}>
                {"Rp 285.000"}
              </span>
              <span className={"text-body-sm text-text-secondary"}>
                {"Inclusive of tax · Official store warranty"}
              </span>
            </div>
            <div className={"flex flex-col gap-sm border-y border-border py-lg text-body-md"}>
              <div className={"flex items-center justify-between gap-md"}>
                <span className={"text-text-secondary flex items-center gap-sm"}>
                  <DesignIcon className={"w-4 h-4 text-primary-dark"} aria-hidden={"true"} name={"map-pin"} />
                  {"Shipping to"}
                </span>
                <span className={"font-label text-label-md text-on-surface"}>
                  {"Jakarta Selatan, DKI Jakarta"}
                </span>
              </div>
              <div className={"flex items-center justify-between gap-md"}>
                <span className={"text-text-secondary flex items-center gap-sm"}>
                  <DesignIcon className={"w-4 h-4 text-primary-dark"} aria-hidden={"true"} name={"truck"} />
                  {"Estimated Delivery"}
                </span>
                <span className={"text-on-surface"}>
                  {"JNE Regular · Rp 22.000 (2–3 days)"}
                </span>
              </div>
            </div>
            <div className={"flex items-center gap-lg"}>
              <span className={"font-label text-label-md text-on-surface"}>
                {"Quantity"}
              </span>
              <div className={"inline-flex items-center border border-border rounded bg-surface"}>
                <Button type={"button"} id={"qty-minus"} aria-label={"Decrease quantity"} className={"w-11 h-11 flex items-center justify-center text-on-surface hover:bg-surface-container"} variant={"ghost"}>
                  <DesignIcon className={"w-4 h-4"} aria-hidden={"true"} name={"minus"} />
                </Button>
                <Input id={"pd-qty"} type={"number"} min={"1"} max={"42"} aria-label={"Quantity"} className={"w-14 h-11 text-center border-x border-border bg-surface text-body-md font-label tabular-nums focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} defaultValue={"1"} />
                <Button type={"button"} id={"qty-plus"} aria-label={"Increase quantity"} className={"w-11 h-11 flex items-center justify-center text-on-surface hover:bg-surface-container"} variant={"ghost"}>
                  <DesignIcon className={"w-4 h-4"} aria-hidden={"true"} name={"plus"} />
                </Button>
              </div>
              <span id={"pd-avail-text"} className={"text-body-sm text-text-secondary tabular-nums"}>
                {"42 available"}
              </span>
            </div>
            <div id={"pd-oos-alert"} hidden className={"p-md rounded border border-error bg-error-surface text-on-error-surface text-body-md flex items-center gap-sm"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"alert-circle"} />
              <span>
                {"This product is currently out of stock and cannot be added to your cart."}
              </span>
            </div>
            <div id={"pd-cart-toast"} hidden className={"p-md rounded border border-success bg-success-surface text-on-success-surface text-body-md flex items-center justify-between gap-sm"}>
              <span className={"flex items-center gap-sm"}>
                <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"check-circle-2"} />
                {"Added to your shopping cart!"}
              </span>
              <Link href={"/cart"} className={"font-label text-label-md underline"}>
                {"View Cart"}
              </Link>
            </div>
            <div className={"hidden lg:flex items-center gap-md pt-sm"}>
              <Button type={"button"} id={"btn-add-cart"} className={"flex-1 h-11 px-xl rounded border border-primary-dark bg-primary-surface text-on-primary-surface hover:bg-primary-light font-label text-label-lg inline-flex items-center justify-center gap-sm"} variant={"ghost"}>
                <DesignIcon className={"w-4 h-4"} aria-hidden={"true"} name={"shopping-cart"} />
                <span>
                  {"Add to Cart"}
                </span>
              </Button>
              <Link id={"btn-buy-now"} href={"/checkout"} className={"flex-1 h-11 px-xl rounded bg-primary-dark text-on-primary-dark hover:bg-primary-hover font-label text-label-lg inline-flex items-center justify-center"}>
                {"Buy Now"}
              </Link>
            </div>
          </div>
        </Card>
        <Card className={"ring-0! rounded-md border border-border bg-surface px-4! py-4! sm:px-xl! sm:py-xl! flex flex-col gap-xl"}>
          <div className={"flex flex-col gap-md"}>
            <h2 className={"font-title text-title-lg text-on-surface"}>
              {"Product Specifications"}
            </h2>
            <div className={"grid grid-cols-1 sm:grid-cols-2 gap-md text-body-md border-t border-border pt-md"}>
              <div className={"flex justify-between py-xs border-b border-border"}>
                <span className={"text-text-secondary"}>
                  {"Category"}
                </span>
                <span className={"text-on-surface"}>
                  {"Home & Living"}
                </span>
              </div>
              <div className={"flex justify-between py-xs border-b border-border"}>
                <span className={"text-text-secondary"}>
                  {"Material"}
                </span>
                <span className={"text-on-surface"}>
                  {"High-fired stoneware ceramic"}
                </span>
              </div>
              <div className={"flex justify-between py-xs border-b border-border"}>
                <span className={"text-text-secondary"}>
                  {"Capacity"}
                </span>
                <span className={"text-on-surface"}>
                  {"1–4 cups (Size 02)"}
                </span>
              </div>
              <div className={"flex justify-between py-xs border-b border-border"}>
                <span className={"text-text-secondary"}>
                  {"Weight"}
                </span>
                <span className={"text-on-surface"}>
                  {"600 g"}
                </span>
              </div>
            </div>
          </div>
          <div className={"flex flex-col gap-sm"}>
            <h2 className={"font-title text-title-lg text-on-surface"}>
              {"Product Description"}
            </h2>
            <p className={"text-body-md text-text-secondary max-w-prose"}>
              {"Hand-glazed V60 ceramic pour-over dripper engineered for steady thermal retention and clean extraction. Includes a matching 400ml glass server and 40 unbleached Japanese paper filters so you can brew immediately."}
            </p>
          </div>
        </Card>
        <Card className={"ring-0! rounded-md border border-border bg-surface px-4! py-4! sm:px-xl! sm:py-xl! flex flex-col gap-lg"}>
          <div className={"flex flex-wrap items-center justify-between gap-md border-b border-border pb-md"}>
            <div>
              <h2 className={"font-title text-title-lg text-on-surface"}>
                {"Customer Reviews (128)"}
              </h2>
              <p className={"text-body-sm text-text-secondary"}>
                {"4.9 out of 5 stars from verified buyers"}
              </p>
            </div>
          </div>
          <div className={"divide-y divide-border"}>
            <article className={"py-md flex flex-col gap-xs"}>
              <div className={"flex items-center justify-between"}>
                <span className={"font-label text-label-md text-on-surface"}>
                  {"Siti Rahma · "}
                  <span className={"text-on-warning-surface"}>
                    {"★★★★★"}
                  </span>
                </span>
                <span className={"text-body-sm text-text-secondary"}>
                  {"09 Dec 2026"}
                </span>
              </div>
              <p className={"text-body-md text-text-secondary"}>
                {"Heat retention is noticeably better than plastic drippers, and the ceramic finish looks super clean on my coffee bar."}
              </p>
            </article>
            <article className={"py-md flex flex-col gap-xs"}>
              <div className={"flex items-center justify-between"}>
                <span className={"font-label text-label-md text-on-surface"}>
                  {"Bagas Pratama · "}
                  <span className={"text-on-warning-surface"}>
                    {"★★★★★"}
                  </span>
                </span>
                <span className={"text-body-sm text-text-secondary"}>
                  {"05 Dec 2026"}
                </span>
              </div>
              <p className={"text-body-md text-text-secondary"}>
                {"Packed securely with bubble wrap, arrived in Bandung in 2 days with zero chips."}
              </p>
            </article>
          </div>
        </Card>
        <section className={"flex flex-col gap-lg"}>
          <h2 className={"font-headline text-headline-md text-on-surface"}>
            {"Related Products"}
          </h2>
          <div className={"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg"}>
            <Link href={"/products/v60-dripper"} className={"group rounded-md border border-border bg-surface overflow-hidden flex flex-col hover:border-primary"}>
              <div className={"aspect-square bg-surface-container overflow-hidden"}>
                <CustomerImagePlaceholder alt={"Precision Pour-Over Coffee Scale"} kind="coffee" className={"w-full h-full object-cover"} />
              </div>
              <div className={"p-lg flex flex-col gap-xs flex-1"}>
                <span className={"text-body-sm text-text-secondary"}>
                  {"Home & Living"}
                </span>
                <h3 className={"font-title text-title-md text-on-surface group-hover:text-primary-dark"}>
                  {"Precision Pour-Over Coffee Scale"}
                </h3>
                <p className={"font-title text-title-lg text-on-surface tabular-nums mt-auto pt-sm"}>
                  {"Rp 318.000"}
                </p>
              </div>
            </Link>
            <Link href={"/products/v60-dripper"} className={"group rounded-md border border-border bg-surface overflow-hidden flex flex-col hover:border-primary"}>
              <div className={"aspect-square bg-surface-container overflow-hidden"}>
                <CustomerImagePlaceholder alt={"Gooseneck Electric Kettle 800ml"} kind="coffee" className={"w-full h-full object-cover"} />
              </div>
              <div className={"p-lg flex flex-col gap-xs flex-1"}>
                <span className={"text-body-sm text-text-secondary"}>
                  {"Home & Living"}
                </span>
                <h3 className={"font-title text-title-md text-on-surface group-hover:text-primary-dark"}>
                  {"Gooseneck Electric Kettle 800ml"}
                </h3>
                <p className={"font-title text-title-lg text-on-surface tabular-nums mt-auto pt-sm"}>
                  {"Rp 450.000"}
                </p>
              </div>
            </Link>
          </div>
        </section>
      </main>
      <div className={"lg:hidden fixed bottom-0 inset-x-0 z-30 bg-surface border-t border-border p-md flex items-center gap-sm"}>
        <Button type={"button"} id={"mob-add-cart"} className={"flex-1 h-11 px-md rounded border border-primary-dark bg-primary-surface text-on-primary-surface font-label text-label-md"} variant={"ghost"}>
          {"Add to Cart"}
        </Button>
        <Link href={"/checkout"} className={"flex-1 h-11 px-md rounded bg-primary-dark text-on-primary-dark font-label text-label-md inline-flex items-center justify-center"}>
          {"Buy Now"}
        </Link>
      </div>
    </div>
  )
}
