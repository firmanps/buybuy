import { CustomerStorefrontHeader } from "@/components/layout/customer-storefront-header"
import { DesignIcon, DesignImage } from "@/components/design-image-and-icon"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Link from "next/link"

export function CustomerProductCatalogSearchView() {
  return (
    <div className={"bg-surface-container text-on-surface font-body antialiased min-h-dvh flex flex-col"}>

      <CustomerStorefrontHeader />
      <main className={"flex-1 max-w-[1280px] w-full mx-auto px-lg lg:px-xl py-xl flex flex-col gap-xl"}>
        <div className={"flex flex-wrap items-center justify-between gap-md"}>
          <div className={"flex flex-col gap-xs"}>
            <nav aria-label={"Breadcrumb"} className={"flex items-center gap-sm text-body-sm text-text-secondary"}>
              <Link href={"/"} className={"hover:text-on-surface"}>
                {"Home"}
              </Link>
              <DesignIcon className={"w-3.5 h-3.5"} aria-hidden={"true"} name={"chevron-right"} />
              <span className={"font-label text-on-surface"}>
                {"Catalog & Search"}
              </span>
            </nav>
            <h1 className={"font-headline text-headline-lg text-on-surface"}>
              {"Product Catalog"}
            </h1>
            <p id={"cat-result-count"} className={"text-body-md text-text-secondary"}>
              {"Showing 8 published products in BuyBuy Official Store"}
            </p>
          </div>
          <div className={"flex items-center gap-sm"}>
            <label htmlFor={"cat-sort"} className={"font-label text-label-md text-text-secondary"}>
              {"Sort by"}
            </label>
            <select id={"cat-sort"} className={"h-11 min-w-0 px-2 sm:px-md rounded border border-border bg-surface text-body-sm sm:text-body-md text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"}>
              <option value={"relevance"}>
                {"Relevance"}
              </option>
              <option value={"latest"}>
                {"Latest"}
              </option>
              <option value={"bestselling"}>
                {"Best-Selling"}
              </option>
              <option value={"price-asc"}>
                {"Lowest Price"}
              </option>
              <option value={"price-desc"}>
                {"Highest Price"}
              </option>
            </select>
          </div>
        </div>
        <div className={"flex flex-col lg:flex-row gap-xl items-start"}>
          <aside className={"w-full lg:w-64 shrink-0 rounded-md border border-border bg-surface p-4 sm:p-xl grid grid-cols-2 gap-3 lg:flex lg:flex-col lg:gap-5"}>
            <div className={"col-span-2 flex items-center justify-between"}>
              <h2 className={"font-title text-title-md text-on-surface flex items-center gap-xs"}>
                <DesignIcon className={"w-4 h-4 text-primary-dark"} aria-hidden={"true"} name={"sliders-horizontal"} />
                <span>
                  {"Filters"}
                </span>
              </h2>
              <Button type={"button"} id={"cat-reset"} className={"font-label text-label-sm text-primary-dark hover:underline"} variant={"ghost"}>
                {"Reset All"}
              </Button>
            </div>
            <div className={"flex flex-col gap-sm"}>
              <h3 className={"font-label text-label-md text-on-surface"}>
                {"Category"}
              </h3>
              <select id={"filter-category"} aria-label={"Filter by category"} className={"h-11 min-w-0 px-2 sm:px-md rounded border border-border bg-surface text-body-sm sm:text-body-md text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"}>
                <option value={"all"}>
                  {"All Categories"}
                </option>
                <option value={"Electronics"}>
                  {"Electronics"}
                </option>
                <option value={"Home & Living"}>
                  {"Home & Living"}
                </option>
                <option value={"Fashion"}>
                  {"Fashion"}
                </option>
                <option value={"Bags & Travel"}>
                  {"Bags & Travel"}
                </option>
                <option value={"Wearables"}>
                  {"Wearables"}
                </option>
              </select>
            </div>
            <div className={"col-span-2 row-start-3 flex min-w-0 flex-col gap-sm"}>
              <h3 className={"font-label text-label-md text-on-surface"}>
                {"Price Range (IDR)"}
              </h3>
              <div className={"grid grid-cols-2 gap-sm"}>
                <Input id={"filter-min"} type={"number"} placeholder={"Min Rp"} aria-label={"Minimum price"} className={"h-11 px-sm rounded border border-border bg-surface text-body-sm text-on-surface placeholder:text-text-secondary focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} />
                <Input id={"filter-max"} type={"number"} placeholder={"Max Rp"} aria-label={"Maximum price"} className={"h-11 px-sm rounded border border-border bg-surface text-body-sm text-on-surface placeholder:text-text-secondary focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} />
              </div>
            </div>
            <div className={"flex flex-col gap-sm"}>
              <h3 className={"font-label text-label-md text-on-surface"}>
                {"Minimum Rating"}
              </h3>
              <select id={"filter-rating"} aria-label={"Filter by minimum rating"} className={"h-11 min-w-0 px-2 sm:px-md rounded border border-border bg-surface text-body-sm sm:text-body-md text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"}>
                <option value={"0"}>
                  {"All Ratings"}
                </option>
                <option value={"4.8"}>
                  {"4.8 Stars & Up"}
                </option>
                <option value={"4.5"}>
                  {"4.5 Stars & Up"}
                </option>
              </select>
            </div>
          </aside>
          <div className={"flex-1 w-full flex flex-col gap-xl"}>
            <div id={"cat-grid"} className={"grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 items-stretch"}>
              <Link href={"/products/v60-dripper"} className={"cat-card group rounded-md border border-border bg-surface overflow-hidden flex flex-col h-full hover:border-primary"} data-cat={"Home & Living"} data-price={"285000"} data-rating={"4.9"} data-sold={"340"} data-name={"pour-over ceramic dripper v60 set"}>
                <div className={"aspect-square bg-surface-container overflow-hidden"}>
                  <DesignImage src={"/images/design/790a4a2a9625.png"} alt={"Pour-Over Ceramic Dripper V60 Set"} className={"w-full h-full object-cover"} />
                </div>
                <div className={"flex flex-1 flex-col gap-1 p-3 sm:p-4"}>
                  <span className={"text-body-sm text-text-secondary"}>
                    {"Home & Living"}
                  </span>
                  <h3 className={"font-title text-body-md text-on-surface group-hover:text-primary-dark sm:text-title-md"}>
                    {"Pour-Over Ceramic Dripper V60 Set"}
                  </h3>
                  <p className={"font-title text-title-md text-on-surface tabular-nums mt-auto pt-sm sm:text-title-lg"}>
                    {"Rp 285.000"}
                  </p>
                  <div className={"flex flex-wrap items-center justify-between gap-1 text-body-sm text-text-secondary pt-xs"}>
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
              <Link href={"/products/v60-dripper"} className={"cat-card group rounded-md border border-border bg-surface overflow-hidden flex flex-col h-full hover:border-primary"} data-cat={"Electronics"} data-price={"1499000"} data-rating={"4.9"} data-sold={"218"} data-name={"studio anc wireless headphones"}>
                <div className={"aspect-square bg-surface-container overflow-hidden"}>
                  <DesignImage src={"/images/design/a313771c4523.png"} alt={"Studio ANC Wireless Headphones"} className={"w-full h-full object-cover"} />
                </div>
                <div className={"flex flex-1 flex-col gap-1 p-3 sm:p-4"}>
                  <span className={"text-body-sm text-text-secondary"}>
                    {"Electronics"}
                  </span>
                  <h3 className={"font-title text-body-md text-on-surface group-hover:text-primary-dark sm:text-title-md"}>
                    {"Studio ANC Wireless Headphones"}
                  </h3>
                  <p className={"font-title text-title-md text-on-surface tabular-nums mt-auto pt-sm sm:text-title-lg"}>
                    {"Rp 1.499.000"}
                  </p>
                  <div className={"flex flex-wrap items-center justify-between gap-1 text-body-sm text-text-secondary pt-xs"}>
                    <span className={"inline-flex items-center gap-xs"}>
                      <DesignIcon className={"w-3.5 h-3.5 text-warning fill-warning"} aria-hidden={"true"} name={"star"} />
                      {"4.9 · 218 sold"}
                    </span>
                    <span className={"text-on-success-surface font-label"}>
                      {"In Stock"}
                    </span>
                  </div>
                </div>
              </Link>
              <Link href={"/products/v60-dripper"} className={"cat-card group rounded-md border border-border bg-surface overflow-hidden flex flex-col h-full hover:border-primary"} data-cat={"Electronics"} data-price={"1250000"} data-rating={"4.8"} data-sold={"94"} data-name={"tactile 75% mechanical keyboard"}>
                <div className={"aspect-square bg-surface-container overflow-hidden"}>
                  <DesignImage src={"/images/customer/mechanical-keyboard.jpg"} alt={"Tactile 75% Mechanical Keyboard"} className={"w-full h-full object-cover"} />
                </div>
                <div className={"flex flex-1 flex-col gap-1 p-3 sm:p-4"}>
                  <span className={"text-body-sm text-text-secondary"}>
                    {"Electronics"}
                  </span>
                  <h3 className={"font-title text-body-md text-on-surface group-hover:text-primary-dark sm:text-title-md"}>
                    {"Tactile 75% Mechanical Keyboard"}
                  </h3>
                  <p className={"font-title text-title-md text-on-surface tabular-nums mt-auto pt-sm sm:text-title-lg"}>
                    {"Rp 1.250.000"}
                  </p>
                  <div className={"flex flex-wrap items-center justify-between gap-1 text-body-sm text-text-secondary pt-xs"}>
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
              <Link href={"/products/v60-dripper"} className={"cat-card group rounded-md border border-border bg-surface overflow-hidden flex flex-col h-full hover:border-primary"} data-cat={"Bags & Travel"} data-price={"645000"} data-rating={"4.7"} data-sold={"165"} data-name={"metro 20l waterproof commuter pack"}>
                <div className={"aspect-square bg-surface-container overflow-hidden"}>
                  <DesignImage src={"/images/customer/commuter-backpack.jpg"} alt={"Metro 20L Waterproof Commuter Pack"} className={"w-full h-full object-cover"} />
                </div>
                <div className={"flex flex-1 flex-col gap-1 p-3 sm:p-4"}>
                  <span className={"text-body-sm text-text-secondary"}>
                    {"Bags & Travel"}
                  </span>
                  <h3 className={"font-title text-body-md text-on-surface group-hover:text-primary-dark sm:text-title-md"}>
                    {"Metro 20L Waterproof Commuter Pack"}
                  </h3>
                  <p className={"font-title text-title-md text-on-surface tabular-nums mt-auto pt-sm sm:text-title-lg"}>
                    {"Rp 645.000"}
                  </p>
                  <div className={"flex flex-wrap items-center justify-between gap-1 text-body-sm text-text-secondary pt-xs"}>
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
              <Link href={"/products/v60-dripper"} className={"cat-card group rounded-md border border-border bg-surface overflow-hidden flex flex-col h-full hover:border-primary"} data-cat={"Wearables"} data-price={"1890000"} data-rating={"4.8"} data-sold={"52"} data-name={"pace s2 aluminum smartwatch"}>
                <div className={"aspect-square bg-surface-container overflow-hidden"}>
                  <DesignImage src={"/images/design/ac82a0ee1eb2.png"} alt={"Pace S2 Aluminum Smartwatch"} className={"w-full h-full object-cover"} />
                </div>
                <div className={"flex flex-1 flex-col gap-1 p-3 sm:p-4"}>
                  <span className={"text-body-sm text-text-secondary"}>
                    {"Wearables"}
                  </span>
                  <h3 className={"font-title text-body-md text-on-surface group-hover:text-primary-dark sm:text-title-md"}>
                    {"Pace S2 Aluminum Smartwatch"}
                  </h3>
                  <p className={"font-title text-title-md text-on-surface tabular-nums mt-auto pt-sm sm:text-title-lg"}>
                    {"Rp 1.890.000"}
                  </p>
                  <div className={"flex flex-wrap items-center justify-between gap-1 text-body-sm text-text-secondary pt-xs"}>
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
              <Link href={"/products/v60-dripper"} className={"cat-card group rounded-md border border-border bg-surface overflow-hidden flex flex-col h-full hover:border-primary"} data-cat={"Fashion"} data-price={"799000"} data-rating={"4.9"} data-sold={"119"} data-name={"aerocloud daily running sneakers"}>
                <div className={"aspect-square bg-surface-container overflow-hidden"}>
                  <DesignImage src={"/images/customer/running-sneakers.jpg"} alt={"AeroCloud Daily Running Sneakers"} className={"w-full h-full object-cover"} />
                </div>
                <div className={"flex flex-1 flex-col gap-1 p-3 sm:p-4"}>
                  <span className={"text-body-sm text-text-secondary"}>
                    {"Fashion"}
                  </span>
                  <h3 className={"font-title text-body-md text-on-surface group-hover:text-primary-dark sm:text-title-md"}>
                    {"AeroCloud Daily Running Sneakers"}
                  </h3>
                  <p className={"font-title text-title-md text-on-surface tabular-nums mt-auto pt-sm sm:text-title-lg"}>
                    {"Rp 799.000"}
                  </p>
                  <div className={"flex flex-wrap items-center justify-between gap-1 text-body-sm text-text-secondary pt-xs"}>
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
              <Link href={"/products/v60-dripper"} className={"cat-card group rounded-md border border-border bg-surface overflow-hidden flex flex-col h-full hover:border-primary"} data-cat={"Home & Living"} data-price={"420000"} data-rating={"4.8"} data-sold={"76"} data-name={"lumen bar architectural desk lamp"}>
                <div className={"aspect-square bg-surface-container overflow-hidden"}>
                  <DesignImage src={"/images/customer/desk-lamp.jpg"} alt={"Lumen Bar Architectural Desk Lamp"} className={"w-full h-full object-cover"} />
                </div>
                <div className={"flex flex-1 flex-col gap-1 p-3 sm:p-4"}>
                  <span className={"text-body-sm text-text-secondary"}>
                    {"Home & Living"}
                  </span>
                  <h3 className={"font-title text-body-md text-on-surface group-hover:text-primary-dark sm:text-title-md"}>
                    {"Lumen Bar Architectural Desk Lamp"}
                  </h3>
                  <p className={"font-title text-title-md text-on-surface tabular-nums mt-auto pt-sm sm:text-title-lg"}>
                    {"Rp 420.000"}
                  </p>
                  <div className={"flex flex-wrap items-center justify-between gap-1 text-body-sm text-text-secondary pt-xs"}>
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
              <Link href={"/products/v60-dripper"} className={"cat-card group rounded-md border border-border bg-surface overflow-hidden flex flex-col h-full hover:border-primary"} data-cat={"Electronics"} data-price={"1150000"} data-rating={"4.9"} data-sold={"84"} data-name={"sora studio reference monitor headphones"}>
                <div className={"aspect-square bg-surface-container overflow-hidden"}>
                  <DesignImage src={"/images/customer/studio-monitor.jpg"} alt={"Sora Studio Reference Monitor"} className={"w-full h-full object-cover"} />
                </div>
                <div className={"flex flex-1 flex-col gap-1 p-3 sm:p-4"}>
                  <span className={"text-body-sm text-text-secondary"}>
                    {"Electronics"}
                  </span>
                  <h3 className={"font-title text-body-md text-on-surface group-hover:text-primary-dark sm:text-title-md"}>
                    {"Sora Studio Reference Monitor"}
                  </h3>
                  <p className={"font-title text-title-md text-on-surface tabular-nums mt-auto pt-sm sm:text-title-lg"}>
                    {"Rp 1.150.000"}
                  </p>
                  <div className={"flex flex-wrap items-center justify-between gap-1 text-body-sm text-text-secondary pt-xs"}>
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
            <div id={"cat-empty"} hidden className={"rounded-md border border-border bg-surface p-2xl text-center flex flex-col items-center gap-md"}>
              <span className={"w-12 h-12 rounded-full bg-primary-surface text-on-primary-surface flex items-center justify-center"}>
                <DesignIcon className={"w-6 h-6"} aria-hidden={"true"} name={"search-x"} />
              </span>
              <h2 className={"font-title text-title-lg text-on-surface"}>
                {"No matching products found"}
              </h2>
              <p className={"text-body-md text-text-secondary max-w-md"}>
                {"Try clearing some filters or searching for another keyword."}
              </p>
              <Button type={"button"} id={"cat-empty-reset"} className={"h-11 px-xl rounded bg-primary-dark text-white! hover:bg-primary-hover font-label text-label-lg"} variant={"ghost"}>
                {"Clear Filters"}
              </Button>
            </div>
            <div className={"flex items-center justify-between border-t border-border pt-lg"}>
              <span className={"text-body-sm text-text-secondary"}>
                {"Page 1 of 1"}
              </span>
              <div className={"flex items-center gap-xs"}>
                <Button type={"button"} disabled className={"h-9 px-md rounded border border-border bg-surface text-text-secondary opacity-50 font-label text-label-md"} variant={"ghost"}>
                  {"Previous"}
                </Button>
                <Button type={"button"} className={"h-9 px-md rounded bg-primary-dark text-white! font-label text-label-md"} variant={"ghost"}>
                  {"1"}
                </Button>
                <Button type={"button"} disabled className={"h-9 px-md rounded border border-border bg-surface text-text-secondary opacity-50 font-label text-label-md"} variant={"ghost"}>
                  {"Next"}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <footer className={"bg-surface border-t border-border mt-auto py-lg px-lg lg:px-xl"}>
        <div className={"max-w-[1280px] mx-auto flex flex-wrap items-center justify-between gap-md text-body-sm text-text-secondary"}>
          <span>
            {"© 2026 BuyBuy Store Indonesia. All rights reserved."}
          </span>
          <span>
            {"Currency: IDR (Rp)"}
          </span>
        </div>
      </footer>
    </div>
  )
}
