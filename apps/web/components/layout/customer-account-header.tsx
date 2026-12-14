import Link from "next/link"

export function CustomerAccountHeader() {
  return (
    <header className={"sticky top-0 z-30 bg-surface border-b border-border"}>
      <div className={"max-w-[1280px] mx-auto px-lg lg:px-xl h-[72px] flex items-center justify-between gap-lg"}>
        <Link className={"flex items-center gap-sm shrink-0"} href={"/"}>
          <svg aria-hidden={"true"} fill={"none"} height={"36"} viewBox={"0 0 36 36"} width={"36"}>
            <rect fill={"#F0F9FF"} height={"36"} rx={"10"} width={"36"} />
            <path d={"M12 13V11C12 7.68629 14.6863 5 18 5C21.3137 5 24 7.68629 24 11V13"} stroke={"#0EA5E9"} strokeLinecap={"round"} strokeWidth={"2.2"} />
            <rect fill={"#0EA5E9"} height={"18"} rx={"4"} width={"20"} x={"8"} y={"12"} />
            <path d={"M15 16.5H18.5C19.8807 16.5 21 17.5074 21 18.75C21 19.65 20.41 20.42 19.55 20.76C20.58 21.08 21.3 21.95 21.3 23C21.3 24.3807 20.11 25.5 18.65 25.5H15V16.5Z"} stroke={"#FFFFFF"} strokeLinejoin={"round"} strokeWidth={"1.8"} />
            <path d={"M15 20.9H18.8"} stroke={"#FFFFFF"} strokeLinecap={"round"} strokeWidth={"1.8"} />
          </svg>
          <span className={"font-headline text-title-lg text-on-surface tracking-tight"}>
            {"BuyBuy"}
          </span>
        </Link>
        <Link className={"h-11 px-lg rounded border border-border bg-surface text-on-surface hover:bg-surface-container font-label text-label-lg inline-flex items-center"} href={"/"}>
          {"Storefront"}
        </Link>
      </div>
    </header>
  )
}
