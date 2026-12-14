import { CustomerAccountNav } from "@/components/layout/customer-account-nav"
import { DesignIcon } from "@/components/design-image-and-icon"
import { CustomerAccountHeader } from "@/components/layout/customer-account-header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export function CustomerAddressManagementView() {
  return (
    <div className={"bg-surface-container text-on-surface font-body antialiased min-h-dvh flex flex-col"}>

      <CustomerAccountHeader />
      <main className={"flex-1 max-w-[1280px] w-full mx-auto px-lg lg:px-xl py-xl flex flex-col lg:flex-row gap-4 lg:gap-xl items-start"}>
        <CustomerAccountNav activeHref="/account/addresses" />
        <div className={"flex-1 w-full flex flex-col gap-xl"}>
          <div className={"flex flex-wrap items-center justify-between gap-md"}>
            <div>
              <h1 className={"font-headline text-headline-lg text-on-surface"}>
                {"Shipping Addresses"}
              </h1>
              <p className={"text-body-md text-text-secondary"}>
                {"Manage your saved Indonesian delivery addresses."}
              </p>
            </div>
            <Button type={"button"} id={"btn-add-addr"} className={"h-11 px-xl rounded bg-primary-dark text-white! hover:bg-primary-hover font-label text-label-lg inline-flex items-center gap-sm"} variant={"ghost"}>
              <DesignIcon className={"w-4 h-4"} aria-hidden={"true"} name={"plus"} />
              <span>
                {"Add New Address"}
              </span>
            </Button>
          </div>
          <div id={"addr-list"} className={"flex flex-col gap-lg"}>
            <article className={"addr-card rounded-md border-2 border-primary bg-surface p-xl flex flex-wrap items-start justify-between gap-lg"}>
              <div className={"flex flex-col gap-xs max-w-xl"}>
                <div className={"flex flex-wrap items-center gap-sm"}>
                  <span className={"font-title text-title-md text-on-surface"}>
                    {"Nadia Kusuma"}
                  </span>
                  <span className={"px-sm py-0.5 rounded-full bg-primary-surface text-on-primary-surface font-label text-label-sm"}>
                    {"Home"}
                  </span>
                  <span className={"px-sm py-0.5 rounded-full bg-success-surface text-on-success-surface font-label text-label-sm"}>
                    {"Default"}
                  </span>
                </div>
                <span className={"text-body-sm text-text-secondary"}>
                  {"+62 812-8840-1129"}
                </span>
                <p className={"text-body-md text-text-secondary"}>
                  {"Jl. Kemang Raya No. 45B, Bangka, Mampang Prapatan, Kota Jakarta Selatan, DKI Jakarta 12730"}
                </p>
              </div>
              <div className={"flex items-center gap-sm"}>
                <Button type={"button"} className={"btn-edit-addr h-9 px-md rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-md"} variant={"ghost"}>
                  {"Edit"}
                </Button>
              </div>
            </article>
            <article className={"addr-card rounded-md border border-border bg-surface p-xl flex flex-wrap items-start justify-between gap-lg"}>
              <div className={"flex flex-col gap-xs max-w-xl"}>
                <div className={"flex flex-wrap items-center gap-sm"}>
                  <span className={"font-title text-title-md text-on-surface"}>
                    {"Nadia Kusuma"}
                  </span>
                  <span className={"px-sm py-0.5 rounded-full bg-surface-container text-text-secondary font-label text-label-sm"}>
                    {"Office"}
                  </span>
                </div>
                <span className={"text-body-sm text-text-secondary"}>
                  {"+62 812-8840-1129"}
                </span>
                <p className={"text-body-md text-text-secondary"}>
                  {"Menara Sudirman Lt. 12, Jl. Jend. Sudirman Kav. 60, Senayan, Kebayoran Baru, Kota Jakarta Selatan, DKI Jakarta 12190"}
                </p>
              </div>
              <div className={"flex items-center gap-sm"}>
                <Button type={"button"} className={"h-9 px-md rounded border border-border bg-surface text-primary-dark hover:bg-primary-surface font-label text-label-md"} variant={"ghost"}>
                  {"Set as Default"}
                </Button>
                <Button type={"button"} className={"btn-edit-addr h-9 px-md rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-md"} variant={"ghost"}>
                  {"Edit"}
                </Button>
                <Button type={"button"} className={"btn-del-addr h-9 px-md rounded border border-border bg-surface text-on-error-surface hover:bg-error-surface font-label text-label-md"} variant={"ghost"}>
                  {"Delete"}
                </Button>
              </div>
            </article>
          </div>
        </div>
      </main>
      <div id={"addr-dialog"} hidden className={"fixed inset-0 z-50 bg-on-surface/40 flex items-center justify-center p-lg"} role={"dialog"} aria-modal={"true"} aria-labelledby={"addr-dialog-title"}>
        <div id={"addr-form"} className={"w-full max-w-lg rounded-md border border-border bg-surface p-xl flex flex-col gap-md"}>
          <div className={"flex items-center justify-between"}>
            <h2 id={"addr-dialog-title"} className={"font-title text-title-lg text-on-surface"}>
              {"Add Shipping Address"}
            </h2>
            <Button type={"button"} id={"addr-dlg-close"} aria-label={"Close"} className={"w-9 h-9 rounded border border-border flex items-center justify-center"} variant={"ghost"}>
              <DesignIcon className={"w-4 h-4"} aria-hidden={"true"} name={"x"} />
            </Button>
          </div>
          <div className={"grid grid-cols-1 sm:grid-cols-2 gap-md"}>
            <Input id={"f-rec"} type={"text"} required placeholder={"Recipient Name"} className={"h-11 px-md rounded border border-border bg-surface text-body-md focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} />
            <Input id={"f-phone"} type={"tel"} required placeholder={"Phone Number (+62...)"} className={"h-11 px-md rounded border border-border bg-surface text-body-md focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} />
            <Input id={"f-prov"} type={"text"} required placeholder={"Province (e.g., DKI Jakarta)"} className={"h-11 px-md rounded border border-border bg-surface text-body-md focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} />
            <Input id={"f-city"} type={"text"} required placeholder={"City / Regency"} className={"h-11 px-md rounded border border-border bg-surface text-body-md focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} />
            <Input id={"f-dist"} type={"text"} required placeholder={"District (Kecamatan)"} className={"h-11 px-md rounded border border-border bg-surface text-body-md focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} />
            <Input id={"f-zip"} type={"text"} required placeholder={"Postal Code"} className={"h-11 px-md rounded border border-border bg-surface text-body-md focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} />
          </div>
          <Input id={"f-label"} type={"text"} placeholder={"Address Label (Home, Office, etc.)"} className={"h-11 px-md rounded border border-border bg-surface text-body-md focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} />
          <Textarea id={"f-detail"} rows={2} required placeholder={"Detailed street address, building, house number..."} className={"p-md rounded border border-border bg-surface text-body-md focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} />
          <label className={"inline-flex items-center gap-sm text-body-md"}>
            <input type={"checkbox"} className={"w-4 h-4 rounded border-border text-primary-dark focus:ring-primary"} />
            <span>
              {"Set as default shipping address"}
            </span>
          </label>
          <div className={"flex justify-end gap-sm pt-sm border-t border-border"}>
            <Button type={"button"} id={"addr-dlg-cancel"} className={"h-11 px-lg rounded border border-border bg-surface text-on-surface font-label text-label-lg"} variant={"ghost"}>
              {"Cancel"}
            </Button>
            <Button type={"button"} className={"h-11 px-xl rounded bg-primary-dark text-white! hover:bg-primary-hover font-label text-label-lg"} variant={"ghost"}>
              {"Save Address"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
