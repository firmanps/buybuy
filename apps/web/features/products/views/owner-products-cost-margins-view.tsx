import { DesignIcon, DesignImage } from "@/components/design-image-and-icon"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import Link from "next/link"

export function OwnerProductsCostMarginsView() {
  return (
    <div className={"bg-surface-container text-on-surface font-body antialiased min-h-dvh flex flex-col"}>

      <div className={"flex flex-1 min-h-dvh"} data-stitch-vh={"min-h-dvh===min-h-screen"}>
        <aside className={"hidden lg:flex w-64 bg-surface border-r border-border flex-col shrink-0 min-h-dvh"} data-stitch-vh={"min-h-dvh===min-h-screen"}>
          <div className={"h-16 px-lg border-b border-border flex items-center gap-sm"}>
            <svg width={"32"} height={"32"} viewBox={"0 0 36 36"} fill={"none"} aria-hidden={"true"}>
              <rect width={"36"} height={"36"} rx={"10"} fill={"#F0F9FF"} />
              <path d={"M12 13V11C12 7.68629 14.6863 5 18 5C21.3137 5 24 7.68629 24 11V13"} stroke={"#0EA5E9"} strokeWidth={"2.2"} strokeLinecap={"round"} />
              <rect x={"8"} y={"12"} width={"20"} height={"18"} rx={"4"} fill={"#0EA5E9"} />
              <path d={"M15 16.5H18.5C19.8807 16.5 21 17.5074 21 18.75C21 19.65 20.41 20.42 19.55 20.76C20.58 21.08 21.3 21.95 21.3 23C21.3 24.3807 20.11 25.5 18.65 25.5H15V16.5Z"} stroke={"#FFFFFF"} strokeWidth={"1.8"} strokeLinejoin={"round"} />
              <path d={"M15 20.9H18.8"} stroke={"#FFFFFF"} strokeWidth={"1.8"} strokeLinecap={"round"} />
            </svg>
            <div className={"flex flex-col"}>
              <span className={"font-headline text-title-md text-on-surface leading-tight"}>
                {"BuyBuy"}
              </span>
              <span className={"font-label text-label-sm text-text-secondary"}>
                {"Business Owner"}
              </span>
            </div>
          </div>
          <nav aria-label={"Owner navigation"} className={"p-md flex flex-col gap-xs flex-1"}>
            <Link href={"/owner"} className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"layout-dashboard"} />
              <span>
                {"Overview"}
              </span>
            </Link>
            <Link href={"/owner/sales"} className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"bar-chart-3"} />
              <span>
                {"Sales Analytics"}
              </span>
            </Link>
            <Link href={"/owner/financial-reports"} className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"file-spreadsheet"} />
              <span>
                {"Financial Reports"}
              </span>
            </Link>
            <Link href={"/owner/expenses"} className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"wallet"} />
              <span>
                {"Expenses"}
              </span>
            </Link>
            <Link href={"/owner/transactions"} className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"credit-card"} />
              <span>
                {"Transactions"}
              </span>
            </Link>
            <Link href={"/owner/inventory"} className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"boxes"} />
              <span>
                {"Inventory"}
              </span>
            </Link>
            <Link href={"/owner/products"} aria-current={"page"} className={"flex items-center gap-md h-11 px-md rounded bg-primary-surface text-on-primary-surface font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"package"} />
              <span>
                {"Products"}
              </span>
            </Link>
            <Link href={"/owner/categories"} className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"tags"} />
              <span>
                {"Categories"}
              </span>
            </Link>
            <Link href={"/owner/orders"} className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"shopping-bag"} />
              <span>
                {"Orders"}
              </span>
            </Link>
            <Link href={"/owner/accounts"} className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"users"} />
              <span>
                {"Admins & Users"}
              </span>
            </Link>
            <Link href={"/owner/audit-logs"} className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"shield-check"} />
              <span>
                {"Audit Logs"}
              </span>
            </Link>
            <Link href={"/owner/store-settings"} className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"settings"} />
              <span>
                {"Store Settings"}
              </span>
            </Link>
          </nav>
          <div className={"mt-auto p-md border-t border-border flex flex-col gap-xs"}>
            <Link href={"/"} className={"flex items-center justify-center gap-sm h-11 px-md rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4 text-primary-dark"} aria-hidden={"true"} name={"external-link"} />
              <span>
                {"View Storefront"}
              </span>
            </Link>
            <Link href={"/login"} className={"flex items-center justify-center gap-sm h-11 px-md rounded text-text-secondary hover:bg-error-surface hover:text-on-error-surface font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"log-out"} />
              <span>
                {"Logout"}
              </span>
            </Link>
          </div>
        </aside>
        <div className={"flex-1 flex flex-col min-w-0"}>
          <header className={"h-16 bg-surface border-b border-border px-xl flex items-center justify-between gap-lg"}>
            <nav aria-label={"Breadcrumb"} className={"flex items-center gap-sm text-body-md"}>
              <Link href={"/owner"} className={"text-text-secondary hover:text-on-surface"}>
                {"Owner"}
              </Link>
              <DesignIcon className={"w-4 h-4 text-text-secondary"} aria-hidden={"true"} name={"chevron-right"} />
              <span className={"font-label text-label-lg text-on-surface"}>
                {"Products & Cost Margins"}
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
            <div className={"flex flex-wrap items-center justify-between gap-md"}>
              <div>
                <h1 data-design-text-token={"headline-lg"} className={"font-headline text-headline-lg text-on-surface"}>
                  {"Products & Cost Margins"}
                </h1>
                <p className={"text-body-md text-text-secondary"}>
                  {"Monitor BuyBuy Official Store catalog pricing, purchase cost (COGS), and gross profit margins per SKU."}
                </p>
              </div>
              <Link href={"/owner/inventory"} className={"h-11 px-lg rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-lg inline-flex items-center gap-xs"}>
                <DesignIcon className={"w-4 h-4 text-primary-dark"} aria-hidden={"true"} name={"boxes"} />
                <span>
                  {"Inventory Valuation"}
                </span>
              </Link>
            </div>
            <div className={"flex flex-wrap items-center gap-xs border-b border-border pb-md"} role={"tablist"} aria-label={"Product status tabs"}>
              <Button type={"button"} role={"tab"} aria-selected={"true"} className={"prod-tab h-10 px-lg rounded font-label text-label-lg bg-primary-surface text-on-primary-surface"} data-status={"all"} variant={"ghost"}>
                {"All Products"}
              </Button>
              <Button type={"button"} role={"tab"} aria-selected={"false"} className={"prod-tab h-10 px-lg rounded font-label text-label-lg text-text-secondary hover:bg-surface"} data-status={"Active"} variant={"ghost"}>
                {"Active"}
              </Button>
              <Button type={"button"} role={"tab"} aria-selected={"false"} className={"prod-tab h-10 px-lg rounded font-label text-label-lg text-text-secondary hover:bg-surface"} data-status={"Draft"} variant={"ghost"}>
                {"Draft"}
              </Button>
              <Button type={"button"} role={"tab"} aria-selected={"false"} className={"prod-tab h-10 px-lg rounded font-label text-label-lg text-text-secondary hover:bg-surface"} data-status={"Inactive"} variant={"ghost"}>
                {"Inactive"}
              </Button>
            </div>
            <Card data-component-id={"table-interactive"} data-component-type={"table"} data-component-variant={"interactive"} className={"gap-0 py-0 rounded-md border border-border bg-surface overflow-hidden"}>
              <div className={"p-lg border-b border-border flex flex-wrap items-center justify-between gap-md"}>
                <div className={"relative flex items-center w-full sm:w-80"}>
                  <DesignIcon className={"w-4 h-4 text-text-secondary absolute left-md pointer-events-none"} aria-hidden={"true"} name={"search"} />
                  <Input id={"prod-search"} type={"search"} placeholder={"Search product or SKU..."} aria-label={"Search products"} className={"h-11 w-full pl-10 pr-md rounded border border-border bg-surface-container text-body-md text-on-surface placeholder:text-text-secondary focus:bg-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} />
                </div>
                <select id={"cat-filter"} aria-label={"Filter by category"} className={"h-11 px-md rounded border border-border bg-surface text-body-md text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"}>
                  <option value={"all"}>
                    {"All Categories"}
                  </option>
                  <option value={"Electronics"}>
                    {"Electronics"}
                  </option>
                  <option value={"Home & Living"}>
                    {"Home & Living"}
                  </option>
                  <option value={"Bags & Travel"}>
                    {"Bags & Travel"}
                  </option>
                  <option value={"Wearables"}>
                    {"Wearables"}
                  </option>
                </select>
              </div>
              <div className={"overflow-x-auto"}>
                <Table className={"w-full text-left border-collapse"}>
                  <TableHeader className={"bg-surface-container border-b border-border"}>
                    <TableRow>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Product"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"SKU"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Category"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Selling Price"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Purchase Cost"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Margin"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Stock"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Status"}
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody className={"divide-y divide-border"}>
                    <TableRow className={"prod-row hover:bg-surface-container transition-colors duration-state-change"} data-name={"Pour-Over Ceramic Dripper V60 Set"} data-sku={"KN-V60-01"} data-category={"Home & Living"} data-status={"Active"}>
                      <TableCell className={"px-lg py-md"}>
                        <div className={"flex items-center gap-md"}>
                          <DesignImage src={"https://lh3.googleusercontent.com/aida/ALJJyrAdCuRZKv_Tg46CGzDnGKze4KHofnaC2a4OydkoUneVSQudQ0lkm9xTb1iQWNFtrwaJhh9zNkn9Izj711Jh_4jc5xX4S_PV3jDFW0skFKlQTIc1kdYPJFtNlXHZakDLfaKfng6GxJUKDxlAaj3tfI-BxONyzR8_ZLaFoxyP0M59-4UUzvfkD3SsfUmCH5SaYKbIaxm94iDninVnTypneKpSmDoyauVu99Oh7zwgaNShpK89jdiI9EtfyjtO_Ijy"} alt={"Pour-Over Ceramic Dripper V60 Set"} className={"w-10 h-10 rounded object-cover border border-border shrink-0"} />
                          <span className={"font-label text-label-lg text-on-surface"}>
                            {"Pour-Over Ceramic Dripper V60 Set"}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className={"px-lg py-md font-mono text-mono-md text-text-secondary"}>
                        {"KN-V60-01"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-text-secondary"}>
                        {"Home & Living"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface tabular-nums"}>
                        {"Rp 285.000"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-text-secondary tabular-nums"}>
                        {"Rp 152.000"}
                      </TableCell>
                      <TableCell className={"px-lg py-md font-label text-label-md text-on-success-surface tabular-nums"}>
                        {"46.7%"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface tabular-nums"}>
                        {"42"}
                      </TableCell>
                      <TableCell className={"px-lg py-md"}>
                        <span className={"px-sm py-xs rounded-full bg-success-surface text-on-success-surface font-label text-label-sm"}>
                          {"Active"}
                        </span>
                      </TableCell>
                    </TableRow>
                    <TableRow className={"prod-row hover:bg-surface-container transition-colors duration-state-change"} data-name={"Tactile 75% Mechanical Keyboard"} data-sku={"MD-K2P-75"} data-category={"Electronics"} data-status={"Active"}>
                      <TableCell className={"px-lg py-md"}>
                        <div className={"flex items-center gap-md"}>
                          <DesignImage src={"https://lh3.googleusercontent.com/aida/ALJJyrB_GgeijQUj9le69yh1F0x0x4q7eMaD4AayBeqCk-2_IEm-YNPi9znNb5SbF0J56ef0z_GHclz7uOmynPfmscowu2Aiq-5LdY5YheIOebGFDyFApuySXnDWNDD04WNto9h3EsSk8AYEnbyt67Mt7kEm5Mwy9ZbtZFih17r9e1hKRZJlNUOWzTTnS_Ig6y5fWrETXFGrel9TdvKu3yWuWCr0Hwpislg25VH7lf9i6wowI98vRtkh"} alt={"Tactile 75% Mechanical Keyboard"} className={"w-10 h-10 rounded object-cover border border-border shrink-0"} />
                          <span className={"font-label text-label-lg text-on-surface"}>
                            {"Tactile 75% Mechanical Keyboard"}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className={"px-lg py-md font-mono text-mono-md text-text-secondary"}>
                        {"MD-K2P-75"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-text-secondary"}>
                        {"Electronics"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface tabular-nums"}>
                        {"Rp 1.250.000"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-text-secondary tabular-nums"}>
                        {"Rp 760.000"}
                      </TableCell>
                      <TableCell className={"px-lg py-md font-label text-label-md text-on-success-surface tabular-nums"}>
                        {"39.2%"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface tabular-nums"}>
                        {"15"}
                      </TableCell>
                      <TableCell className={"px-lg py-md"}>
                        <span className={"px-sm py-xs rounded-full bg-success-surface text-on-success-surface font-label text-label-sm"}>
                          {"Active"}
                        </span>
                      </TableCell>
                    </TableRow>
                    <TableRow className={"prod-row hover:bg-surface-container transition-colors duration-state-change"} data-name={"Studio ANC Wireless Headphones"} data-sku={"SA-ANC-01"} data-category={"Electronics"} data-status={"Active"}>
                      <TableCell className={"px-lg py-md"}>
                        <div className={"flex items-center gap-md"}>
                          <DesignImage src={"https://lh3.googleusercontent.com/aida/ALJJyrAkjqcNc2NUa8uBedemTVILjGLt46JHvMVGtFTW9jYyrTQDalf2jn37N76_v5q4o6PB843yuGTtPLbWlaZ7KfzflCE3HWRizsEyb2bRP7knZfvPWyXYV-TfhXKvQuugvHZuAsDqWH662iam0TxYv5AogDQe9C3pQ5DwugP3JN_E0-thhULewWUrxBRkXmQrFfQL9se0n3_pvcTU4CKZJ5lV5MJy-9Zut-ebSrJ4IS6da67GiOwmG6XM8w"} alt={"Studio ANC Wireless Headphones"} className={"w-10 h-10 rounded object-cover border border-border shrink-0"} />
                          <span className={"font-label text-label-lg text-on-surface"}>
                            {"Studio ANC Wireless Headphones"}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className={"px-lg py-md font-mono text-mono-md text-text-secondary"}>
                        {"SA-ANC-01"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-text-secondary"}>
                        {"Electronics"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface tabular-nums"}>
                        {"Rp 1.499.000"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-text-secondary tabular-nums"}>
                        {"Rp 890.000"}
                      </TableCell>
                      <TableCell className={"px-lg py-md font-label text-label-md text-on-success-surface tabular-nums"}>
                        {"40.6%"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface tabular-nums"}>
                        {"28"}
                      </TableCell>
                      <TableCell className={"px-lg py-md"}>
                        <span className={"px-sm py-xs rounded-full bg-success-surface text-on-success-surface font-label text-label-sm"}>
                          {"Active"}
                        </span>
                      </TableCell>
                    </TableRow>
                    <TableRow className={"prod-row hover:bg-surface-container transition-colors duration-state-change"} data-name={"Pace S2 Aluminum Smartwatch"} data-sku={"GW-PS2-09"} data-category={"Wearables"} data-status={"Draft"}>
                      <TableCell className={"px-lg py-md"}>
                        <div className={"flex items-center gap-md"}>
                          <DesignImage src={"/images/design/ac82a0ee1eb2.png"} alt={"Pace S2 Aluminum Smartwatch"} className={"w-10 h-10 rounded object-cover border border-border shrink-0"} />
                          <span className={"font-label text-label-lg text-on-surface"}>
                            {"Pace S2 Aluminum Smartwatch"}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className={"px-lg py-md font-mono text-mono-md text-text-secondary"}>
                        {"GW-PS2-09"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-text-secondary"}>
                        {"Wearables"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface tabular-nums"}>
                        {"Rp 1.890.000"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-text-secondary tabular-nums"}>
                        {"Rp 1.180.000"}
                      </TableCell>
                      <TableCell className={"px-lg py-md font-label text-label-md text-on-success-surface tabular-nums"}>
                        {"37.6%"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface tabular-nums"}>
                        {"12"}
                      </TableCell>
                      <TableCell className={"px-lg py-md"}>
                        <span className={"px-sm py-xs rounded-full bg-warning-surface text-on-warning-surface font-label text-label-sm"}>
                          {"Draft"}
                        </span>
                      </TableCell>
                    </TableRow>
                    <TableRow className={"prod-row hover:bg-surface-container transition-colors duration-state-change"} data-name={"Metro 20L Waterproof Commuter Pack"} data-sku={"AC-M20-02"} data-category={"Bags & Travel"} data-status={"Inactive"}>
                      <TableCell className={"px-lg py-md"}>
                        <div className={"flex items-center gap-md"}>
                          <DesignImage src={"https://lh3.googleusercontent.com/aida/ALJJyrA1zsyDM8onebRYDEzzsMfXzYRODsZz-Lf47BL6ydeWQb7yfB5JjoEyE-uhdYWfIT6KxEGEE-8Y5Lko_K3YoAWEBwhDkXllTLNq725sYwe4slJeGFX6AQBcVUX-fl6-BTr4If-fcxwhUyjqJLCQAJanECCeedXlbsgjpyHeqYXUIahAp03T8n6nlQUcKbaKx1Do_g5xE0e0Uluos8-5fKpBCPPhkYHFxgUMQHrxveuSXnEibJKt"} alt={"Metro 20L Waterproof Commuter Pack"} className={"w-10 h-10 rounded object-cover border border-border shrink-0"} />
                          <span className={"font-label text-label-lg text-on-surface"}>
                            {"Metro 20L Waterproof Commuter Pack"}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className={"px-lg py-md font-mono text-mono-md text-text-secondary"}>
                        {"AC-M20-02"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-text-secondary"}>
                        {"Bags & Travel"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface tabular-nums"}>
                        {"Rp 645.000"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-text-secondary tabular-nums"}>
                        {"Rp 370.000"}
                      </TableCell>
                      <TableCell className={"px-lg py-md font-label text-label-md text-on-success-surface tabular-nums"}>
                        {"42.6%"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface tabular-nums"}>
                        {"9"}
                      </TableCell>
                      <TableCell className={"px-lg py-md"}>
                        <span className={"px-sm py-xs rounded-full bg-surface-container border border-border text-text-secondary font-label text-label-sm"}>
                          {"Inactive"}
                        </span>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
              <div className={"px-lg py-md border-t border-border flex flex-wrap items-center justify-between gap-md"}>
                <span className={"text-body-sm text-text-secondary tabular-nums"}>
                  {"Showing 1–5 of 48 store products"}
                </span>
                <div className={"flex items-center gap-xs"}>
                  <Button type={"button"} disabled className={"h-9 px-md rounded border border-border text-label-md font-label text-text-secondary opacity-50"} variant={"ghost"}>
                    {"Previous"}
                  </Button>
                  <Button type={"button"} className={"h-9 px-md rounded bg-primary-dark text-on-primary-dark text-label-md font-label"} variant={"ghost"}>
                    {"1"}
                  </Button>
                  <Button type={"button"} className={"h-9 px-md rounded border border-border text-label-md font-label text-on-surface hover:bg-surface-container"} variant={"ghost"}>
                    {"2"}
                  </Button>
                  <Button type={"button"} className={"h-9 px-md rounded border border-border text-label-md font-label text-on-surface hover:bg-surface-container"} variant={"ghost"}>
                    {"Next"}
                  </Button>
                </div>
              </div>
            </Card>
          </main>
        </div>
      </div>
    </div>
  )
}
