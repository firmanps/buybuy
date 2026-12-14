import { CustomerStorefrontHeader } from "@/components/layout/customer-storefront-header"
import { DesignIcon, DesignImage } from "@/components/design-image-and-icon"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function CustomerStorefrontHomepageView() {
  return (
    <div className={"bg-surface text-on-surface font-body antialiased min-h-dvh flex flex-col"}>

      <CustomerStorefrontHeader />
      <main className={"flex-1 max-w-[1280px] w-full mx-auto px-lg lg:px-xl py-5 sm:py-8 flex flex-col gap-10 sm:gap-12"}>
        <section aria-label={"Featured promotion"} className={"overflow-hidden rounded-2xl border border-primary-light/70 bg-primary-surface lg:grid lg:grid-cols-2 lg:items-stretch"}>
          <div className={"flex flex-col items-start justify-center gap-4 p-5 sm:p-8 lg:p-9"}>
            <span data-design-text-token={"label-md"} className={"inline-flex items-center gap-xs px-md py-xs rounded-full bg-surface border border-primary-light text-on-primary-surface font-label text-label-md"}>
              <DesignIcon className={"w-3.5 h-3.5"} aria-hidden={"true"} name={"sparkles"} />
              {" BuyBuy Official Store "}
            </span>
            <h1 data-design-text-token={"display-md"} className={"font-display text-display-md-mobile lg:text-display-md text-on-surface text-balance"}>
              {" Curated Everyday Gear from Our Official Store "}
            </h1>
            <p data-design-text-token={"body-lg"} className={"font-body text-body-lg text-on-surface text-pretty max-w-prose"}>
              {"Shop electronics, specialty coffee gear, and everyday essentials with tracked delivery across Indonesia."}
            </p>
            <div className={"flex flex-wrap items-center gap-2 sm:gap-3"}>
              <Link href={"/products"} data-component-id={"button-primary"} data-component-type={"button"} data-component-variant={"primary"} className={"inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary-dark px-3 text-on-primary-dark transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-primary sm:px-5"}>
                <span data-design-text-token={"label-lg"} className={"font-label text-label-lg"}>
                  {"Explore Catalog"}
                </span>
                <DesignIcon className={"w-4 h-4"} aria-hidden={"true"} name={"arrow-right"} />
              </Link>
              <Link href={"#categories-heading"} data-component-id={"button-secondary"} data-component-type={"button"} data-component-variant={"secondary"} className={"inline-flex h-11 items-center justify-center rounded-lg border bg-surface px-3 font-label text-label-lg text-on-surface transition-colors hover:bg-surface-container sm:px-5"}>
                <span data-design-text-token={"label-lg"}>
                  {"Browse Categories"}
                </span>
              </Link>
            </div>
          </div>
          <div className="grid h-48 grid-cols-[3fr_2fr] gap-1 border-t border-primary-light/70 bg-primary-light/70 sm:h-64 lg:h-auto lg:min-h-[320px] lg:border-t-0 lg:border-l">
            <div className="relative min-w-0 overflow-hidden bg-slate-200">
              <DesignImage src="/images/design/a313771c4523.png" alt="Silver over-ear headphones" className="absolute inset-0 size-full object-cover object-[50%_55%]" fetchPriority="high" />
            </div>
            <div className="relative min-w-0 overflow-hidden bg-stone-100">
              <DesignImage src="/images/design/ac82a0ee1eb2.png" alt="Smartwatch with a woven strap" className="absolute inset-0 size-full object-cover object-[50%_55%]" />
            </div>
          </div>
        </section>
        <section aria-labelledby={"categories-heading"} className={"flex flex-col gap-lg"}>
          <div className={"flex items-center justify-between gap-md"}>
            <h2 id={"categories-heading"} data-design-text-token={"headline-md"} className={"scroll-mt-36 font-headline text-headline-md text-on-surface lg:scroll-mt-24"}>
              {"Browse Categories"}
            </h2>
            <Link href={"/products"} aria-label="View all categories" className={"inline-flex shrink-0 items-center gap-xs whitespace-nowrap font-label text-label-lg text-on-primary-surface hover:underline"}>
              <span className="sm:hidden">View All</span>
              <span className="hidden sm:inline">
                {"View All Categories"}
              </span>
              <DesignIcon className={"w-4 h-4"} aria-hidden={"true"} name={"chevron-right"} />
            </Link>
          </div>
          <div className={"grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-md"}>
            <Button type={"button"} className={"category-chip h-auto min-h-24 w-full whitespace-normal px-3 py-3 rounded-md border border-primary bg-primary-surface text-center flex flex-col gap-2 transition-colors duration-state-change"} data-category={"all"} variant={"ghost"}>
              <span className={"size-10 shrink-0 rounded-lg bg-surface border border-primary-light text-primary-dark flex items-center justify-center"}>
                <DesignIcon className={"w-5 h-5"} aria-hidden={"true"} name={"layout-grid"} />
              </span>
              <span data-design-text-token={"label-lg"} className={"font-label text-label-lg text-on-surface"}>
                {"All Items"}
              </span>
            </Button>
            <Button type={"button"} className={"category-chip h-auto min-h-24 w-full whitespace-normal px-3 py-3 rounded-md border border-border bg-surface hover:border-primary text-center flex flex-col gap-2 transition-colors duration-state-change"} data-category={"electronics"} variant={"ghost"}>
              <span className={"size-10 shrink-0 rounded-lg bg-surface-container text-primary-dark flex items-center justify-center"}>
                <DesignIcon className={"w-5 h-5"} aria-hidden={"true"} name={"headphones"} />
              </span>
              <span data-design-text-token={"label-lg"} className={"font-label text-label-lg text-on-surface"}>
                {"Electronics"}
              </span>
            </Button>
            <Button type={"button"} className={"category-chip h-auto min-h-24 w-full whitespace-normal px-3 py-3 rounded-md border border-border bg-surface hover:border-primary text-center flex flex-col gap-2 transition-colors duration-state-change"} data-category={"home"} variant={"ghost"}>
              <span className={"size-10 shrink-0 rounded-lg bg-surface-container text-primary-dark flex items-center justify-center"}>
                <DesignIcon className={"w-5 h-5"} aria-hidden={"true"} name={"coffee"} />
              </span>
              <span data-design-text-token={"label-lg"} className={"font-label text-label-lg text-on-surface"}>
                {"Home & Living"}
              </span>
            </Button>
            <Button type={"button"} className={"category-chip h-auto min-h-24 w-full whitespace-normal px-3 py-3 rounded-md border border-border bg-surface hover:border-primary text-center flex flex-col gap-2 transition-colors duration-state-change"} data-category={"fashion"} variant={"ghost"}>
              <span className={"size-10 shrink-0 rounded-lg bg-surface-container text-primary-dark flex items-center justify-center"}>
                <DesignIcon className={"w-5 h-5"} aria-hidden={"true"} name={"footprints"} />
              </span>
              <span data-design-text-token={"label-lg"} className={"font-label text-label-lg text-on-surface"}>
                {"Fashion"}
              </span>
            </Button>
            <Button type={"button"} className={"category-chip h-auto min-h-24 w-full whitespace-normal px-3 py-3 rounded-md border border-border bg-surface hover:border-primary text-center flex flex-col gap-2 transition-colors duration-state-change"} data-category={"bags"} variant={"ghost"}>
              <span className={"size-10 shrink-0 rounded-lg bg-surface-container text-primary-dark flex items-center justify-center"}>
                <DesignIcon className={"w-5 h-5"} aria-hidden={"true"} name={"backpack"} />
              </span>
              <span data-design-text-token={"label-lg"} className={"font-label text-label-lg text-on-surface"}>
                {"Bags & Travel"}
              </span>
            </Button>
            <Button type={"button"} className={"category-chip h-auto min-h-24 w-full whitespace-normal px-3 py-3 rounded-md border border-border bg-surface hover:border-primary text-center flex flex-col gap-2 transition-colors duration-state-change"} data-category={"wearables"} variant={"ghost"}>
              <span className={"size-10 shrink-0 rounded-lg bg-surface-container text-primary-dark flex items-center justify-center"}>
                <DesignIcon className={"w-5 h-5"} aria-hidden={"true"} name={"watch"} />
              </span>
              <span data-design-text-token={"label-lg"} className={"font-label text-label-lg text-on-surface"}>
                {"Wearables"}
              </span>
            </Button>
          </div>
        </section>
        <section aria-labelledby={"recommended-heading"} className={"flex flex-col gap-lg"}>
          <div className={"flex items-center justify-between gap-md"}>
            <div>
              <h2 id={"recommended-heading"} data-design-text-token={"headline-md"} className={"font-headline text-headline-md text-on-surface"}>
                {"Recommended for You"}
              </h2>
              <p data-design-text-token={"body-md"} className={"font-body text-body-md text-text-secondary"}>
                {"Top-rated picks from BuyBuy Official Store"}
              </p>
            </div>
            <Link href={"/products/v60-dripper"} className={"inline-flex items-center gap-xs font-label text-label-lg text-on-primary-surface hover:underline"}>
              <span>
                {"See More"}
              </span>
              <DesignIcon className={"w-4 h-4"} aria-hidden={"true"} name={"chevron-right"} />
            </Link>
          </div>
          <div className={"grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 items-stretch"}>
            <Link href={"/products/v60-dripper"} data-component-id={"card-interactive"} data-component-type={"card"} data-component-variant={"interactive"} className={"group rounded-md border border-border bg-surface overflow-hidden flex flex-col h-full hover:border-primary transition-colors duration-state-change"}>
              <div className={"aspect-square bg-surface-container overflow-hidden"}>
                <DesignImage src={"/images/design/a313771c4523.png"} alt={"Studio ANC Wireless Headphones"} className={"w-full h-full object-cover"} />
              </div>
              <div className={"flex flex-1 flex-col gap-1 p-3 sm:p-4"}>
                <span data-design-text-token={"body-sm"} className={"text-body-sm text-text-secondary"}>
                  {"Electronics"}
                </span>
                <h3 data-design-text-token={"title-md"} className={"font-title text-title-md text-on-surface group-hover:text-primary-dark transition-colors duration-state-change"}>
                  {"Studio ANC Wireless Headphones"}
                </h3>
                <p data-design-text-token={"title-lg"} className={"font-title text-title-md sm:text-title-lg text-on-surface tabular-nums mt-auto pt-sm"}>
                  {"Rp 1.499.000"}
                </p>
                <div className={"flex items-center justify-between text-body-sm text-text-secondary pt-xs"}>
                  <span className={"inline-flex items-center gap-xs"}>
                    <DesignIcon className={"w-3.5 h-3.5 text-warning fill-warning"} aria-hidden={"true"} name={"star"} />
                    <span className={"tabular-nums"}>
                      {"4.9 · 218 sold"}
                    </span>
                  </span>
                  <span className={"text-on-success-surface font-label"}>
                    {"In Stock"}
                  </span>
                </div>
              </div>
            </Link>
            <Link href={"/products/v60-dripper"} data-component-id={"card-interactive"} data-component-type={"card"} data-component-variant={"interactive"} className={"group rounded-md border border-border bg-surface overflow-hidden flex flex-col h-full hover:border-primary transition-colors duration-state-change"}>
              <div className={"aspect-square bg-surface-container overflow-hidden"}>
                <DesignImage src="/images/customer/mechanical-keyboard.jpg" alt="Compact keyboard" className="size-full object-cover" />
              </div>
              <div className={"flex flex-1 flex-col gap-1 p-3 sm:p-4"}>
                <span data-design-text-token={"body-sm"} className={"text-body-sm text-text-secondary"}>
                  {"Electronics"}
                </span>
                <h3 data-design-text-token={"title-md"} className={"font-title text-title-md text-on-surface group-hover:text-primary-dark transition-colors duration-state-change"}>
                  {"Tactile 75% Mechanical Keyboard"}
                </h3>
                <p data-design-text-token={"title-lg"} className={"font-title text-title-md sm:text-title-lg text-on-surface tabular-nums mt-auto pt-sm"}>
                  {"Rp 1.250.000"}
                </p>
                <div className={"flex items-center justify-between text-body-sm text-text-secondary pt-xs"}>
                  <span className={"inline-flex items-center gap-xs"}>
                    <DesignIcon className={"w-3.5 h-3.5 text-warning fill-warning"} aria-hidden={"true"} name={"star"} />
                    <span className={"tabular-nums"}>
                      {"4.8 · 94 sold"}
                    </span>
                  </span>
                  <span className={"text-on-success-surface font-label"}>
                    {"In Stock"}
                  </span>
                </div>
              </div>
            </Link>
            <Link href={"/products/v60-dripper"} data-component-id={"card-interactive"} data-component-type={"card"} data-component-variant={"interactive"} className={"group rounded-md border border-border bg-surface overflow-hidden flex flex-col h-full hover:border-primary transition-colors duration-state-change"}>
              <div className={"aspect-square bg-surface-container overflow-hidden"}>
                <DesignImage src={"/images/design/790a4a2a9625.png"} alt={"Pour-Over Ceramic Dripper Set"} className={"w-full h-full object-cover"} />
              </div>
              <div className={"flex flex-1 flex-col gap-1 p-3 sm:p-4"}>
                <span data-design-text-token={"body-sm"} className={"text-body-sm text-text-secondary"}>
                  {"Home & Living"}
                </span>
                <h3 data-design-text-token={"title-md"} className={"font-title text-title-md text-on-surface group-hover:text-primary-dark transition-colors duration-state-change"}>
                  {"Pour-Over Ceramic Dripper V60 Set"}
                </h3>
                <p data-design-text-token={"title-lg"} className={"font-title text-title-md sm:text-title-lg text-on-surface tabular-nums mt-auto pt-sm"}>
                  {"Rp 285.000"}
                </p>
                <div className={"flex items-center justify-between text-body-sm text-text-secondary pt-xs"}>
                  <span className={"inline-flex items-center gap-xs"}>
                    <DesignIcon className={"w-3.5 h-3.5 text-warning fill-warning"} aria-hidden={"true"} name={"star"} />
                    <span className={"tabular-nums"}>
                      {"4.9 · 340 sold"}
                    </span>
                  </span>
                  <span className={"text-on-success-surface font-label"}>
                    {"In Stock"}
                  </span>
                </div>
              </div>
            </Link>
            <Link href={"/products/v60-dripper"} data-component-id={"card-interactive"} data-component-type={"card"} data-component-variant={"interactive"} className={"group rounded-md border border-border bg-surface overflow-hidden flex flex-col h-full hover:border-primary transition-colors duration-state-change"}>
              <div className={"aspect-square bg-surface-container overflow-hidden"}>
                <DesignImage src={"/images/customer/commuter-backpack.jpg"} alt={"Metro Waterproof Commuter Backpack"} className={"w-full h-full object-cover"} />
              </div>
              <div className={"flex flex-1 flex-col gap-1 p-3 sm:p-4"}>
                <span data-design-text-token={"body-sm"} className={"text-body-sm text-text-secondary"}>
                  {"Bags & Travel"}
                </span>
                <h3 data-design-text-token={"title-md"} className={"font-title text-title-md text-on-surface group-hover:text-primary-dark transition-colors duration-state-change"}>
                  {"Metro 20L Waterproof Commuter Pack"}
                </h3>
                <p data-design-text-token={"title-lg"} className={"font-title text-title-md sm:text-title-lg text-on-surface tabular-nums mt-auto pt-sm"}>
                  {"Rp 645.000"}
                </p>
                <div className={"flex items-center justify-between text-body-sm text-text-secondary pt-xs"}>
                  <span className={"inline-flex items-center gap-xs"}>
                    <DesignIcon className={"w-3.5 h-3.5 text-warning fill-warning"} aria-hidden={"true"} name={"star"} />
                    <span className={"tabular-nums"}>
                      {"4.7 · 165 sold"}
                    </span>
                  </span>
                  <span className={"text-on-success-surface font-label"}>
                    {"In Stock"}
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </section>
        <section aria-labelledby={"discovery-heading"} className={"flex flex-col gap-lg"}>
          <div className={"flex flex-wrap items-center justify-between gap-md border-b border-border pb-md"}>
            <h2 id={"discovery-heading"} data-design-text-token={"headline-md"} className={"font-headline text-headline-md text-on-surface"}>
              {"Store Discovery"}
            </h2>
            <div className={"flex max-w-full flex-wrap items-center gap-1"} role={"tablist"} aria-label={"Product discovery tabs"}>
              <Button type={"button"} role={"tab"} aria-selected={"true"} className={"discovery-tab h-10 rounded bg-primary-surface px-2.5 font-label text-label-md text-on-primary-surface sm:px-4 sm:text-label-lg"} data-tab={"latest"} variant={"ghost"}>
                {"Latest Products"}
              </Button>
              <Button type={"button"} role={"tab"} aria-selected={"false"} className={"discovery-tab h-10 rounded px-2.5 font-label text-label-md text-text-secondary hover:bg-surface-container sm:px-4 sm:text-label-lg"} data-tab={"popular"} variant={"ghost"}>
                {"Popular Products"}
              </Button>
            </div>
          </div>
          <div id={"tab-latest"} className={"grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 items-stretch"}>
            <Link href={"/products/v60-dripper"} className={"group rounded-md border border-border bg-surface overflow-hidden flex flex-col h-full hover:border-primary transition-colors duration-state-change"}>
              <div className={"aspect-square bg-surface-container overflow-hidden"}>
                <DesignImage src={"/images/design/ac82a0ee1eb2.png"} alt={"Pace S2 Aluminum Smartwatch"} className={"w-full h-full object-cover"} />
              </div>
              <div className={"flex flex-1 flex-col gap-1 p-3 sm:p-4"}>
                <span className={"text-body-sm text-text-secondary"}>
                  {"Wearables"}
                </span>
                <h3 className={"font-title text-title-md text-on-surface group-hover:text-primary-dark"}>
                  {"Pace S2 Aluminum Smartwatch"}
                </h3>
                <p className={"font-title text-title-md sm:text-title-lg text-on-surface tabular-nums mt-auto pt-sm"}>
                  {"Rp 1.890.000"}
                </p>
                <div className={"flex items-center justify-between text-body-sm text-text-secondary pt-xs"}>
                  <span className={"inline-flex items-center gap-xs"}>
                    <DesignIcon className={"w-3.5 h-3.5 text-warning fill-warning"} aria-hidden={"true"} name={"star"} />
                    {"4.8 · 52 sold"}
                  </span>
                  <span className={"text-on-success-surface font-label"}>
                    {"In Stock"}
                  </span>
                </div>
              </div>
            </Link>
            <Link href={"/products/v60-dripper"} className={"group rounded-md border border-border bg-surface overflow-hidden flex flex-col h-full hover:border-primary transition-colors duration-state-change"}>
              <div className={"aspect-square bg-surface-container overflow-hidden"}>
                <DesignImage src={"/images/customer/running-sneakers.jpg"} alt={"AeroCloud Daily Running Sneakers"} className={"w-full h-full object-cover"} />
              </div>
              <div className={"flex flex-1 flex-col gap-1 p-3 sm:p-4"}>
                <span className={"text-body-sm text-text-secondary"}>
                  {"Fashion"}
                </span>
                <h3 className={"font-title text-title-md text-on-surface group-hover:text-primary-dark"}>
                  {"AeroCloud Daily Running Sneakers"}
                </h3>
                <p className={"font-title text-title-md sm:text-title-lg text-on-surface tabular-nums mt-auto pt-sm"}>
                  {"Rp 799.000"}
                </p>
                <div className={"flex items-center justify-between text-body-sm text-text-secondary pt-xs"}>
                  <span className={"inline-flex items-center gap-xs"}>
                    <DesignIcon className={"w-3.5 h-3.5 text-warning fill-warning"} aria-hidden={"true"} name={"star"} />
                    {"4.9 · 119 sold"}
                  </span>
                  <span className={"text-on-success-surface font-label"}>
                    {"In Stock"}
                  </span>
                </div>
              </div>
            </Link>
            <Link href={"/products/v60-dripper"} className={"group rounded-md border border-border bg-surface overflow-hidden flex flex-col h-full hover:border-primary transition-colors duration-state-change"}>
              <div className={"aspect-square bg-surface-container overflow-hidden"}>
                <DesignImage src={"/images/customer/desk-lamp.jpg"} alt={"Lumen Bar Minimalist Desk Lamp"} className={"w-full h-full object-cover"} />
              </div>
              <div className={"flex flex-1 flex-col gap-1 p-3 sm:p-4"}>
                <span className={"text-body-sm text-text-secondary"}>
                  {"Home & Living"}
                </span>
                <h3 className={"font-title text-title-md text-on-surface group-hover:text-primary-dark"}>
                  {"Lumen Bar Architectural Desk Lamp"}
                </h3>
                <p className={"font-title text-title-md sm:text-title-lg text-on-surface tabular-nums mt-auto pt-sm"}>
                  {"Rp 420.000"}
                </p>
                <div className={"flex items-center justify-between text-body-sm text-text-secondary pt-xs"}>
                  <span className={"inline-flex items-center gap-xs"}>
                    <DesignIcon className={"w-3.5 h-3.5 text-warning fill-warning"} aria-hidden={"true"} name={"star"} />
                    {"4.8 · 76 sold"}
                  </span>
                  <span className={"text-on-success-surface font-label"}>
                    {"In Stock"}
                  </span>
                </div>
              </div>
            </Link>
            <Link href={"/products/v60-dripper"} className={"group rounded-md border border-border bg-surface overflow-hidden flex flex-col h-full hover:border-primary transition-colors duration-state-change"}>
              <div className={"aspect-square bg-surface-container overflow-hidden"}>
                <DesignImage src={"/images/customer/wireless-earbuds.jpg"} alt={"Sora Studio Lite Earphones"} className={"w-full h-full object-cover"} />
              </div>
              <div className={"flex flex-1 flex-col gap-1 p-3 sm:p-4"}>
                <span className={"text-body-sm text-text-secondary"}>
                  {"Electronics"}
                </span>
                <h3 className={"font-title text-title-md text-on-surface group-hover:text-primary-dark"}>
                  {"Sora Studio Reference Monitor"}
                </h3>
                <p className={"font-title text-title-md sm:text-title-lg text-on-surface tabular-nums mt-auto pt-sm"}>
                  {"Rp 1.150.000"}
                </p>
                <div className={"flex items-center justify-between text-body-sm text-text-secondary pt-xs"}>
                  <span className={"inline-flex items-center gap-xs"}>
                    <DesignIcon className={"w-3.5 h-3.5 text-warning fill-warning"} aria-hidden={"true"} name={"star"} />
                    {"4.9 · 84 sold"}
                  </span>
                  <span className={"text-on-success-surface font-label"}>
                    {"In Stock"}
                  </span>
                </div>
              </div>
            </Link>
          </div>
          <div id={"tab-popular"} hidden className={"grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 items-stretch"}>
            <Link href={"/products/v60-dripper"} className={"group rounded-md border border-border bg-surface overflow-hidden flex flex-col h-full hover:border-primary transition-colors duration-state-change"}>
              <div className={"aspect-square bg-surface-container overflow-hidden"}>
                <DesignImage src={"/images/design/790a4a2a9625.png"} alt={"Pour-Over Ceramic Dripper V60 Set"} className={"w-full h-full object-cover"} />
              </div>
              <div className={"flex flex-1 flex-col gap-1 p-3 sm:p-4"}>
                <span className={"text-body-sm text-text-secondary"}>
                  {"Home & Living"}
                </span>
                <h3 className={"font-title text-title-md text-on-surface group-hover:text-primary-dark"}>
                  {"Pour-Over Ceramic Dripper V60 Set"}
                </h3>
                <p className={"font-title text-title-md sm:text-title-lg text-on-surface tabular-nums mt-auto pt-sm"}>
                  {"Rp 285.000"}
                </p>
                <div className={"flex items-center justify-between text-body-sm text-text-secondary pt-xs"}>
                  <span className={"inline-flex items-center gap-xs"}>
                    <DesignIcon className={"w-3.5 h-3.5 text-warning fill-warning"} aria-hidden={"true"} name={"star"} />
                    {"4.9 · 340 sold"}
                  </span>
                  <span className={"text-on-success-surface font-label"}>
                    {"In Stock"}
                  </span>
                </div>
              </div>
            </Link>
            <Link href={"/products/v60-dripper"} className={"group rounded-md border border-border bg-surface overflow-hidden flex flex-col h-full hover:border-primary transition-colors duration-state-change"}>
              <div className={"aspect-square bg-surface-container overflow-hidden"}>
                <DesignImage src={"/images/customer/commuter-backpack.jpg"} alt={"Metro 20L Waterproof Commuter Pack"} className={"w-full h-full object-cover"} />
              </div>
              <div className={"flex flex-1 flex-col gap-1 p-3 sm:p-4"}>
                <span className={"text-body-sm text-text-secondary"}>
                  {"Bags & Travel"}
                </span>
                <h3 className={"font-title text-title-md text-on-surface group-hover:text-primary-dark"}>
                  {"Metro 20L Waterproof Commuter Pack"}
                </h3>
                <p className={"font-title text-title-md sm:text-title-lg text-on-surface tabular-nums mt-auto pt-sm"}>
                  {"Rp 645.000"}
                </p>
                <div className={"flex items-center justify-between text-body-sm text-text-secondary pt-xs"}>
                  <span className={"inline-flex items-center gap-xs"}>
                    <DesignIcon className={"w-3.5 h-3.5 text-warning fill-warning"} aria-hidden={"true"} name={"star"} />
                    {"4.7 · 165 sold"}
                  </span>
                  <span className={"text-on-success-surface font-label"}>
                    {"In Stock"}
                  </span>
                </div>
              </div>
            </Link>
            <Link href={"/products/v60-dripper"} className={"group rounded-md border border-border bg-surface overflow-hidden flex flex-col h-full hover:border-primary transition-colors duration-state-change"}>
              <div className={"aspect-square bg-surface-container overflow-hidden"}>
                <DesignImage src={"/images/customer/running-sneakers.jpg"} alt={"AeroCloud Daily Running Sneakers"} className={"w-full h-full object-cover"} />
              </div>
              <div className={"flex flex-1 flex-col gap-1 p-3 sm:p-4"}>
                <span className={"text-body-sm text-text-secondary"}>
                  {"Fashion"}
                </span>
                <h3 className={"font-title text-title-md text-on-surface group-hover:text-primary-dark"}>
                  {"AeroCloud Daily Running Sneakers"}
                </h3>
                <p className={"font-title text-title-md sm:text-title-lg text-on-surface tabular-nums mt-auto pt-sm"}>
                  {"Rp 799.000"}
                </p>
                <div className={"flex items-center justify-between text-body-sm text-text-secondary pt-xs"}>
                  <span className={"inline-flex items-center gap-xs"}>
                    <DesignIcon className={"w-3.5 h-3.5 text-warning fill-warning"} aria-hidden={"true"} name={"star"} />
                    {"4.9 · 119 sold"}
                  </span>
                  <span className={"text-on-success-surface font-label"}>
                    {"In Stock"}
                  </span>
                </div>
              </div>
            </Link>
            <Link href={"/products/v60-dripper"} className={"group rounded-md border border-border bg-surface overflow-hidden flex flex-col h-full hover:border-primary transition-colors duration-state-change"}>
              <div className={"aspect-square bg-surface-container overflow-hidden"}>
                <DesignImage src={"/images/customer/mechanical-keyboard.jpg"} alt={"Tactile 75% Mechanical Keyboard"} className={"w-full h-full object-cover"} />
              </div>
              <div className={"flex flex-1 flex-col gap-1 p-3 sm:p-4"}>
                <span className={"text-body-sm text-text-secondary"}>
                  {"Electronics"}
                </span>
                <h3 className={"font-title text-title-md text-on-surface group-hover:text-primary-dark"}>
                  {"Tactile 75% Mechanical Keyboard"}
                </h3>
                <p className={"font-title text-title-md sm:text-title-lg text-on-surface tabular-nums mt-auto pt-sm"}>
                  {"Rp 1.250.000"}
                </p>
                <div className={"flex items-center justify-between text-body-sm text-text-secondary pt-xs"}>
                  <span className={"inline-flex items-center gap-xs"}>
                    <DesignIcon className={"w-3.5 h-3.5 text-warning fill-warning"} aria-hidden={"true"} name={"star"} />
                    {"4.8 · 94 sold"}
                  </span>
                  <span className={"text-on-success-surface font-label"}>
                    {"In Stock"}
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </section>
      </main>
      <footer className={"bg-surface-container border-t border-border mt-auto"}>
        <div className={"max-w-[1280px] mx-auto px-lg lg:px-xl py-2xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-xl"}>
          <div className={"flex flex-col gap-md"}>
            <div className={"flex items-center gap-sm"}>
              <svg width={"28"} height={"28"} viewBox={"0 0 36 36"} fill={"none"} aria-hidden={"true"}>
                <rect width={"36"} height={"36"} rx={"10"} fill={"#F0F9FF"} />
                <path d={"M12 13V11C12 7.68629 14.6863 5 18 5C21.3137 5 24 7.68629 24 11V13"} stroke={"#0EA5E9"} strokeWidth={"2.2"} strokeLinecap={"round"} />
                <rect x={"8"} y={"12"} width={"20"} height={"18"} rx={"4"} fill={"#0EA5E9"} />
                <path d={"M15 16.5H18.5C19.8807 16.5 21 17.5074 21 18.75C21 19.65 20.41 20.42 19.55 20.76C20.58 21.08 21.3 21.95 21.3 23C21.3 24.3807 20.11 25.5 18.65 25.5H15V16.5Z"} stroke={"#FFFFFF"} strokeWidth={"1.8"} strokeLinejoin={"round"} />
                <path d={"M15 20.9H18.8"} stroke={"#FFFFFF"} strokeWidth={"1.8"} strokeLinecap={"round"} />
              </svg>
              <span className={"font-headline text-title-md text-on-surface"}>
                {"BuyBuy"}
              </span>
            </div>
            <p className={"text-body-sm text-text-secondary"}>
              {" A clean, modern single-store e-commerce destination for curated electronics, coffee gear, and everyday essentials. "}
            </p>
          </div>
          <div className={"flex flex-col gap-sm"}>
            <h3 className={"font-label text-label-md text-on-surface"}>
              {"Shop"}
            </h3>
            <Link href={"/products"} className={"text-body-sm text-text-secondary hover:text-on-surface"}>
              {"All Categories"}
            </Link>
            <Link href={"/products"} className={"text-body-sm text-text-secondary hover:text-on-surface"}>
              {"Recommended Picks"}
            </Link>
            <Link href={"/orders"} className={"text-body-sm text-text-secondary hover:text-on-surface"}>
              {"Order Tracking"}
            </Link>
          </div>
          <div className={"flex flex-col gap-sm"}>
            <h3 className={"font-label text-label-md text-on-surface"}>
              {"Customer Care"}
            </h3>
            <Link href={"/orders"} className={"text-body-sm text-text-secondary hover:text-on-surface"}>
              {"Track Orders"}
            </Link>
            <Link href={"/cart"} className={"text-body-sm text-text-secondary hover:text-on-surface"}>
              {"Shopping Cart"}
            </Link>
            <Link href={"/login"} className={"text-body-sm text-text-secondary hover:text-on-surface"}>
              {"Sign In"}
            </Link>
          </div>
          <div className={"flex flex-col gap-sm"}>
            <h3 className={"font-label text-label-md text-on-surface"}>
              {"Account"}
            </h3>
            <Link href={"/account/profile"} className={"text-body-sm text-text-secondary hover:text-on-surface"}>
              {"My Profile"}
            </Link>
            <Link href={"/account/addresses"} className={"text-body-sm text-text-secondary hover:text-on-surface"}>
              {"Saved Addresses"}
            </Link>
            <Link href={"/account/notifications"} className={"text-body-sm text-text-secondary hover:text-on-surface"}>
              {"Notifications"}
            </Link>
          </div>
        </div>
        <div className={"border-t border-border py-lg px-lg lg:px-xl"}>
          <div className={"max-w-[1280px] mx-auto flex flex-wrap items-center justify-between gap-md text-body-sm text-text-secondary"}>
            <span>
              {"© 2026 BuyBuy Store Indonesia. All rights reserved."}
            </span>
            <span>
              {"Currency: IDR (Rp)"}
            </span>
          </div>
        </div>
      </footer>
    </div>
  )
}
