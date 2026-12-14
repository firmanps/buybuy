import { DesignIcon } from "@/components/design-image-and-icon"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Textarea } from "@/components/ui/textarea"
import Link from "next/link"

export function OwnerCategoryManagementView() {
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
            <Link href={"/owner/products"} className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"package"} />
              <span>
                {"Products"}
              </span>
            </Link>
            <Link href={"/owner/categories"} aria-current={"page"} className={"flex items-center gap-md h-11 px-md rounded bg-primary-surface text-on-primary-surface font-label text-label-lg"}>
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
                {"Category Management"}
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
                <h1 className={"font-headline text-headline-lg text-on-surface"}>
                  {"Category Management"}
                </h1>
                <p className={"text-body-md text-text-secondary"}>
                  {"Organize BuyBuy Official Store product categories, visibility status, and descriptions."}
                </p>
              </div>
              <Button type={"button"} className={"inline-flex items-center gap-sm h-11 px-xl rounded bg-primary-dark text-on-primary-dark font-label text-label-lg hover:bg-primary-hover"} variant={"ghost"}>
                <DesignIcon className={"w-4 h-4"} aria-hidden={"true"} name={"plus"} />
                <span>
                  {"Add Category"}
                </span>
              </Button>
            </div>
            <Card className={"gap-0 py-0 rounded-md border border-border bg-surface overflow-hidden"}>
              <div className={"p-lg border-b border-border flex flex-wrap items-center justify-between gap-md"}>
                <div className={"relative flex items-center w-full sm:w-80"}>
                  <DesignIcon className={"w-4 h-4 text-text-secondary absolute left-md pointer-events-none"} aria-hidden={"true"} name={"search"} />
                  <Input id={"cat-search"} type={"search"} placeholder={"Search categories..."} aria-label={"Search categories"} className={"h-11 w-full pl-10 pr-md rounded border border-border bg-surface-container text-body-md text-on-surface placeholder:text-text-secondary focus:bg-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} />
                </div>
                <select id={"cat-status-filter"} aria-label={"Filter by status"} className={"h-11 px-md rounded border border-border bg-surface text-body-md text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"}>
                  <option value={"all"}>
                    {"All Statuses"}
                  </option>
                  <option value={"Active"}>
                    {"Active"}
                  </option>
                  <option value={"Inactive"}>
                    {"Inactive"}
                  </option>
                </select>
              </div>
              <div className={"overflow-x-auto"}>
                <Table className={"w-full text-left border-collapse"}>
                  <TableHeader className={"bg-surface-container border-b border-border"}>
                    <TableRow>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Category"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Description"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Products"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Status"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary text-right"}>
                        {"Actions"}
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody id={"cat-tbody"} className={"divide-y divide-border"}>
                    <TableRow className={"cat-row hover:bg-surface-container"} data-name={"Electronics"} data-status={"Active"} data-products={"8420"}>
                      <TableCell className={"px-lg py-md"}>
                        <div className={"flex items-center gap-md"}>
                          <span className={"w-9 h-9 rounded bg-primary-surface text-on-primary-surface flex items-center justify-center"}>
                            <DesignIcon className={"w-4 h-4"} aria-hidden={"true"} name={"headphones"} />
                          </span>
                          <span className={"cat-name font-label text-label-lg text-on-surface"}>
                            {"Electronics"}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className={"cat-desc px-lg py-md text-body-md text-text-secondary"}>
                        {"Audio gear, keyboards, monitors, and smart accessories"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface tabular-nums"}>
                        {"8.420"}
                      </TableCell>
                      <TableCell className={"cat-status-cell px-lg py-md"}>
                        <span className={"px-sm py-xs rounded-full bg-success-surface text-on-success-surface font-label text-label-sm"}>
                          {"Active"}
                        </span>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-right"}>
                        <div className={"inline-flex items-center gap-xs"}>
                          <Button type={"button"} className={"h-9 px-md rounded border border-border bg-surface text-label-md font-label text-on-surface hover:bg-surface-container"} variant={"ghost"}>
                            {"Edit"}
                          </Button>
                          <Button type={"button"} className={"cat-toggle-btn h-9 px-md rounded border border-border bg-surface text-label-md font-label text-on-warning-surface hover:bg-warning-surface"} variant={"ghost"}>
                            {"Deactivate"}
                          </Button>
                          <Button type={"button"} className={"h-9 px-md rounded border border-border bg-surface text-label-md font-label text-on-error-surface hover:bg-error-surface"} variant={"ghost"}>
                            {"Delete"}
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                    <TableRow className={"cat-row hover:bg-surface-container"} data-name={"Home & Living"} data-status={"Active"} data-products={"6180"}>
                      <TableCell className={"px-lg py-md"}>
                        <div className={"flex items-center gap-md"}>
                          <span className={"w-9 h-9 rounded bg-primary-surface text-on-primary-surface flex items-center justify-center"}>
                            <DesignIcon className={"w-4 h-4"} aria-hidden={"true"} name={"coffee"} />
                          </span>
                          <span className={"cat-name font-label text-label-lg text-on-surface"}>
                            {"Home & Living"}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className={"cat-desc px-lg py-md text-body-md text-text-secondary"}>
                        {"Coffee equipment, lighting, kitchenware, and decor"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface tabular-nums"}>
                        {"6.180"}
                      </TableCell>
                      <TableCell className={"cat-status-cell px-lg py-md"}>
                        <span className={"px-sm py-xs rounded-full bg-success-surface text-on-success-surface font-label text-label-sm"}>
                          {"Active"}
                        </span>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-right"}>
                        <div className={"inline-flex items-center gap-xs"}>
                          <Button type={"button"} className={"h-9 px-md rounded border border-border bg-surface text-label-md font-label text-on-surface hover:bg-surface-container"} variant={"ghost"}>
                            {"Edit"}
                          </Button>
                          <Button type={"button"} className={"cat-toggle-btn h-9 px-md rounded border border-border bg-surface text-label-md font-label text-on-warning-surface hover:bg-warning-surface"} variant={"ghost"}>
                            {"Deactivate"}
                          </Button>
                          <Button type={"button"} className={"h-9 px-md rounded border border-border bg-surface text-label-md font-label text-on-error-surface hover:bg-error-surface"} variant={"ghost"}>
                            {"Delete"}
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                    <TableRow className={"cat-row hover:bg-surface-container"} data-name={"Seasonal Gifts"} data-status={"Inactive"} data-products={"0"}>
                      <TableCell className={"px-lg py-md"}>
                        <div className={"flex items-center gap-md"}>
                          <span className={"w-9 h-9 rounded bg-surface-container text-text-secondary flex items-center justify-center"}>
                            <DesignIcon className={"w-4 h-4"} aria-hidden={"true"} name={"sparkles"} />
                          </span>
                          <span className={"cat-name font-label text-label-lg text-on-surface"}>
                            {"Seasonal Gifts"}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className={"cat-desc px-lg py-md text-body-md text-text-secondary"}>
                        {"Limited holiday hampers and gift sets"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface tabular-nums"}>
                        {"0"}
                      </TableCell>
                      <TableCell className={"cat-status-cell px-lg py-md"}>
                        <span className={"px-sm py-xs rounded-full bg-surface-container border border-border text-text-secondary font-label text-label-sm"}>
                          {"Inactive"}
                        </span>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-right"}>
                        <div className={"inline-flex items-center gap-xs"}>
                          <Button type={"button"} className={"h-9 px-md rounded border border-border bg-surface text-label-md font-label text-on-surface hover:bg-surface-container"} variant={"ghost"}>
                            {"Edit"}
                          </Button>
                          <Button type={"button"} className={"cat-toggle-btn h-9 px-md rounded border border-border bg-surface text-label-md font-label text-on-success-surface hover:bg-success-surface"} variant={"ghost"}>
                            {"Activate"}
                          </Button>
                          <Button type={"button"} className={"h-9 px-md rounded border border-border bg-surface text-label-md font-label text-on-error-surface hover:bg-error-surface"} variant={"ghost"}>
                            {"Delete"}
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
              <div className={"px-lg py-md border-t border-border flex flex-wrap items-center justify-between gap-md"}>
                <span className={"text-body-sm text-text-secondary tabular-nums"}>
                  {"Showing 1–3 of 12 categories"}
                </span>
                <div className={"flex items-center gap-xs"}>
                  <Button type={"button"} disabled className={"h-9 px-md rounded border border-border text-label-md font-label text-text-secondary opacity-50"} variant={"ghost"}>
                    {"Previous"}
                  </Button>
                  <Button type={"button"} className={"h-9 px-md rounded bg-primary-dark text-on-primary-dark text-label-md font-label"} variant={"ghost"}>
                    {"1"}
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
      <div id={"cat-modal"} hidden role={"dialog"} aria-modal={"true"} aria-labelledby={"cat-modal-title"} className={"fixed inset-0 z-50 flex items-center justify-center p-lg bg-on-surface/40"}>
        <div className={"w-full max-w-md rounded-md border border-border bg-surface p-xl flex flex-col gap-lg"}>
          <div className={"flex items-center justify-between"}>
            <h2 id={"cat-modal-title"} className={"font-title text-title-lg text-on-surface"}>
              {"Add Category"}
            </h2>
            <Button type={"button"} aria-label={"Close dialog"} className={"p-xs rounded hover:bg-surface-container"} variant={"ghost"}>
              <DesignIcon className={"w-4 h-4"} aria-hidden={"true"} name={"x"} />
            </Button>
          </div>
          <label className={"flex flex-col gap-sm"}>
            <span className={"font-label text-label-md text-on-surface"}>
              {"Category Name"}
            </span>
            <Input id={"cat-name-input"} type={"text"} placeholder={"e.g. Smart Home"} className={"h-11 px-md rounded border border-border bg-surface text-body-md text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} />
          </label>
          <label className={"flex flex-col gap-sm"}>
            <span className={"font-label text-label-md text-on-surface"}>
              {"Description"}
            </span>
            <Textarea id={"cat-desc-input"} rows={3} placeholder={"Brief category description..."} className={"p-md rounded border border-border bg-surface text-body-md text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} />
          </label>
          <div className={"flex items-center justify-end gap-sm pt-sm border-t border-border"}>
            <Button type={"button"} className={"h-11 px-lg rounded border border-border bg-surface text-on-surface font-label text-label-lg"} variant={"ghost"}>
              {"Cancel"}
            </Button>
            <Button type={"button"} className={"h-11 px-xl rounded bg-primary-dark text-on-primary-dark font-label text-label-lg hover:bg-primary-hover"} variant={"ghost"}>
              {"Save Category"}
            </Button>
          </div>
        </div>
      </div>
      <div id={"toggle-cat-modal"} hidden role={"dialog"} aria-modal={"true"} aria-labelledby={"toggle-cat-title"} className={"fixed inset-0 z-50 flex items-center justify-center p-lg bg-on-surface/40"}>
        <div className={"w-full max-w-md rounded-md border border-border bg-surface p-xl flex flex-col gap-lg"}>
          <h2 id={"toggle-cat-title"} className={"font-title text-title-lg text-on-surface"}>
            {"Deactivate Category"}
          </h2>
          <p id={"toggle-cat-body"} className={"text-body-md text-text-secondary"}>
            {"Deactivating this category will hide it from new seller product submissions."}
          </p>
          <div className={"flex items-center justify-end gap-sm pt-sm border-t border-border"}>
            <Button type={"button"} className={"h-11 px-lg rounded border border-border bg-surface text-on-surface font-label text-label-lg"} variant={"ghost"}>
              {"Cancel"}
            </Button>
            <Button type={"button"} id={"toggle-cat-confirm"} className={"h-11 px-xl rounded bg-primary-dark text-on-primary-dark font-label text-label-lg hover:bg-primary-hover"} variant={"ghost"}>
              {"Confirm"}
            </Button>
          </div>
        </div>
      </div>
      <div id={"del-cat-modal"} hidden role={"dialog"} aria-modal={"true"} aria-labelledby={"del-cat-title"} className={"fixed inset-0 z-50 flex items-center justify-center p-lg bg-on-surface/40"}>
        <div className={"w-full max-w-md rounded-md border border-border bg-surface p-xl flex flex-col gap-lg"}>
          <h2 id={"del-cat-title"} className={"font-title text-title-lg text-on-surface"}>
            {"Delete Category"}
          </h2>
          <p id={"del-cat-body"} className={"text-body-md text-text-secondary"}>
            {"Are you sure you want to delete this category? This action cannot be undone."}
          </p>
          <p id={"del-cat-error"} hidden role={"alert"} className={"text-body-sm text-on-error-surface"} />
          <div className={"flex items-center justify-end gap-sm pt-sm border-t border-border"}>
            <Button type={"button"} className={"h-11 px-lg rounded border border-border bg-surface text-on-surface font-label text-label-lg"} variant={"ghost"}>
              {"Cancel"}
            </Button>
            <Button type={"button"} id={"del-cat-confirm"} className={"h-11 px-xl rounded bg-error text-on-error font-label text-label-lg hover:opacity-90"} variant={"ghost"}>
              {"Confirm Delete"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
