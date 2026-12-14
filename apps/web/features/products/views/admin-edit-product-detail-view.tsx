import { DesignIcon, DesignImage } from "@/components/design-image-and-icon"
import { AdminProductsSidebar } from "@/components/layout/admin-products-sidebar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import Link from "next/link"

export function AdminEditProductDetailView() {
  return (
    <div className={"bg-surface-container text-on-surface font-body antialiased min-h-dvh flex flex-col"}>

      <div className={"flex flex-1 min-h-dvh"} data-stitch-vh={"min-h-dvh===min-h-screen"}>
        <AdminProductsSidebar />
        <div className={"flex-1 flex flex-col min-w-0"}>
          <header className={"h-16 bg-surface border-b border-border px-xl flex items-center justify-between gap-lg"}>
            <nav aria-label={"Breadcrumb"} className={"flex items-center gap-sm text-body-md"}>
              <Link href={"/admin/products"} className={"inline-flex items-center gap-xs text-text-secondary hover:text-on-surface"}>
                <DesignIcon className={"w-4 h-4"} aria-hidden={"true"} name={"arrow-left"} />
                <span>
                  {"Products"}
                </span>
              </Link>
              <DesignIcon className={"w-4 h-4 text-text-secondary"} aria-hidden={"true"} name={"chevron-right"} />
              <span className={"font-mono text-mono-md text-on-surface"}>
                {"KN-V60-01"}
              </span>
            </nav>
          </header>
          <main className={"flex-1 p-xl lg:p-2xl flex flex-col gap-xl"}>
            <div id={"edit-feedback"} hidden role={"status"} className={"p-lg rounded border border-success bg-success-surface text-on-success-surface font-label text-label-lg"} />
            <div className={"grid grid-cols-1 lg:grid-cols-12 gap-xl"}>
              <div className={"lg:col-span-8 flex flex-col gap-xl"}>
                <Card className={"py-0 p-xl rounded-md border border-border bg-surface flex flex-col gap-lg"}>
                  <h1 className={"font-title text-title-lg text-on-surface"}>
                    {"Edit Product Information"}
                  </h1>
                  <label className={"flex flex-col gap-sm"}>
                    <span className={"font-label text-label-md text-on-surface"}>
                      {"Product Name"}
                    </span>
                    <Input type={"text"} className={"h-11 px-md rounded border border-border bg-surface text-body-md text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} defaultValue={"Pour-Over Ceramic Dripper V60 Set"} />
                  </label>
                  <label className={"flex flex-col gap-sm"}>
                    <span className={"font-label text-label-md text-on-surface"}>
                      {"Category"}
                    </span>
                    <select className={"h-11 px-md rounded border border-border bg-surface text-body-md text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} defaultValue={"Home & Living"}>
                      <option>
                        {"Home & Living"}
                      </option>
                      <option>
                        {"Electronics"}
                      </option>
                      <option>
                        {"Beverages"}
                      </option>
                    </select>
                  </label>
                  <label className={"flex flex-col gap-sm"}>
                    <span className={"font-label text-label-md text-on-surface"}>
                      {"Description"}
                    </span>
                    <Textarea rows={4} className={"p-md rounded border border-border bg-surface text-body-md text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} defaultValue={"High-fired stoneware V60 dripper with spiral ribs for even extraction and 600ml borosilicate glass server. Dishwasher safe."} />
                  </label>
                  <div className={"grid grid-cols-1 sm:grid-cols-3 gap-lg pt-sm border-t border-border"}>
                    <label className={"flex flex-col gap-sm"}>
                      <span className={"font-label text-label-md text-on-surface"}>
                        {"Selling Price (IDR)"}
                      </span>
                      <Input type={"number"} className={"h-11 px-md rounded border border-border bg-surface text-body-md text-on-surface tabular-nums focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} defaultValue={"285000"} />
                    </label>
                    <label className={"flex flex-col gap-sm"}>
                      <span className={"font-label text-label-md text-on-surface"}>
                        {"Available Stock"}
                      </span>
                      <Input type={"number"} className={"h-11 px-md rounded border border-border bg-surface text-body-md text-on-surface tabular-nums focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} defaultValue={"42"} />
                    </label>
                    <label className={"flex flex-col gap-sm"}>
                      <span className={"font-label text-label-md text-on-surface"}>
                        {"Weight (grams)"}
                      </span>
                      <Input type={"number"} className={"h-11 px-md rounded border border-border bg-surface text-body-md text-on-surface tabular-nums focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} defaultValue={"850"} />
                    </label>
                  </div>
                  <div className={"flex flex-wrap items-center justify-end gap-sm pt-md border-t border-border"}>
                    <Link href={"/admin/products"} className={"h-11 px-lg inline-flex items-center rounded border border-border bg-surface text-on-surface font-label text-label-lg hover:bg-surface-container"}>
                      {"Cancel"}
                    </Link>
                    <Button type={"button"} id={"btn-save-draft"} className={"h-11 px-lg rounded border border-border bg-surface text-on-surface font-label text-label-lg hover:bg-surface-container"} variant={"ghost"}>
                      {"Save as Draft"}
                    </Button>
                    <Button type={"button"} id={"btn-save-publish"} className={"h-11 px-xl rounded bg-primary-dark text-on-primary-dark font-label text-label-lg hover:bg-primary-hover"} variant={"ghost"}>
                      {"Save & Publish"}
                    </Button>
                  </div>
                </Card>
              </div>
              <div className={"lg:col-span-4 flex flex-col gap-xl"}>
                <Card className={"py-0 p-xl rounded-md border border-border bg-surface flex flex-col gap-md"}>
                  <h2 className={"font-title text-title-lg text-on-surface"}>
                    {"Publication Status"}
                  </h2>
                  <dl className={"flex flex-col gap-md text-body-md"}>
                    <div className={"flex justify-between items-center"}>
                      <dt className={"text-text-secondary"}>
                        {"Visibility"}
                      </dt>
                      <dd>
                        <span id={"ep-pub-badge"} className={"px-sm py-xs rounded-full bg-primary-surface text-on-primary-surface font-label text-label-sm"}>
                          {"Active (Live)"}
                        </span>
                      </dd>
                    </div>
                    <div className={"flex justify-between items-center"}>
                      <dt className={"text-text-secondary"}>
                        {"SKU"}
                      </dt>
                      <dd className={"font-mono text-mono-md text-on-surface"}>
                        {"KN-V60-01"}
                      </dd>
                    </div>
                    <div className={"flex justify-between items-center"}>
                      <dt className={"text-text-secondary"}>
                        {"Units Sold"}
                      </dt>
                      <dd className={"font-label text-label-md text-on-surface tabular-nums"}>
                        {"142"}
                      </dd>
                    </div>
                    <div className={"flex justify-between items-center"}>
                      <dt className={"text-text-secondary"}>
                        {"Last Updated"}
                      </dt>
                      <dd className={"font-label text-label-md text-on-surface tabular-nums"}>
                        {"11 Dec 2026"}
                      </dd>
                    </div>
                  </dl>
                </Card>
                <Card className={"py-0 p-xl rounded-md border border-border bg-surface flex flex-col gap-md"}>
                  <h2 className={"font-title text-title-lg text-on-surface"}>
                    {"Storefront Preview"}
                  </h2>
                  <DesignImage src={"/images/design/790a4a2a9625.png"} alt={"Pour-Over Ceramic Dripper V60 Set"} className={"w-full aspect-square rounded object-cover border border-border"} />
                  <Link href={"/products/v60-dripper"} className={"h-11 px-md rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-md inline-flex items-center justify-center gap-xs"}>
                    <DesignIcon className={"w-4 h-4 text-primary-dark"} aria-hidden={"true"} name={"external-link"} />
                    <span>
                      {"View on Storefront"}
                    </span>
                  </Link>
                </Card>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}
