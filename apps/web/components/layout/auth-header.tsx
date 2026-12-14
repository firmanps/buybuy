import { DesignIcon } from "@/components/design-image-and-icon"
import Link from "next/link"

export function AuthHeader() {
  return (
    <header className={"bg-surface border-b border-border px-lg lg:px-xl py-md"}>
      <div className={"max-w-[1280px] mx-auto flex flex-wrap items-center justify-between gap-md"}>
        <Link className={"flex items-center gap-sm"} href={"/"}>
          <svg aria-hidden={"true"} fill={"none"} height={"32"} viewBox={"0 0 36 36"} width={"32"}>
            <rect fill={"#F0F9FF"} height={"36"} rx={"10"} width={"36"} />
            <path d={"M12 13V11C12 7.68629 14.6863 5 18 5C21.3137 5 24 7.68629 24 11V13"} stroke={"#0EA5E9"} strokeLinecap={"round"} strokeWidth={"2.2"} />
            <rect fill={"#0EA5E9"} height={"18"} rx={"4"} width={"20"} x={"8"} y={"12"} />
            <path d={"M15 16.5H18.5C19.8807 16.5 21 17.5074 21 18.75C21 19.65 20.41 20.42 19.55 20.76C20.58 21.08 21.3 21.95 21.3 23C21.3 24.3807 20.11 25.5 18.65 25.5H15V16.5Z"} stroke={"#FFFFFF"} strokeLinejoin={"round"} strokeWidth={"1.8"} />
            <path d={"M15 20.9H18.8"} stroke={"#FFFFFF"} strokeLinecap={"round"} strokeWidth={"1.8"} />
          </svg>
          <span className={"font-headline text-title-lg text-on-surface"}>
            {"BuyBuy"}
          </span>
        </Link>
        <Link className={"inline-flex items-center gap-xs font-label text-label-lg text-on-primary-surface hover:underline"} href={"/login"}>
          <DesignIcon aria-hidden={"true"} className={"w-4 h-4"} name={"arrow-left"} />
          <span>
            {"Back to Sign In"}
          </span>
        </Link>
      </div>
    </header>
  )
}
