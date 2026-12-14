import { DesignIcon, DesignImage } from "@/components/design-image-and-icon"
import { CustomerOrderHeader } from "@/components/layout/customer-order-header"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import Link from "next/link"

export function CustomerProductReviewView() {
  return (
    <div className={"bg-surface-container text-on-surface font-body antialiased min-h-dvh flex flex-col"}>

      <CustomerOrderHeader />
      <main className={"flex-1 max-w-2xl w-full mx-auto px-lg lg:px-xl py-xl flex flex-col gap-xl"}>
        <div>
          <h1 className={"font-headline text-headline-lg text-on-surface"}>
            {"Write a Product Review"}
          </h1>
          <p className={"text-body-md text-text-secondary"}>
            {"Order "}
            <span className={"font-mono text-on-surface"}>
              {"INV-20261208-8612"}
            </span>
            {" · Completed purchase"}
          </p>
        </div>
        <div id={"rev-form"} className={"rounded-md border border-border bg-surface p-xl flex flex-col gap-xl"}>
          <div className={"flex items-center gap-md p-md rounded bg-surface-container border border-border"}>
            <DesignImage src={"/images/design/790a4a2a9625.png"} alt={"Pour-Over Ceramic Dripper V60 Set"} className={"w-16 h-16 rounded object-cover border border-border shrink-0"} />
            <div className={"flex flex-col"}>
              <span className={"font-title text-title-md text-on-surface"}>
                {"Pour-Over Ceramic Dripper V60 Set"}
              </span>
              <span className={"text-body-sm text-text-secondary"}>
                {"BuyBuy Official Store · Rp 285.000"}
              </span>
            </div>
          </div>
          <div className={"flex flex-col gap-sm"}>
            <span className={"font-label text-label-md text-on-surface"}>
              {"Your Rating"}
            </span>
            <div className={"flex flex-wrap items-center gap-1.5 sm:gap-2"} role={"radiogroup"} aria-label={"Star rating"}>
              <Button type={"button"} className={"rev-star size-9 sm:size-11 rounded border border-border bg-surface text-on-warning-surface text-title-lg"} data-val={"1"} variant={"ghost"}>
                {"★"}
              </Button>
              <Button type={"button"} className={"rev-star size-9 sm:size-11 rounded border border-border bg-surface text-on-warning-surface text-title-lg"} data-val={"2"} variant={"ghost"}>
                {"★"}
              </Button>
              <Button type={"button"} className={"rev-star size-9 sm:size-11 rounded border border-border bg-surface text-on-warning-surface text-title-lg"} data-val={"3"} variant={"ghost"}>
                {"★"}
              </Button>
              <Button type={"button"} className={"rev-star size-9 sm:size-11 rounded border border-border bg-surface text-on-warning-surface text-title-lg"} data-val={"4"} variant={"ghost"}>
                {"★"}
              </Button>
              <Button type={"button"} className={"rev-star size-9 sm:size-11 rounded border border-primary bg-primary-surface text-on-warning-surface text-title-lg"} data-val={"5"} variant={"ghost"}>
                {"★"}
              </Button>
              <span id={"rev-rating-label"} className={"font-label text-label-md text-on-surface w-full pt-1 sm:ml-2 sm:w-auto sm:pt-0"}>
                {"5 / 5 Stars"}
              </span>
            </div>
          </div>
          <div className={"flex flex-col gap-xs"}>
            <label htmlFor={"rev-text"} className={"font-label text-label-md text-on-surface"}>
              {"Your Review"}
            </label>
            <Textarea id={"rev-text"} rows={4} required placeholder={"Share your experience with build quality, packaging, and delivery..."} className={"p-md rounded border border-border bg-surface text-body-md text-on-surface placeholder:text-text-secondary focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} />
          </div>
          <div className={"flex flex-col gap-xs"}>
            <span className={"font-label text-label-md text-on-surface"}>
              {"Product Photo (Optional)"}
            </span>
            <label className={"h-11 px-lg rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-md inline-flex items-center gap-sm w-fit cursor-pointer"}>
              <DesignIcon className={"w-4 h-4 text-primary-dark"} aria-hidden={"true"} name={"camera"} />
              <span>
                {"Upload Photo"}
              </span>
              <input type={"file"} accept={"image/*"} className={"sr-only"} />
            </label>
          </div>
          <div className={"flex items-center justify-end gap-sm pt-md border-t border-border"}>
            <Link href={"/orders"} className={"h-11 px-lg rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-lg inline-flex items-center"}>
              {"Cancel"}
            </Link>
            <Button type={"button"} className={"h-11 px-xl rounded bg-primary-dark text-white! hover:bg-primary-hover font-label text-label-lg"} variant={"ghost"}>
              {"Submit Review"}
            </Button>
          </div>
        </div>
        <Card id={"rev-success"} hidden className={"ring-0! rounded-md border border-border bg-surface px-2xl! py-2xl! text-center flex flex-col items-center gap-lg"}>
          <span className={"w-14 h-14 rounded-full bg-success-surface text-on-success-surface flex items-center justify-center"}>
            <DesignIcon className={"w-8 h-8"} aria-hidden={"true"} name={"check-circle-2"} />
          </span>
          <h2 className={"font-headline text-headline-lg text-on-surface"}>
            {"Thank You for Your Review!"}
          </h2>
          <p className={"text-body-md text-text-secondary max-w-md"}>
            {"Your feedback has been published on the product page to help other BuyBuy shoppers."}
          </p>
          <div className={"flex flex-wrap items-center justify-center gap-md"}>
            <Link href={"/products/v60-dripper"} className={"h-11 px-xl rounded bg-primary-dark text-on-primary-dark hover:bg-primary-hover font-label text-label-lg inline-flex items-center"}>
              {"View Product"}
            </Link>
            <Link href={"/orders"} className={"h-11 px-xl rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-lg inline-flex items-center"}>
              {"Back to My Orders"}
            </Link>
          </div>
        </Card>
      </main>
    </div>
  )
}
