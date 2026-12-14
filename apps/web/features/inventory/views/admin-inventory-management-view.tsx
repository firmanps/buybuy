import { DesignIcon, DesignImage } from "@/components/design-image-and-icon"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import Link from "next/link"

export function AdminInventoryManagementView() {
  return (
    <div className={"bg-surface-container text-on-surface font-body antialiased min-h-dvh flex flex-col"}>

      <div className={"flex flex-1 min-h-dvh"} data-stitch-vh={"min-h-dvh===min-h-screen"}>
        <aside className={"hidden lg:flex w-64 bg-surface border-r border-border flex-col shrink-0 min-h-dvh"} data-stitch-vh={"min-h-dvh===min-h-screen"}>
          <div className={"h-16 px-lg border-b border-border flex items-center justify-between"}>
            <Link href={"/admin"} className={"flex items-center gap-sm"}>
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
                  {"Store Admin"}
                </span>
              </div>
            </Link>
          </div>
          <nav aria-label={"Store Admin navigation"} className={"p-md flex flex-col gap-xs flex-1"}>
            <Link href={"/admin"} className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"layout-dashboard"} />
              <span>
                {"Overview"}
              </span>
            </Link>
            <Link href={"/admin/products"} className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"package"} />
              <span>
                {"Products"}
              </span>
            </Link>
            <Link href={"/admin/categories"} className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"tags"} />
              <span>
                {"Categories"}
              </span>
            </Link>
            <Link href={"/admin/inventory"} aria-current={"page"} className={"flex items-center gap-md h-11 px-md rounded bg-primary-surface text-on-primary-surface font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"boxes"} />
              <span>
                {"Inventory"}
              </span>
            </Link>
            <Link href={"/admin/orders"} className={"flex items-center justify-between h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"}>
              <span className={"flex items-center gap-md"}>
                <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"shopping-bag"} />
                <span>
                  {"Orders"}
                </span>
              </span>
              <span className={"px-sm py-0.5 rounded-full bg-primary-surface text-on-primary-surface text-label-sm tabular-nums"}>
                {"6"}
              </span>
            </Link>
            <Link href={"/admin/shipments"} className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"truck"} />
              <span>
                {"Shipments"}
              </span>
            </Link>
            <Link href={"/admin/transactions"} className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"receipt"} />
              <span>
                {"Transactions"}
              </span>
            </Link>
            <Link href={"/admin/customers"} className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"users"} />
              <span>
                {"Customers"}
              </span>
            </Link>
            <Link href={"/admin/reviews"} className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"star"} />
              <span>
                {"Reviews"}
              </span>
            </Link>
            <Link href={"/admin/profile"} className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"settings"} />
              <span>
                {"Settings"}
              </span>
            </Link>
          </nav>
          <div className={"p-md border-t border-border flex flex-col gap-sm"}>
            <Link href={"/"} className={"inline-flex items-center justify-center gap-sm h-11 px-md rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4 text-primary-dark"} aria-hidden={"true"} name={"external-link"} />
              <span>
                {"View Storefront"}
              </span>
            </Link>
            <Link href={"/login"} className={"inline-flex items-center justify-center gap-sm h-11 px-md rounded text-on-error-surface hover:bg-error-surface font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4"} aria-hidden={"true"} name={"log-out"} />
              <span>
                {"Logout"}
              </span>
            </Link>
          </div>
        </aside>
        <div className={"flex-1 flex flex-col min-w-0"}>
          <header className={"h-16 bg-surface border-b border-border px-xl flex items-center justify-between gap-lg"}>
            <nav aria-label={"Breadcrumb"} className={"flex items-center gap-sm text-body-md"}>
              <Link href={"/admin"} className={"text-text-secondary hover:text-on-surface"}>
                {"Store Admin"}
              </Link>
              <DesignIcon className={"w-4 h-4 text-text-secondary"} aria-hidden={"true"} name={"chevron-right"} />
              <span className={"font-label text-label-lg text-on-surface"}>
                {"Inventory"}
              </span>
            </nav>
            <div className={"flex items-center gap-sm"}>
              <Link href={"/admin/notifications"} aria-label={"Notifications"} className={"relative inline-flex items-center justify-center w-11 h-11 rounded border border-border bg-surface text-on-surface hover:bg-surface-container"}>
                <DesignIcon className={"w-5 h-5"} aria-hidden={"true"} name={"bell"} />
                <span className={"absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-primary"} />
              </Link>
              <Link href={"/admin/profile"} className={"flex items-center gap-sm pl-sm"}>
                <div className={"w-9 h-9 rounded-full bg-primary-surface text-on-primary-surface font-label text-label-md flex items-center justify-center"}>
                  {"BS"}
                </div>
                <div className={"hidden sm:flex flex-col"}>
                  <span className={"font-label text-label-md text-on-surface leading-tight"}>
                    {"Budi Santoso"}
                  </span>
                  <span className={"font-body text-body-sm text-text-secondary"}>
                    {"Store Admin"}
                  </span>
                </div>
              </Link>
            </div>
          </header>
          <main className={"flex-1 p-xl lg:p-2xl flex flex-col gap-xl"}>
            <div className={"flex flex-wrap items-center justify-between gap-md"}>
              <div>
                <h1 className={"font-headline text-headline-lg text-on-surface"}>
                  {"Inventory Operations"}
                </h1>
                <p className={"text-body-md text-text-secondary"}>
                  {"Track available, reserved, and total stock quantities across the store catalog. (Purchase cost and valuation are restricted to Business Owner.)"}
                </p>
              </div>
              <Link href={"/admin/products"} className={"inline-flex items-center justify-center gap-sm h-11 px-lg rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-lg"}>
                <DesignIcon className={"w-4 h-4 text-primary-dark"} aria-hidden={"true"} name={"package"} />
                <span>
                  {"Manage Products"}
                </span>
              </Link>
            </div>
            <section aria-label={"Inventory summary"} className={"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-lg"}>
              <article className={"p-lg rounded-md border border-border bg-surface flex flex-col gap-xs"}>
                <span className={"font-label text-label-md text-text-secondary"}>
                  {"Total Stock"}
                </span>
                <p id={"kpi-total-stock"} className={"font-headline text-headline-lg text-on-surface tabular-nums"}>
                  {"126"}
                </p>
                <span className={"text-body-sm text-text-secondary"}>
                  {"Available + Reserved"}
                </span>
              </article>
              <article className={"p-lg rounded-md border border-border bg-surface flex flex-col gap-xs"}>
                <span className={"font-label text-label-md text-text-secondary"}>
                  {"Available Stock"}
                </span>
                <p id={"kpi-available-stock"} className={"font-headline text-headline-lg text-on-success-surface tabular-nums"}>
                  {"113"}
                </p>
                <span className={"text-body-sm text-text-secondary"}>
                  {"Ready for new orders"}
                </span>
              </article>
              <article className={"p-lg rounded-md border border-border bg-surface flex flex-col gap-xs"}>
                <span className={"font-label text-label-md text-text-secondary"}>
                  {"Reserved Stock"}
                </span>
                <p id={"kpi-reserved-stock"} className={"font-headline text-headline-lg text-on-primary-surface tabular-nums"}>
                  {"13"}
                </p>
                <span className={"text-body-sm text-text-secondary"}>
                  {"Held by unpaid/active orders"}
                </span>
              </article>
              <article className={"p-lg rounded-md border border-border bg-surface flex flex-col gap-xs"}>
                <span className={"font-label text-label-md text-text-secondary"}>
                  {"Low-Stock Products"}
                </span>
                <p id={"kpi-low-stock"} className={"font-headline text-headline-lg text-on-warning-surface tabular-nums"}>
                  {"2"}
                </p>
                <span className={"text-body-sm text-text-secondary"}>
                  {"Available ≤ 10 units"}
                </span>
              </article>
              <article className={"p-lg rounded-md border border-border bg-surface flex flex-col gap-xs"}>
                <span className={"font-label text-label-md text-text-secondary"}>
                  {"Out-of-Stock"}
                </span>
                <p id={"kpi-out-stock"} className={"font-headline text-headline-lg text-on-error-surface tabular-nums"}>
                  {"1"}
                </p>
                <span className={"text-body-sm text-text-secondary"}>
                  {"0 units available"}
                </span>
              </article>
            </section>
            <Card className={"gap-0 py-0 rounded-md border border-border bg-surface overflow-hidden"}>
              <div className={"p-lg border-b border-border flex flex-wrap items-center justify-between gap-md"}>
                <div className={"relative flex items-center w-full sm:w-80"}>
                  <DesignIcon className={"w-4 h-4 text-text-secondary absolute left-md pointer-events-none"} aria-hidden={"true"} name={"search"} />
                  <Input id={"inv-search"} type={"search"} placeholder={"Search SKU or product name..."} aria-label={"Search inventory"} className={"h-11 w-full pl-10 pr-md rounded border border-border bg-surface-container text-body-md text-on-surface placeholder:text-text-secondary focus:bg-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} />
                </div>
                <div className={"flex flex-wrap items-center gap-sm"}>
                  <select id={"inv-filter"} aria-label={"Filter by stock status"} className={"h-11 px-md rounded border border-border bg-surface text-body-md text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"}>
                    <option value={"all"}>
                      {"All Stock Levels"}
                    </option>
                    <option value={"In Stock"}>
                      {"In Stock"}
                    </option>
                    <option value={"Low Stock"}>
                      {"Low Stock"}
                    </option>
                    <option value={"Out of Stock"}>
                      {"Out of Stock"}
                    </option>
                  </select>
                </div>
              </div>
              <div className={"overflow-x-auto"}>
                <Table className={"w-full text-left border-collapse"}>
                  <TableHeader className={"bg-surface-container border-b border-border"}>
                    <TableRow>
                      <TableHead scope={"col"} className={"py-md px-lg font-label text-label-md text-text-secondary"}>
                        {"SKU"}
                      </TableHead>
                      <TableHead scope={"col"} className={"py-md px-lg font-label text-label-md text-text-secondary"}>
                        {"Product"}
                      </TableHead>
                      <TableHead scope={"col"} className={"py-md px-lg font-label text-label-md text-text-secondary"}>
                        {"Available"}
                      </TableHead>
                      <TableHead scope={"col"} className={"py-md px-lg font-label text-label-md text-text-secondary"}>
                        {"Reserved"}
                      </TableHead>
                      <TableHead scope={"col"} className={"py-md px-lg font-label text-label-md text-text-secondary"}>
                        {"Total Stock"}
                      </TableHead>
                      <TableHead scope={"col"} className={"py-md px-lg font-label text-label-md text-text-secondary"}>
                        {"Status"}
                      </TableHead>
                      <TableHead scope={"col"} className={"py-md px-lg font-label text-label-md text-text-secondary text-right"}>
                        {"Action"}
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody id={"inv-tbody"} className={"divide-y divide-border text-body-md"}>
                    <TableRow className={"inv-row hover:bg-surface-container/40"} data-sku={"KN-DRP-001"} data-name={"V60 Ceramic Coffee Dripper 02"} data-available={"42"} data-reserved={"5"} data-status={"In Stock"}>
                      <TableCell className={"py-md px-lg font-mono text-label-md text-on-surface"}>
                        {"KN-DRP-001"}
                      </TableCell>
                      <TableCell className={"py-md px-lg"}>
                        <div className={"flex items-center gap-md"}>
                          <DesignImage src={"https://lh3.googleusercontent.com/aida/ALJJyrAdCuRZKv_Tg46CGzDnGKze4KHofnaC2a4OydkoUneVSQudQ0lkm9xTb1iQWNFtrwaJhh9zNkn9Izj711Jh_4jc5xX4S_PV3jDFW0skFKlQTIc1kdYPJFtNlXHZakDLfaKfng6GxJUKDxlAaj3tfI-BxONyzR8_ZLaFoxyP0M59-4UUzvfkD3SsfUmCH5SaYKbIaxm94iDninVnTypneKpSmDoyauVu99Oh7zwgaNShpK89jdiI9EtfyjtO_Ijy"} alt={"V60 Ceramic Coffee Dripper 02"} className={"w-10 h-10 rounded object-cover border border-border shrink-0"} />
                          <span className={"font-label text-label-lg text-on-surface"}>
                            {"V60 Ceramic Coffee Dripper 02"}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className={"py-md px-lg font-label text-label-lg text-on-surface tabular-nums col-avail"}>
                        {"42"}
                      </TableCell>
                      <TableCell className={"py-md px-lg text-text-secondary tabular-nums col-res"}>
                        {"5"}
                      </TableCell>
                      <TableCell className={"py-md px-lg font-label text-label-lg text-on-surface tabular-nums col-total"}>
                        {"47"}
                      </TableCell>
                      <TableCell className={"py-md px-lg col-badge"}>
                        <span className={"px-sm py-xs rounded-full bg-success-surface text-on-success-surface font-label text-label-sm"}>
                          {"In Stock"}
                        </span>
                      </TableCell>
                      <TableCell className={"py-md px-lg text-right"}>
                        <Button type={"button"} className={"btn-adjust inline-flex items-center gap-xs h-9 px-md rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-md"} variant={"ghost"}>
                          <DesignIcon className={"w-3.5 h-3.5 text-primary-dark"} aria-hidden={"true"} name={"sliders-horizontal"} />
                          <span>
                            {"Adjust Stock"}
                          </span>
                        </Button>
                      </TableCell>
                    </TableRow>
                    <TableRow className={"inv-row hover:bg-surface-container/40"} data-sku={"KN-SCL-003"} data-name={"Precision Pour-Over Coffee Scale"} data-available={"60"} data-reserved={"4"} data-status={"In Stock"}>
                      <TableCell className={"py-md px-lg font-mono text-label-md text-on-surface"}>
                        {"KN-SCL-003"}
                      </TableCell>
                      <TableCell className={"py-md px-lg"}>
                        <div className={"flex items-center gap-md"}>
                          <DesignImage src={"/images/design/ac82a0ee1eb2.png"} alt={"Precision Pour-Over Coffee Scale"} className={"w-10 h-10 rounded object-cover border border-border shrink-0"} />
                          <span className={"font-label text-label-lg text-on-surface"}>
                            {"Precision Pour-Over Coffee Scale"}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className={"py-md px-lg font-label text-label-lg text-on-surface tabular-nums col-avail"}>
                        {"60"}
                      </TableCell>
                      <TableCell className={"py-md px-lg text-text-secondary tabular-nums col-res"}>
                        {"4"}
                      </TableCell>
                      <TableCell className={"py-md px-lg font-label text-label-lg text-on-surface tabular-nums col-total"}>
                        {"64"}
                      </TableCell>
                      <TableCell className={"py-md px-lg col-badge"}>
                        <span className={"px-sm py-xs rounded-full bg-success-surface text-on-success-surface font-label text-label-sm"}>
                          {"In Stock"}
                        </span>
                      </TableCell>
                      <TableCell className={"py-md px-lg text-right"}>
                        <Button type={"button"} className={"btn-adjust inline-flex items-center gap-xs h-9 px-md rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-md"} variant={"ghost"}>
                          <DesignIcon className={"w-3.5 h-3.5 text-primary-dark"} aria-hidden={"true"} name={"sliders-horizontal"} />
                          <span>
                            {"Adjust Stock"}
                          </span>
                        </Button>
                      </TableCell>
                    </TableRow>
                    <TableRow className={"inv-row hover:bg-surface-container/40"} data-sku={"KN-KTL-005"} data-name={"Gooseneck Electric Kettle 800ml"} data-available={"7"} data-reserved={"3"} data-status={"Low Stock"}>
                      <TableCell className={"py-md px-lg font-mono text-label-md text-on-surface"}>
                        {"KN-KTL-005"}
                      </TableCell>
                      <TableCell className={"py-md px-lg"}>
                        <div className={"flex items-center gap-md"}>
                          <DesignImage src={"https://lh3.googleusercontent.com/aida/ALJJyrCLP5zC4X12J5z1s_H-Cx1RI118_CUZfhnx6nKsMdrzpPy6A8P4cdaRNax-OhokEnUuelVoH1yOhAWFtdRS088xohyMdzf40nFBDKez7Mu7WoXXY6QaYcGrMdE6lSHwl1ZDtsa0rtlGLrZwMNh-pFOH7yso_YCwT5Vz4PWUunNyFzO45uBzLP4pLoDuhKWlN-ns-gXxhKKtrEQvhg0rOmdUdTkHqILav3mPT4yP6sCtZgaDTyl1Tpo"} alt={"Gooseneck Electric Kettle 800ml"} className={"w-10 h-10 rounded object-cover border border-border shrink-0"} />
                          <span className={"font-label text-label-lg text-on-surface"}>
                            {"Gooseneck Electric Kettle 800ml"}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className={"py-md px-lg font-label text-label-lg text-on-warning-surface tabular-nums col-avail"}>
                        {"7"}
                      </TableCell>
                      <TableCell className={"py-md px-lg text-text-secondary tabular-nums col-res"}>
                        {"3"}
                      </TableCell>
                      <TableCell className={"py-md px-lg font-label text-label-lg text-on-surface tabular-nums col-total"}>
                        {"10"}
                      </TableCell>
                      <TableCell className={"py-md px-lg col-badge"}>
                        <span className={"px-sm py-xs rounded-full bg-warning-surface text-on-warning-surface font-label text-label-sm"}>
                          {"Low Stock"}
                        </span>
                      </TableCell>
                      <TableCell className={"py-md px-lg text-right"}>
                        <Button type={"button"} className={"btn-adjust inline-flex items-center gap-xs h-9 px-md rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-md"} variant={"ghost"}>
                          <DesignIcon className={"w-3.5 h-3.5 text-primary-dark"} aria-hidden={"true"} name={"sliders-horizontal"} />
                          <span>
                            {"Adjust Stock"}
                          </span>
                        </Button>
                      </TableCell>
                    </TableRow>
                    <TableRow className={"inv-row hover:bg-surface-container/40"} data-sku={"KN-BND-009"} data-name={"Toraja Sapan Specialty Beans 250g"} data-available={"4"} data-reserved={"1"} data-status={"Low Stock"}>
                      <TableCell className={"py-md px-lg font-mono text-label-md text-on-surface"}>
                        {"KN-BND-009"}
                      </TableCell>
                      <TableCell className={"py-md px-lg"}>
                        <div className={"flex items-center gap-md"}>
                          <DesignImage src={"https://lh3.googleusercontent.com/aida/ALJJyrA1zsyDM8onebRYDEzzsMfXzYRODsZz-Lf47BL6ydeWQb7yfB5JjoEyE-uhdYWfIT6KxEGEE-8Y5Lko_K3YoAWEBwhDkXllTLNq725sYwe4slJeGFX6AQBcVUX-fl6-BTr4If-fcxwhUyjqJLCQAJanECCeedXlbsgjpyHeqYXUIahAp03T8n6nlQUcKbaKx1Do_g5xE0e0Uluos8-5fKpBCPPhkYHFxgUMQHrxveuSXnEibJKt"} alt={"Toraja Sapan Specialty Beans 250g"} className={"w-10 h-10 rounded object-cover border border-border shrink-0"} />
                          <span className={"font-label text-label-lg text-on-surface"}>
                            {"Toraja Sapan Specialty Beans 250g"}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className={"py-md px-lg font-label text-label-lg text-on-warning-surface tabular-nums col-avail"}>
                        {"4"}
                      </TableCell>
                      <TableCell className={"py-md px-lg text-text-secondary tabular-nums col-res"}>
                        {"1"}
                      </TableCell>
                      <TableCell className={"py-md px-lg font-label text-label-lg text-on-surface tabular-nums col-total"}>
                        {"5"}
                      </TableCell>
                      <TableCell className={"py-md px-lg col-badge"}>
                        <span className={"px-sm py-xs rounded-full bg-warning-surface text-on-warning-surface font-label text-label-sm"}>
                          {"Low Stock"}
                        </span>
                      </TableCell>
                      <TableCell className={"py-md px-lg text-right"}>
                        <Button type={"button"} className={"btn-adjust inline-flex items-center gap-xs h-9 px-md rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-md"} variant={"ghost"}>
                          <DesignIcon className={"w-3.5 h-3.5 text-primary-dark"} aria-hidden={"true"} name={"sliders-horizontal"} />
                          <span>
                            {"Adjust Stock"}
                          </span>
                        </Button>
                      </TableCell>
                    </TableRow>
                    <TableRow className={"inv-row hover:bg-surface-container/40"} data-sku={"KN-GRN-012"} data-name={"Manual Burr Coffee Grinder Matte"} data-available={"0"} data-reserved={"0"} data-status={"Out of Stock"}>
                      <TableCell className={"py-md px-lg font-mono text-label-md text-on-surface"}>
                        {"KN-GRN-012"}
                      </TableCell>
                      <TableCell className={"py-md px-lg"}>
                        <div className={"flex items-center gap-md"}>
                          <DesignImage src={"https://lh3.googleusercontent.com/aida/ALJJyrAkjqcNc2NUa8uBedemTVILjGLt46JHvMVGtFTW9jYyrTQDalf2jn37N76_v5q4o6PB843yuGTtPLbWlaZ7KfzflCE3HWRizsEyb2bRP7knZfvPWyXYV-TfhXKvQuugvHZuAsDqWH662iam0TxYv5AogDQe9C3pQ5DwugP3JN_E0-thhULewWUrxBRkXmQrFfQL9se0n3_pvcTU4CKZJ5lV5MJy-9Zut-ebSrJ4IS6da67GiOwmG6XM8w"} alt={"Manual Burr Coffee Grinder Matte"} className={"w-10 h-10 rounded object-cover border border-border shrink-0"} />
                          <span className={"font-label text-label-lg text-on-surface"}>
                            {"Manual Burr Coffee Grinder Matte"}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className={"py-md px-lg font-label text-label-lg text-on-error-surface tabular-nums col-avail"}>
                        {"0"}
                      </TableCell>
                      <TableCell className={"py-md px-lg text-text-secondary tabular-nums col-res"}>
                        {"0"}
                      </TableCell>
                      <TableCell className={"py-md px-lg font-label text-label-lg text-on-surface tabular-nums col-total"}>
                        {"0"}
                      </TableCell>
                      <TableCell className={"py-md px-lg col-badge"}>
                        <span className={"px-sm py-xs rounded-full bg-error-surface text-on-error-surface font-label text-label-sm"}>
                          {"Out of Stock"}
                        </span>
                      </TableCell>
                      <TableCell className={"py-md px-lg text-right"}>
                        <Button type={"button"} className={"btn-adjust inline-flex items-center gap-xs h-9 px-md rounded bg-primary-dark text-on-primary-dark hover:bg-primary-hover font-label text-label-md"} variant={"ghost"}>
                          <DesignIcon className={"w-3.5 h-3.5"} aria-hidden={"true"} name={"plus"} />
                          <span>
                            {"Restock"}
                          </span>
                        </Button>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
              <div className={"p-lg border-t border-border flex flex-wrap items-center justify-between gap-md"}>
                <span id={"inv-count"} className={"text-body-sm text-text-secondary"}>
                  {"Showing 5 of 5 SKUs"}
                </span>
                <div className={"flex items-center gap-xs"}>
                  <Button type={"button"} disabled className={"h-9 px-md rounded border border-border bg-surface text-text-secondary opacity-50 font-label text-label-md"} variant={"ghost"}>
                    {"Previous"}
                  </Button>
                  <Button type={"button"} className={"h-9 px-md rounded bg-primary-dark text-on-primary-dark font-label text-label-md"} variant={"ghost"}>
                    {"1"}
                  </Button>
                  <Button type={"button"} disabled className={"h-9 px-md rounded border border-border bg-surface text-text-secondary opacity-50 font-label text-label-md"} variant={"ghost"}>
                    {"Next"}
                  </Button>
                </div>
              </div>
            </Card>
            <Card className={"gap-0 py-0 rounded-md border border-border bg-surface overflow-hidden"}>
              <div className={"p-lg border-b border-border flex items-center justify-between"}>
                <div>
                  <h2 className={"font-title text-title-lg text-on-surface"}>
                    {"Stock Movement History"}
                  </h2>
                  <p className={"text-body-sm text-text-secondary"}>
                    {"Audit log of manual adjustments, order reservations, and restocks."}
                  </p>
                </div>
              </div>
              <div className={"overflow-x-auto"}>
                <Table className={"w-full text-left border-collapse"}>
                  <TableHeader className={"bg-surface-container border-b border-border"}>
                    <TableRow>
                      <TableHead scope={"col"} className={"py-md px-lg font-label text-label-md text-text-secondary"}>
                        {"Date & Time"}
                      </TableHead>
                      <TableHead scope={"col"} className={"py-md px-lg font-label text-label-md text-text-secondary"}>
                        {"Product / SKU"}
                      </TableHead>
                      <TableHead scope={"col"} className={"py-md px-lg font-label text-label-md text-text-secondary"}>
                        {"Movement Type"}
                      </TableHead>
                      <TableHead scope={"col"} className={"py-md px-lg font-label text-label-md text-text-secondary"}>
                        {"Change"}
                      </TableHead>
                      <TableHead scope={"col"} className={"py-md px-lg font-label text-label-md text-text-secondary"}>
                        {"Available After"}
                      </TableHead>
                      <TableHead scope={"col"} className={"py-md px-lg font-label text-label-md text-text-secondary"}>
                        {"Reason / Reference"}
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody id={"movement-tbody"} className={"divide-y divide-border text-body-md"}>
                    <TableRow>
                      <TableCell className={"py-md px-lg text-text-secondary whitespace-nowrap"}>
                        {"11 Dec 2026, 14:22"}
                      </TableCell>
                      <TableCell className={"py-md px-lg"}>
                        <span className={"font-label text-label-md text-on-surface"}>
                          {"V60 Ceramic Coffee Dripper 02"}
                        </span>
                        {" "}
                        <span className={"font-mono text-label-sm text-text-secondary"}>
                          {"(KN-DRP-001)"}
                        </span>
                      </TableCell>
                      <TableCell className={"py-md px-lg"}>
                        <span className={"px-sm py-xs rounded-full bg-primary-surface text-on-primary-surface font-label text-label-sm"}>
                          {"Order Reserved"}
                        </span>
                      </TableCell>
                      <TableCell className={"py-md px-lg font-label text-label-md text-on-warning-surface tabular-nums"}>
                        {"-2"}
                      </TableCell>
                      <TableCell className={"py-md px-lg tabular-nums"}>
                        {"42"}
                      </TableCell>
                      <TableCell className={"py-md px-lg text-text-secondary"}>
                        {"Order INV-20261211-8841"}
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className={"py-md px-lg text-text-secondary whitespace-nowrap"}>
                        {"10 Dec 2026, 09:40"}
                      </TableCell>
                      <TableCell className={"py-md px-lg"}>
                        <span className={"font-label text-label-md text-on-surface"}>
                          {"Precision Pour-Over Coffee Scale"}
                        </span>
                        {" "}
                        <span className={"font-mono text-label-sm text-text-secondary"}>
                          {"(KN-SCL-003)"}
                        </span>
                      </TableCell>
                      <TableCell className={"py-md px-lg"}>
                        <span className={"px-sm py-xs rounded-full bg-success-surface text-on-success-surface font-label text-label-sm"}>
                          {"Restock"}
                        </span>
                      </TableCell>
                      <TableCell className={"py-md px-lg font-label text-label-md text-on-success-surface tabular-nums"}>
                        {"+25"}
                      </TableCell>
                      <TableCell className={"py-md px-lg tabular-nums"}>
                        {"60"}
                      </TableCell>
                      <TableCell className={"py-md px-lg text-text-secondary"}>
                        {"Warehouse batch #48 received"}
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className={"py-md px-lg text-text-secondary whitespace-nowrap"}>
                        {"09 Dec 2026, 17:15"}
                      </TableCell>
                      <TableCell className={"py-md px-lg"}>
                        <span className={"font-label text-label-md text-on-surface"}>
                          {"Manual Burr Coffee Grinder Matte"}
                        </span>
                        {" "}
                        <span className={"font-mono text-label-sm text-text-secondary"}>
                          {"(KN-GRN-012)"}
                        </span>
                      </TableCell>
                      <TableCell className={"py-md px-lg"}>
                        <span className={"px-sm py-xs rounded-full bg-surface-container text-text-secondary font-label text-label-sm"}>
                          {"Manual Adjustment"}
                        </span>
                      </TableCell>
                      <TableCell className={"py-md px-lg font-label text-label-md text-on-error-surface tabular-nums"}>
                        {"-3"}
                      </TableCell>
                      <TableCell className={"py-md px-lg tabular-nums"}>
                        {"0"}
                      </TableCell>
                      <TableCell className={"py-md px-lg text-text-secondary"}>
                        {"Damaged packaging removed"}
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </Card>
          </main>
        </div>
      </div>
      <div id={"adjust-modal"} hidden className={"fixed inset-0 z-50 bg-on-surface/40 flex items-center justify-center p-lg"} role={"dialog"} aria-modal={"true"} aria-labelledby={"adjust-modal-title"}>
        <div className={"w-full max-w-md rounded-md border border-border bg-surface p-xl flex flex-col gap-lg"}>
          <div className={"flex items-start justify-between gap-md"}>
            <div>
              <h2 id={"adjust-modal-title"} className={"font-title text-title-lg text-on-surface"}>
                {"Adjust Stock"}
              </h2>
              <p id={"adjust-product-label"} className={"text-body-sm text-text-secondary"}>
                {"SKU"}
              </p>
            </div>
            <Button type={"button"} id={"adjust-close"} aria-label={"Close dialog"} className={"w-9 h-9 rounded border border-border bg-surface text-text-secondary hover:text-on-surface flex items-center justify-center"} variant={"ghost"}>
              <DesignIcon className={"w-4 h-4"} aria-hidden={"true"} name={"x"} />
            </Button>
          </div>
          <div className={"p-md rounded bg-surface-container flex items-center justify-between text-body-sm"}>
            <div>
              <span className={"text-text-secondary block"}>
                {"Current Available"}
              </span>
              <span id={"adjust-current-avail"} className={"font-label text-label-lg text-on-surface tabular-nums"}>
                {"0"}
              </span>
            </div>
            <div>
              <span className={"text-text-secondary block"}>
                {"Reserved"}
              </span>
              <span id={"adjust-current-res"} className={"font-label text-label-lg text-on-surface tabular-nums"}>
                {"0"}
              </span>
            </div>
            <div>
              <span className={"text-text-secondary block"}>
                {"New Available"}
              </span>
              <span id={"adjust-new-avail"} className={"font-label text-label-lg text-primary-dark tabular-nums"}>
                {"0"}
              </span>
            </div>
          </div>
          <div className={"flex flex-col gap-md"}>
            <div className={"flex flex-col gap-xs"}>
              <label htmlFor={"adjust-type"} className={"font-label text-label-md text-on-surface"}>
                {"Adjustment Type"}
              </label>
              <select id={"adjust-type"} className={"h-11 px-md rounded border border-border bg-surface text-body-md text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"}>
                <option value={"add"}>
                  {"Add Stock (+)"}
                </option>
                <option value={"reduce"}>
                  {"Reduce Stock (-)"}
                </option>
                <option value={"set"}>
                  {"Set Exact Available Stock"}
                </option>
              </select>
            </div>
            <div className={"flex flex-col gap-xs"}>
              <label htmlFor={"adjust-qty"} className={"font-label text-label-md text-on-surface"}>
                {"Quantity"}
              </label>
              <Input id={"adjust-qty"} type={"number"} min={"0"} className={"h-11 px-md rounded border border-border bg-surface text-body-md text-on-surface tabular-nums focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} defaultValue={"10"} />
            </div>
            <div className={"flex flex-col gap-xs"}>
              <label htmlFor={"adjust-reason"} className={"font-label text-label-md text-on-surface"}>
                {"Reason / Note"}
              </label>
              <Input id={"adjust-reason"} type={"text"} placeholder={"e.g., New warehouse restock"} className={"h-11 px-md rounded border border-border bg-surface text-body-md text-on-surface placeholder:text-text-secondary focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} />
            </div>
          </div>
          <div className={"flex items-center justify-end gap-sm pt-sm border-t border-border"}>
            <Button type={"button"} id={"adjust-cancel"} className={"h-11 px-lg rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-lg"} variant={"ghost"}>
              {"Cancel"}
            </Button>
            <Button type={"button"} id={"adjust-save"} className={"h-11 px-xl rounded bg-primary-dark text-on-primary-dark hover:bg-primary-hover font-label text-label-lg"} variant={"ghost"}>
              {"Save Adjustment"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
