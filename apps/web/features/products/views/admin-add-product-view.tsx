import { DesignIcon, DesignImage } from "@/components/design-image-and-icon"
import { AdminProductsSidebar } from "@/components/layout/admin-products-sidebar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import Link from "next/link"

export function AdminAddProductView() {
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
              <span className={"font-label text-label-lg text-on-surface"}>
                {"Add New Product"}
              </span>
            </nav>
            <div className={"flex items-center gap-sm"}>
              <Link href={"/admin/notifications"} aria-label={"Notifications"} className={"relative inline-flex items-center justify-center w-11 h-11 rounded border border-border bg-surface text-on-surface hover:bg-surface-container"}>
                <DesignIcon className={"w-5 h-5"} aria-hidden={"true"} name={"bell"} />
              </Link>
            </div>
          </header>
          <main className={"flex-1 p-xl lg:p-2xl flex flex-col gap-xl max-w-4xl"}>
            <div>
              <h1 className={"font-headline text-headline-lg text-on-surface"}>
                {"Add New Product"}
              </h1>
              <p className={"text-body-md text-text-secondary"}>
                {"Create and publish a new product directly to the BuyBuy Official Storefront."}
              </p>
            </div>
            <div id={"add-feedback"} hidden role={"status"} className={"p-lg rounded border border-success bg-success-surface text-on-success-surface font-label text-label-lg"} />
            <Card className={"py-0 p-xl rounded-md border border-border bg-surface flex flex-col gap-lg"}>
              <h2 className={"font-title text-title-lg text-on-surface"}>
                {"Basic Information"}
              </h2>
              <div className={"grid grid-cols-1 gap-lg"}>
                <label className={"flex flex-col gap-sm"}>
                  <span className={"font-label text-label-md text-on-surface"}>
                    {"Product Name"}
                  </span>
                  <Input type={"text"} placeholder={"e.g. Pour-Over Ceramic Dripper V60 Set"} className={"h-11 px-md rounded border border-border bg-surface text-body-md text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} />
                </label>
                <label className={"flex flex-col gap-sm"}>
                  <span className={"font-label text-label-md text-on-surface"}>
                    {"Category"}
                  </span>
                  <select className={"h-11 px-md rounded border border-border bg-surface text-body-md text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"}>
                    <option>
                      {"Home & Living"}
                    </option>
                    <option>
                      {"Electronics"}
                    </option>
                    <option>
                      {"Beverages"}
                    </option>
                    <option>
                      {"Fashion"}
                    </option>
                    <option>
                      {"Bags & Travel"}
                    </option>
                  </select>
                </label>
                <label className={"flex flex-col gap-sm"}>
                  <span className={"font-label text-label-md text-on-surface"}>
                    {"Product Description"}
                  </span>
                  <Textarea rows={4} placeholder={"Describe materials, dimensions, included accessories, and care instructions..."} className={"p-md rounded border border-border bg-surface text-body-md text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} />
                </label>
              </div>
            </Card>
            <Card className={"py-0 p-xl rounded-md border border-border bg-surface flex flex-col gap-lg"}>
              <div>
                <h2 className={"font-title text-title-lg text-on-surface"}>
                  {"Product Images"}
                </h2>
                <p className={"text-body-sm text-text-secondary"}>
                  {"Upload up to 5 square photos for the storefront gallery."}
                </p>
              </div>
              <div className={"grid grid-cols-2 sm:grid-cols-4 gap-md"}>
                <div className={"relative aspect-square rounded border border-border bg-surface-container overflow-hidden"}>
                  <DesignImage src={"/images/design/790a4a2a9625.png"} alt={"Primary product preview"} className={"w-full h-full object-cover"} />
                  <span className={"absolute top-2 left-2 px-sm py-0.5 rounded bg-on-surface/80 text-surface font-label text-label-sm"}>
                    {"Cover"}
                  </span>
                </div>
                <label className={"aspect-square rounded border border-dashed border-outline bg-surface-container hover:border-primary flex flex-col items-center justify-center gap-xs text-text-secondary cursor-pointer"}>
                  <DesignIcon className={"w-6 h-6"} aria-hidden={"true"} name={"image-plus"} />
                  <span className={"font-label text-label-sm"}>
                    {"Add Image"}
                  </span>
                  <input type={"file"} accept={"image/*"} multiple className={"hidden"} />
                </label>
              </div>
            </Card>
            <Card className={"py-0 p-xl rounded-md border border-border bg-surface flex flex-col gap-lg"}>
              <h2 className={"font-title text-title-lg text-on-surface"}>
                {"Pricing & Inventory"}
              </h2>
              <div className={"grid grid-cols-1 sm:grid-cols-3 gap-lg"}>
                <label className={"flex flex-col gap-sm"}>
                  <span className={"font-label text-label-md text-on-surface"}>
                    {"SKU"}
                  </span>
                  <Input type={"text"} placeholder={"e.g. KN-V60-02"} className={"h-11 px-md rounded border border-border bg-surface font-mono text-mono-md text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} />
                </label>
                <label className={"flex flex-col gap-sm"}>
                  <span className={"font-label text-label-md text-on-surface"}>
                    {"Selling Price (IDR)"}
                  </span>
                  <Input type={"number"} placeholder={"285000"} className={"h-11 px-md rounded border border-border bg-surface text-body-md text-on-surface tabular-nums focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} />
                </label>
                <label className={"flex flex-col gap-sm"}>
                  <span className={"font-label text-label-md text-on-surface"}>
                    {"Initial Stock"}
                  </span>
                  <Input type={"number"} placeholder={"40"} className={"h-11 px-md rounded border border-border bg-surface text-body-md text-on-surface tabular-nums focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} />
                </label>
              </div>
            </Card>
            <Card className={"py-0 p-xl rounded-md border border-border bg-surface flex flex-col gap-lg"}>
              <h2 className={"font-title text-title-lg text-on-surface"}>
                {"Shipping Specifications"}
              </h2>
              <div className={"grid grid-cols-2 sm:grid-cols-4 gap-lg"}>
                <label className={"flex flex-col gap-sm"}>
                  <span className={"font-label text-label-md text-on-surface"}>
                    {"Weight (grams)"}
                  </span>
                  <Input type={"number"} placeholder={"850"} className={"h-11 px-md rounded border border-border bg-surface text-body-md text-on-surface tabular-nums focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} />
                </label>
                <label className={"flex flex-col gap-sm"}>
                  <span className={"font-label text-label-md text-on-surface"}>
                    {"Length (cm)"}
                  </span>
                  <Input type={"number"} placeholder={"20"} className={"h-11 px-md rounded border border-border bg-surface text-body-md text-on-surface tabular-nums focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} />
                </label>
                <label className={"flex flex-col gap-sm"}>
                  <span className={"font-label text-label-md text-on-surface"}>
                    {"Width (cm)"}
                  </span>
                  <Input type={"number"} placeholder={"16"} className={"h-11 px-md rounded border border-border bg-surface text-body-md text-on-surface tabular-nums focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} />
                </label>
                <label className={"flex flex-col gap-sm"}>
                  <span className={"font-label text-label-md text-on-surface"}>
                    {"Height (cm)"}
                  </span>
                  <Input type={"number"} placeholder={"18"} className={"h-11 px-md rounded border border-border bg-surface text-body-md text-on-surface tabular-nums focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} />
                </label>
              </div>
            </Card>
            <div className={"flex flex-wrap items-center justify-end gap-md pb-xl"}>
              <Link href={"/admin/products"} className={"h-11 px-lg inline-flex items-center rounded border border-border bg-surface text-on-surface font-label text-label-lg hover:bg-surface-container"}>
                {"Cancel"}
              </Link>
              <Button type={"button"} id={"btn-save-draft"} className={"h-11 px-xl rounded border border-border bg-surface text-on-surface font-label text-label-lg hover:bg-surface-container"} variant={"ghost"}>
                {"Save as Draft"}
              </Button>
              <Button type={"button"} id={"btn-publish-direct"} className={"h-11 px-xl rounded bg-primary-dark text-on-primary-dark font-label text-label-lg hover:bg-primary-hover"} variant={"ghost"}>
                {"Publish Product"}
              </Button>
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}
