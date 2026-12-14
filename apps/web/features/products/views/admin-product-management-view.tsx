import { DesignIcon, DesignImage } from "@/components/design-image-and-icon"
import { AdminProductsNavigation } from "@/components/layout/admin-products-navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import Link from "next/link"

export function AdminProductManagementView() {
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
          <AdminProductsNavigation />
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
                {"Products"}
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
                  {"Store Products"}
                </h1>
                <p className={"text-body-md text-text-secondary"}>
                  {"Create, publish, and manage products directly in the BuyBuy Official Store catalog."}
                </p>
              </div>
              <Link href={"/admin/products/new"} className={"inline-flex items-center justify-center gap-sm h-11 px-xl rounded bg-primary-dark text-on-primary-dark hover:bg-primary-hover font-label text-label-lg"}>
                <DesignIcon className={"w-4 h-4"} aria-hidden={"true"} name={"plus"} />
                <span>
                  {"Add Product"}
                </span>
              </Link>
            </div>
            <div className={"flex flex-wrap items-center gap-xs border-b border-border pb-md"} role={"tablist"} aria-label={"Product status tabs"}>
              <Button type={"button"} role={"tab"} aria-selected={"true"} className={"sp-tab h-9 px-md rounded font-label text-label-md bg-primary-surface text-on-primary-surface"} data-filter={"all"} variant={"ghost"}>
                {"All Products"}
              </Button>
              <Button type={"button"} role={"tab"} aria-selected={"false"} className={"sp-tab h-9 px-md rounded font-label text-label-md text-text-secondary hover:bg-surface"} data-filter={"Active"} variant={"ghost"}>
                {"Active"}
              </Button>
              <Button type={"button"} role={"tab"} aria-selected={"false"} className={"sp-tab h-9 px-md rounded font-label text-label-md text-text-secondary hover:bg-surface"} data-filter={"Draft"} variant={"ghost"}>
                {"Draft"}
              </Button>
              <Button type={"button"} role={"tab"} aria-selected={"false"} className={"sp-tab h-9 px-md rounded font-label text-label-md text-text-secondary hover:bg-surface"} data-filter={"Inactive"} variant={"ghost"}>
                {"Inactive"}
              </Button>
            </div>
            <div id={"sp-toast"} hidden role={"status"} className={"p-md rounded border border-success bg-success-surface text-on-success-surface font-label text-label-md"} />
            <Card className={"gap-0 py-0 rounded-md border border-border bg-surface overflow-hidden"}>
              <div className={"p-lg border-b border-border flex flex-wrap items-center justify-between gap-md"}>
                <div className={"relative flex items-center w-full sm:w-80"}>
                  <DesignIcon className={"w-4 h-4 text-text-secondary absolute left-md pointer-events-none"} aria-hidden={"true"} name={"search"} />
                  <Input id={"sp-search"} type={"search"} placeholder={"Search product name or SKU..."} aria-label={"Search products"} className={"h-11 w-full pl-10 pr-md rounded border border-border bg-surface-container text-body-md text-on-surface placeholder:text-text-secondary focus:bg-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} />
                </div>
                <select aria-label={"Sort products"} className={"h-11 px-md rounded border border-border bg-surface text-body-md text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"}>
                  <option>
                    {"Newest First"}
                  </option>
                  <option>
                    {"Best Selling"}
                  </option>
                  <option>
                    {"Price: Low to High"}
                  </option>
                  <option>
                    {"Stock: Low to High"}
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
                        {"SKU & Category"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Price"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Stock / Sold"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Publication"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary text-right"}>
                        {"Actions"}
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody className={"divide-y divide-border"}>
                    <TableRow className={"sp-row hover:bg-surface-container"} data-name={"Pour-Over Ceramic Dripper V60 Set"} data-sku={"KN-V60-01"} data-status={"Active"}>
                      <TableCell className={"px-lg py-md"}>
                        <div className={"flex items-center gap-md"}>
                          <DesignImage src={"https://lh3.googleusercontent.com/aida/ALJJyrAdCuRZKv_Tg46CGzDnGKze4KHofnaC2a4OydkoUneVSQudQ0lkm9xTb1iQWNFtrwaJhh9zNkn9Izj711Jh_4jc5xX4S_PV3jDFW0skFKlQTIc1kdYPJFtNlXHZakDLfaKfng6GxJUKDxlAaj3tfI-BxONyzR8_ZLaFoxyP0M59-4UUzvfkD3SsfUmCH5SaYKbIaxm94iDninVnTypneKpSmDoyauVu99Oh7zwgaNShpK89jdiI9EtfyjtO_Ijy"} alt={"Pour-Over Ceramic Dripper V60 Set"} className={"w-11 h-11 rounded object-cover border border-border shrink-0"} />
                          <Link href={"/admin/products/v60-dripper/edit"} className={"font-label text-label-lg text-on-surface hover:text-primary-dark hover:underline"}>
                            {"Pour-Over Ceramic Dripper V60 Set"}
                          </Link>
                        </div>
                      </TableCell>
                      <TableCell className={"px-lg py-md"}>
                        <p className={"font-mono text-mono-md text-on-surface"}>
                          {"KN-V60-01"}
                        </p>
                        <p className={"text-body-sm text-text-secondary"}>
                          {"Home & Living"}
                        </p>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface tabular-nums"}>
                        {"Rp 285.000"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-sm text-text-secondary tabular-nums"}>
                        {"42 in stock · 142 sold"}
                      </TableCell>
                      <TableCell className={"px-lg py-md col-pub"}>
                        <span className={"px-sm py-xs rounded-full bg-primary-surface text-on-primary-surface font-label text-label-sm"}>
                          {"Active"}
                        </span>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-right"}>
                        <div className={"inline-flex items-center gap-xs"}>
                          <Link href={"/admin/products/v60-dripper/edit"} className={"h-9 px-md inline-flex items-center rounded border border-border bg-surface text-label-md font-label text-on-surface hover:bg-surface-container"}>
                            {"Edit"}
                          </Link>
                          <Button type={"button"} className={"btn-toggle-pub h-9 px-md rounded border border-border bg-surface text-label-md font-label text-text-secondary hover:bg-surface-container"} variant={"ghost"}>
                            {"Deactivate"}
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                    <TableRow className={"sp-row hover:bg-surface-container"} data-name={"Gooseneck Pour Kettle 600ml"} data-sku={"KN-KTL-04"} data-status={"Active"}>
                      <TableCell className={"px-lg py-md"}>
                        <div className={"flex items-center gap-md"}>
                          <DesignImage src={"https://lh3.googleusercontent.com/aida/ALJJyrCLP5zC4X12J5z1s_H-Cx1RI118_CUZfhnx6nKsMdrzpPy6A8P4cdaRNax-OhokEnUuelVoH1yOhAWFtdRS088xohyMdzf40nFBDKez7Mu7WoXXY6QaYcGrMdE6lSHwl1ZDtsa0rtlGLrZwMNh-pFOH7yso_YCwT5Vz4PWUunNyFzO45uBzLP4pLoDuhKWlN-ns-gXxhKKtrEQvhg0rOmdUdTkHqILav3mPT4yP6sCtZgaDTyl1Tpo"} alt={"Gooseneck Pour Kettle 600ml"} className={"w-11 h-11 rounded object-cover border border-border shrink-0"} />
                          <Link href={"/admin/products/v60-dripper/edit"} className={"font-label text-label-lg text-on-surface hover:text-primary-dark hover:underline"}>
                            {"Gooseneck Pour Kettle 600ml"}
                          </Link>
                        </div>
                      </TableCell>
                      <TableCell className={"px-lg py-md"}>
                        <p className={"font-mono text-mono-md text-on-surface"}>
                          {"KN-KTL-04"}
                        </p>
                        <p className={"text-body-sm text-text-secondary"}>
                          {"Home & Living"}
                        </p>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface tabular-nums"}>
                        {"Rp 390.000"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-sm text-text-secondary tabular-nums"}>
                        {"18 in stock · 89 sold"}
                      </TableCell>
                      <TableCell className={"px-lg py-md col-pub"}>
                        <span className={"px-sm py-xs rounded-full bg-primary-surface text-on-primary-surface font-label text-label-sm"}>
                          {"Active"}
                        </span>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-right"}>
                        <div className={"inline-flex items-center gap-xs"}>
                          <Link href={"/admin/products/v60-dripper/edit"} className={"h-9 px-md inline-flex items-center rounded border border-border bg-surface text-label-md font-label text-on-surface hover:bg-surface-container"}>
                            {"Edit"}
                          </Link>
                          <Button type={"button"} className={"btn-toggle-pub h-9 px-md rounded border border-border bg-surface text-label-md font-label text-text-secondary hover:bg-surface-container"} variant={"ghost"}>
                            {"Deactivate"}
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                    <TableRow className={"sp-row hover:bg-surface-container"} data-name={"Precision Pour-Over Coffee Scale"} data-sku={"KN-SCL-02"} data-status={"Inactive"}>
                      <TableCell className={"px-lg py-md"}>
                        <div className={"flex items-center gap-md"}>
                          <DesignImage src={"/images/design/ac82a0ee1eb2.png"} alt={"Precision Pour-Over Coffee Scale"} className={"w-11 h-11 rounded object-cover border border-border shrink-0"} />
                          <Link href={"/admin/products/v60-dripper/edit"} className={"font-label text-label-lg text-on-surface hover:text-primary-dark hover:underline"}>
                            {"Precision Pour-Over Coffee Scale"}
                          </Link>
                        </div>
                      </TableCell>
                      <TableCell className={"px-lg py-md"}>
                        <p className={"font-mono text-mono-md text-on-surface"}>
                          {"KN-SCL-02"}
                        </p>
                        <p className={"text-body-sm text-text-secondary"}>
                          {"Electronics"}
                        </p>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface tabular-nums"}>
                        {"Rp 318.000"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-sm text-text-secondary tabular-nums"}>
                        {"3 in stock · 45 sold"}
                      </TableCell>
                      <TableCell className={"px-lg py-md col-pub"}>
                        <span className={"px-sm py-xs rounded-full bg-surface-container border border-border text-text-secondary font-label text-label-sm"}>
                          {"Inactive"}
                        </span>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-right"}>
                        <div className={"inline-flex items-center gap-xs"}>
                          <Link href={"/admin/products/v60-dripper/edit"} className={"h-9 px-md inline-flex items-center rounded border border-border bg-surface text-label-md font-label text-on-surface hover:bg-surface-container"}>
                            {"Edit"}
                          </Link>
                          <Button type={"button"} className={"btn-toggle-pub h-9 px-md rounded bg-primary-dark text-on-primary-dark font-label text-label-md hover:bg-primary-hover"} variant={"ghost"}>
                            {"Publish"}
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                    <TableRow className={"sp-row hover:bg-surface-container"} data-name={"Aceh Gayo Single Origin 250g"} data-sku={"KN-BNS-12"} data-status={"Active"}>
                      <TableCell className={"px-lg py-md"}>
                        <div className={"flex items-center gap-md"}>
                          <DesignImage src={"https://lh3.googleusercontent.com/aida/ALJJyrA1zsyDM8onebRYDEzzsMfXzYRODsZz-Lf47BL6ydeWQb7yfB5JjoEyE-uhdYWfIT6KxEGEE-8Y5Lko_K3YoAWEBwhDkXllTLNq725sYwe4slJeGFX6AQBcVUX-fl6-BTr4If-fcxwhUyjqJLCQAJanECCeedXlbsgjpyHeqYXUIahAp03T8n6nlQUcKbaKx1Do_g5xE0e0Uluos8-5fKpBCPPhkYHFxgUMQHrxveuSXnEibJKt"} alt={"Aceh Gayo Single Origin 250g"} className={"w-11 h-11 rounded object-cover border border-border shrink-0"} />
                          <Link href={"/admin/products/v60-dripper/edit"} className={"font-label text-label-lg text-on-surface hover:text-primary-dark hover:underline"}>
                            {"Aceh Gayo Single Origin 250g"}
                          </Link>
                        </div>
                      </TableCell>
                      <TableCell className={"px-lg py-md"}>
                        <p className={"font-mono text-mono-md text-on-surface"}>
                          {"KN-BNS-12"}
                        </p>
                        <p className={"text-body-sm text-text-secondary"}>
                          {"Beverages"}
                        </p>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface tabular-nums"}>
                        {"Rp 115.000"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-sm text-text-secondary tabular-nums"}>
                        {"64 in stock · 64 sold"}
                      </TableCell>
                      <TableCell className={"px-lg py-md col-pub"}>
                        <span className={"px-sm py-xs rounded-full bg-primary-surface text-on-primary-surface font-label text-label-sm"}>
                          {"Active"}
                        </span>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-right"}>
                        <div className={"inline-flex items-center gap-xs"}>
                          <Link href={"/admin/products/v60-dripper/edit"} className={"h-9 px-md inline-flex items-center rounded border border-border bg-surface text-label-md font-label text-on-surface hover:bg-surface-container"}>
                            {"Edit"}
                          </Link>
                          <Button type={"button"} className={"btn-toggle-pub h-9 px-md rounded border border-border bg-surface text-label-md font-label text-text-secondary hover:bg-surface-container"} variant={"ghost"}>
                            {"Deactivate"}
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                    <TableRow className={"sp-row hover:bg-surface-container"} data-name={"Cold Brew Carafe 1000ml"} data-sku={"KN-CBC-08"} data-status={"Draft"}>
                      <TableCell className={"px-lg py-md"}>
                        <div className={"flex items-center gap-md"}>
                          <DesignImage src={"https://lh3.googleusercontent.com/aida/ALJJyrAdCuRZKv_Tg46CGzDnGKze4KHofnaC2a4OydkoUneVSQudQ0lkm9xTb1iQWNFtrwaJhh9zNkn9Izj711Jh_4jc5xX4S_PV3jDFW0skFKlQTIc1kdYPJFtNlXHZakDLfaKfng6GxJUKDxlAaj3tfI-BxONyzR8_ZLaFoxyP0M59-4UUzvfkD3SsfUmCH5SaYKbIaxm94iDninVnTypneKpSmDoyauVu99Oh7zwgaNShpK89jdiI9EtfyjtO_Ijy"} alt={"Cold Brew Carafe 1000ml"} className={"w-11 h-11 rounded object-cover border border-border shrink-0"} />
                          <Link href={"/admin/products/v60-dripper/edit"} className={"font-label text-label-lg text-on-surface hover:text-primary-dark hover:underline"}>
                            {"Cold Brew Carafe 1000ml"}
                          </Link>
                        </div>
                      </TableCell>
                      <TableCell className={"px-lg py-md"}>
                        <p className={"font-mono text-mono-md text-on-surface"}>
                          {"KN-CBC-08"}
                        </p>
                        <p className={"text-body-sm text-text-secondary"}>
                          {"Home & Living"}
                        </p>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-md text-on-surface tabular-nums"}>
                        {"Rp 210.000"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-sm text-text-secondary tabular-nums"}>
                        {"25 in stock · 0 sold"}
                      </TableCell>
                      <TableCell className={"px-lg py-md col-pub"}>
                        <span className={"px-sm py-xs rounded-full bg-surface-container border border-border text-text-secondary font-label text-label-sm"}>
                          {"Draft"}
                        </span>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-right"}>
                        <div className={"inline-flex items-center gap-xs"}>
                          <Button type={"button"} className={"btn-toggle-pub h-9 px-md rounded bg-primary-dark text-on-primary-dark font-label text-label-md hover:bg-primary-hover"} variant={"ghost"}>
                            {"Publish"}
                          </Button>
                          <Link href={"/admin/products/v60-dripper/edit"} className={"h-9 px-md inline-flex items-center rounded border border-border bg-surface text-label-md font-label text-on-surface hover:bg-surface-container"}>
                            {"Edit"}
                          </Link>
                          <Button type={"button"} className={"btn-delete-prod h-9 px-md rounded border border-border bg-surface text-label-md font-label text-on-error-surface hover:bg-error-surface"} variant={"ghost"}>
                            {"Delete"}
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </Card>
          </main>
        </div>
      </div>
    </div>
  )
}
