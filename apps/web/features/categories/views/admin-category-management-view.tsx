import { DesignIcon } from "@/components/design-image-and-icon"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import Link from "next/link"

export function AdminCategoryManagementView() {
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
            <Link href={"/admin/categories"} aria-current={"page"} className={"flex items-center gap-md h-11 px-md rounded bg-primary-surface text-on-primary-surface font-label text-label-lg"}>
              <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"tags"} />
              <span>
                {"Categories"}
              </span>
            </Link>
            <Link href={"/admin/inventory"} className={"flex items-center gap-md h-11 px-md rounded text-text-secondary hover:bg-surface-container hover:text-on-surface font-label text-label-lg"}>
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
                {"Categories"}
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
                  {"Category Management"}
                </h1>
                <p className={"text-body-md text-text-secondary"}>
                  {"Organize product categories displayed in the BuyBuy Storefront navigation and filters."}
                </p>
              </div>
              <Button type={"button"} id={"btn-open-cat-modal"} className={"inline-flex items-center justify-center gap-sm h-11 px-xl rounded bg-primary-dark text-on-primary-dark hover:bg-primary-hover font-label text-label-lg"} variant={"ghost"}>
                <DesignIcon className={"w-4 h-4"} aria-hidden={"true"} name={"plus"} />
                <span>
                  {"Add Category"}
                </span>
              </Button>
            </div>
            <div id={"cat-toast"} hidden role={"status"} className={"p-md rounded border border-success bg-success-surface text-on-success-surface font-label text-label-md"} />
            <Card className={"gap-0 py-0 rounded-md border border-border bg-surface overflow-hidden"}>
              <div className={"overflow-x-auto"}>
                <Table className={"w-full text-left border-collapse"}>
                  <TableHeader className={"bg-surface-container border-b border-border"}>
                    <TableRow>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Category Name"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Slug"}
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
                    <TableRow className={"hover:bg-surface-container"}>
                      <TableCell className={"px-lg py-md font-label text-label-lg text-on-surface"}>
                        {"Home & Living"}
                      </TableCell>
                      <TableCell className={"px-lg py-md font-mono text-mono-md text-text-secondary"}>
                        {"home-living"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface tabular-nums"}>
                        {"18"}
                      </TableCell>
                      <TableCell className={"px-lg py-md"}>
                        <span className={"inline-block whitespace-nowrap px-sm py-xs rounded-full bg-green-100 text-green-800 font-label text-label-sm"}>
                          {"Active"}
                        </span>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-right"}>
                        <Button type={"button"} className={"btn-toggle-cat h-9 px-md rounded border border-border bg-surface text-label-md font-label text-on-surface hover:bg-surface-container"} variant={"ghost"}>
                          {"Hide"}
                        </Button>
                      </TableCell>
                    </TableRow>
                    <TableRow className={"hover:bg-surface-container"}>
                      <TableCell className={"px-lg py-md font-label text-label-lg text-on-surface"}>
                        {"Electronics"}
                      </TableCell>
                      <TableCell className={"px-lg py-md font-mono text-mono-md text-text-secondary"}>
                        {"electronics"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface tabular-nums"}>
                        {"11"}
                      </TableCell>
                      <TableCell className={"px-lg py-md"}>
                        <span className={"inline-block whitespace-nowrap px-sm py-xs rounded-full bg-green-100 text-green-800 font-label text-label-sm"}>
                          {"Active"}
                        </span>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-right"}>
                        <Button type={"button"} className={"btn-toggle-cat h-9 px-md rounded border border-border bg-surface text-label-md font-label text-on-surface hover:bg-surface-container"} variant={"ghost"}>
                          {"Hide"}
                        </Button>
                      </TableCell>
                    </TableRow>
                    <TableRow className={"hover:bg-surface-container"}>
                      <TableCell className={"px-lg py-md font-label text-label-lg text-on-surface"}>
                        {"Beverages & Coffee"}
                      </TableCell>
                      <TableCell className={"px-lg py-md font-mono text-mono-md text-text-secondary"}>
                        {"beverages-coffee"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface tabular-nums"}>
                        {"9"}
                      </TableCell>
                      <TableCell className={"px-lg py-md"}>
                        <span className={"inline-block whitespace-nowrap px-sm py-xs rounded-full bg-green-100 text-green-800 font-label text-label-sm"}>
                          {"Active"}
                        </span>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-right"}>
                        <Button type={"button"} className={"btn-toggle-cat h-9 px-md rounded border border-border bg-surface text-label-md font-label text-on-surface hover:bg-surface-container"} variant={"ghost"}>
                          {"Hide"}
                        </Button>
                      </TableCell>
                    </TableRow>
                    <TableRow className={"hover:bg-surface-container"}>
                      <TableCell className={"px-lg py-md font-label text-label-lg text-on-surface"}>
                        {"Bags & Travel"}
                      </TableCell>
                      <TableCell className={"px-lg py-md font-mono text-mono-md text-text-secondary"}>
                        {"bags-travel"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface tabular-nums"}>
                        {"6"}
                      </TableCell>
                      <TableCell className={"px-lg py-md"}>
                        <span className={"inline-block whitespace-nowrap px-sm py-xs rounded-full bg-surface border border-border text-on-surface font-label text-label-sm"}>
                          {"Hidden"}
                        </span>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-right"}>
                        <Button type={"button"} className={"btn-toggle-cat h-9 px-md rounded bg-primary-dark text-on-primary-dark text-label-md font-label hover:bg-primary-hover"} variant={"ghost"}>
                          {"Activate"}
                        </Button>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </Card>
          </main>
        </div>
      </div>
      <div id={"cat-modal"} hidden className={"fixed inset-0 z-50 bg-on-surface/40 flex items-center justify-center p-lg"} role={"dialog"} aria-modal={"true"} aria-labelledby={"cat-modal-title"}>
        <div className={"w-full max-w-md rounded-md border border-border bg-surface p-xl flex flex-col gap-lg"}>
          <div className={"flex items-center justify-between"}>
            <h2 id={"cat-modal-title"} className={"font-title text-title-lg text-on-surface"}>
              {"Add Store Category"}
            </h2>
            <Button type={"button"} id={"cat-close"} aria-label={"Close"} className={"w-9 h-9 rounded border border-border flex items-center justify-center"} variant={"ghost"}>
              <DesignIcon className={"w-4 h-4"} name={"x"} />
            </Button>
          </div>
          <label className={"flex flex-col gap-sm"}>
            <span className={"font-label text-label-md text-on-surface"}>
              {"Category Name"}
            </span>
            <Input id={"cat-name-input"} type={"text"} placeholder={"e.g. Kitchen Accessories"} className={"h-11 px-md rounded border border-border bg-surface text-body-md"} />
          </label>
          <div className={"flex justify-end gap-sm pt-sm border-t border-border"}>
            <Button type={"button"} id={"cat-cancel"} className={"h-11 px-lg rounded border border-border bg-surface font-label text-label-lg"} variant={"ghost"}>
              {"Cancel"}
            </Button>
            <Button type={"button"} id={"cat-save"} className={"h-11 px-xl rounded bg-primary-dark text-on-primary-dark font-label text-label-lg"} variant={"ghost"}>
              {"Create Category"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
