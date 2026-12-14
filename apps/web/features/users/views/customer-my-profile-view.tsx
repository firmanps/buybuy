import { CustomerImagePlaceholder } from "@/components/customer-image-placeholder"
import { CustomerAccountNav } from "@/components/layout/customer-account-nav"
import { DesignIcon } from "@/components/design-image-and-icon"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import Link from "next/link"

export function CustomerMyProfileView() {
  return (
    <div className={"bg-surface-container text-on-surface font-body antialiased min-h-dvh flex flex-col"}>

      <header className={"sticky top-0 z-30 bg-surface border-b border-border"}>
        <div className={"max-w-[1280px] mx-auto px-lg lg:px-xl h-[72px] flex items-center justify-between gap-lg"}>
          <Link href={"/"} className={"flex items-center gap-sm shrink-0"}>
            <svg width={"36"} height={"36"} viewBox={"0 0 36 36"} fill={"none"} aria-hidden={"true"}>
              <rect width={"36"} height={"36"} rx={"10"} fill={"#F0F9FF"} />
              <path d={"M12 13V11C12 7.68629 14.6863 5 18 5C21.3137 5 24 7.68629 24 11V13"} stroke={"#0EA5E9"} strokeWidth={"2.2"} strokeLinecap={"round"} />
              <rect x={"8"} y={"12"} width={"20"} height={"18"} rx={"4"} fill={"#0EA5E9"} />
              <path d={"M15 16.5H18.5C19.8807 16.5 21 17.5074 21 18.75C21 19.65 20.41 20.42 19.55 20.76C20.58 21.08 21.3 21.95 21.3 23C21.3 24.3807 20.11 25.5 18.65 25.5H15V16.5Z"} stroke={"#FFFFFF"} strokeWidth={"1.8"} strokeLinejoin={"round"} />
              <path d={"M15 20.9H18.8"} stroke={"#FFFFFF"} strokeWidth={"1.8"} strokeLinecap={"round"} />
            </svg>
            <span className={"font-headline text-title-lg text-on-surface tracking-tight"}>
              {"BuyBuy"}
            </span>
          </Link>
          <nav aria-label={"Customer actions"} className={"flex items-center gap-sm"}>
            <Link href={"/cart"} aria-label={"Shopping cart, 3 items"} className={"relative inline-flex items-center justify-center w-11 h-11 rounded border border-border bg-surface text-on-surface hover:bg-surface-container"}>
              <DesignIcon className={"w-5 h-5"} aria-hidden={"true"} name={"shopping-cart"} />
              <span className={"absolute -top-1.5 -right-1.5 inline-flex items-center justify-center min-w-[20px] h-5 px-xs rounded-full bg-primary-dark text-on-primary-dark font-label text-label-sm tabular-nums"}>
                {"3"}
              </span>
            </Link>
            <Link href={"/"} className={"h-11 px-lg rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-lg inline-flex items-center"}>
              {"Storefront"}
            </Link>
          </nav>
        </div>
      </header>
      <main className={"flex-1 max-w-[1280px] w-full mx-auto px-lg lg:px-xl py-xl flex flex-col lg:flex-row gap-4 lg:gap-xl items-start"}>
        <CustomerAccountNav activeHref="/account/profile" />
        <div className={"flex-1 w-full flex flex-col gap-xl"}>
          <div id={"cp-saved"} hidden className={"p-lg rounded-md border border-success bg-success-surface text-on-success-surface flex items-center gap-sm"}>
            <DesignIcon className={"w-5 h-5 shrink-0"} aria-hidden={"true"} name={"check-circle-2"} />
            <span className={"font-label text-label-lg"}>
              {"Your profile information has been updated."}
            </span>
          </div>
          <Card className={"ring-0! rounded-md border border-border bg-surface px-4! py-4! sm:px-xl! sm:py-xl! flex flex-col gap-lg"}>
            <div className={"border-b border-border pb-md"}>
              <h1 className={"font-headline text-headline-lg text-on-surface"}>
                {"My Profile"}
              </h1>
              <p className={"text-body-md text-text-secondary"}>
                {"Manage your personal details and account security."}
              </p>
            </div>
            <div id={"cp-form"} className={"flex flex-col gap-lg"}>
              <div className={"flex items-center gap-lg"}>
                <CustomerImagePlaceholder alt={"Nadia Kusuma"} kind="avatar" className={"w-20 h-20 rounded-full object-cover border border-border"} />
                <label className={"h-11 px-lg rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-md inline-flex items-center gap-xs cursor-pointer"}>
                  <DesignIcon className={"w-4 h-4 text-primary-dark"} aria-hidden={"true"} name={"camera"} />
                  <span>
                    {"Change Avatar"}
                  </span>
                  <input type={"file"} accept={"image/*"} className={"sr-only"} />
                </label>
              </div>
              <div className={"grid grid-cols-1 sm:grid-cols-2 gap-lg"}>
                <div className={"flex flex-col gap-xs"}>
                  <label htmlFor={"cp-name"} className={"font-label text-label-md text-on-surface"}>
                    {"Full Name"}
                  </label>
                  <Input id={"cp-name"} type={"text"} className={"h-11 px-md rounded border border-border bg-surface text-body-md text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} defaultValue={"Nadia Kusuma"} />
                </div>
                <div className={"flex flex-col gap-xs"}>
                  <label htmlFor={"cp-phone"} className={"font-label text-label-md text-on-surface"}>
                    {"Phone Number"}
                  </label>
                  <Input id={"cp-phone"} type={"tel"} className={"h-11 px-md rounded border border-border bg-surface text-body-md text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} defaultValue={"+62 812-8840-1129"} />
                </div>
              </div>
              <div className={"flex flex-col gap-xs"}>
                <div className={"flex items-center gap-sm"}>
                  <label htmlFor={"cp-email"} className={"font-label text-label-md text-on-surface"}>
                    {"Email Address"}
                  </label>
                  <span className={"px-sm py-0.5 rounded-full bg-success-surface text-on-success-surface font-label text-label-sm"}>
                    {"Verified"}
                  </span>
                </div>
                <Input id={"cp-email"} type={"email"} className={"h-11 px-md rounded border border-border bg-surface text-body-md text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} defaultValue={"nadia.kusuma@mail.id"} />
              </div>
              <div className={"flex justify-end pt-sm border-t border-border"}>
                <Button type={"button"} className={"h-11 px-xl rounded bg-primary-dark text-white! hover:bg-primary-hover font-label text-label-lg"} variant={"ghost"}>
                  {"Save Changes"}
                </Button>
              </div>
            </div>
          </Card>
          <Card id={"change-password"} className={"ring-0! rounded-md border border-border bg-surface px-4! py-4! sm:px-xl! sm:py-xl! flex flex-col gap-lg"}>
            <h2 className={"font-title text-title-lg text-on-surface"}>
              {"Change Password"}
            </h2>
            <div id={"cp-pw-form"} className={"grid grid-cols-1 sm:grid-cols-3 gap-lg items-end"}>
              <div className={"flex flex-col gap-xs"}>
                <label htmlFor={"pw-cur"} className={"font-label text-label-md text-on-surface"}>
                  {"Current Password"}
                </label>
                <Input id={"pw-cur"} type={"password"} placeholder={"••••••••"} className={"h-11 px-md rounded border border-border bg-surface text-body-md focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} />
              </div>
              <div className={"flex flex-col gap-xs"}>
                <label htmlFor={"pw-new"} className={"font-label text-label-md text-on-surface"}>
                  {"New Password"}
                </label>
                <Input id={"pw-new"} type={"password"} placeholder={"••••••••"} className={"h-11 px-md rounded border border-border bg-surface text-body-md focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} />
              </div>
              <Button type={"button"} className={"h-11 px-lg rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-lg"} variant={"ghost"}>
                {"Update Password"}
              </Button>
            </div>
          </Card>
        </div>
      </main>
    </div>
  )
}
