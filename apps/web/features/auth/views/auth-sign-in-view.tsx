import { DesignIcon } from "@/components/design-image-and-icon"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import Link from "next/link"

export function AuthSignInView() {
  return (
    <div className={"bg-surface-container text-on-surface font-body antialiased min-h-dvh flex flex-col"}>
      <header className={"bg-surface border-b border-border px-lg lg:px-xl py-md"}>
        <div className={"max-w-[1280px] mx-auto flex flex-wrap items-center justify-between gap-md"}>
          <Link href={"/"} className={"flex items-center gap-sm"}>
            <svg width={"32"} height={"32"} viewBox={"0 0 36 36"} fill={"none"} aria-hidden={"true"}>
              <rect width={"36"} height={"36"} rx={"10"} fill={"#F0F9FF"} />
              <path d={"M12 13V11C12 7.68629 14.6863 5 18 5C21.3137 5 24 7.68629 24 11V13"} stroke={"#0EA5E9"} strokeWidth={"2.2"} strokeLinecap={"round"} />
              <rect x={"8"} y={"12"} width={"20"} height={"18"} rx={"4"} fill={"#0EA5E9"} />
              <path d={"M15 16.5H18.5C19.8807 16.5 21 17.5074 21 18.75C21 19.65 20.41 20.42 19.55 20.76C20.58 21.08 21.3 21.95 21.3 23C21.3 24.3807 20.11 25.5 18.65 25.5H15V16.5Z"} stroke={"#FFFFFF"} strokeWidth={"1.8"} strokeLinejoin={"round"} />
              <path d={"M15 20.9H18.8"} stroke={"#FFFFFF"} strokeWidth={"1.8"} strokeLinecap={"round"} />
            </svg>
            <span className={"font-headline text-title-lg text-on-surface"}>
              {"BuyBuy"}
            </span>
          </Link>
          <Link href={"/"} className={"inline-flex items-center gap-xs font-label text-label-lg text-on-primary-surface hover:underline"}>
            <DesignIcon className={"w-4 h-4"} aria-hidden={"true"} name={"arrow-left"} />
            <span>
              {"Back to Storefront"}
            </span>
          </Link>
        </div>
      </header>
      <main className={"flex-1 flex items-center justify-center p-lg lg:p-2xl"}>
        <Card className={"py-0 w-full max-w-[440px] bg-surface border border-border rounded-md p-xl lg:p-2xl flex flex-col gap-xl"}>
          <div className={"flex flex-col gap-xs text-center items-center"}>
            <h1 data-design-text-token={"headline-md"} className={"font-headline text-headline-md text-on-surface"}>
              {"Sign in to BuyBuy"}
            </h1>
            <p data-design-text-token={"body-md"} className={"font-body text-body-md text-text-secondary"}>
              {"Access your customer account, store operations, or owner dashboard."}
            </p>
          </div>
          <div className={"flex flex-col gap-lg"}>
            <label data-component-id={"input-field-icon"} data-component-type={"input-field"} data-component-variant={"with-icon"} className={"flex flex-col gap-sm"}>
              <span data-design-text-token={"label-md"} className={"font-label text-label-md text-on-surface"}>
                {"Email address"}
              </span>
              <div className={"relative flex items-center"}>
                <span aria-hidden={"true"} className={"absolute left-md text-text-secondary pointer-events-none"}>
                  <DesignIcon className={"w-4 h-4"} name={"mail"} />
                </span>
                <Input type={"email"} placeholder={"you@example.com"} inputMode={"email"} className={"h-11 w-full pl-10 pr-md rounded border border-border bg-surface text-body-md text-on-surface placeholder:text-text-secondary focus:border-primary focus:ring-2 focus:ring-primary-light focus:outline-none transition-colors duration-state-change"} defaultValue={"nadia.kusuma@buybuy.id"} />
              </div>
            </label>
            <div className={"flex flex-col gap-sm"}>
              <div className={"flex items-center justify-between"}>
                <label htmlFor={"password-input"} className={"font-label text-label-md text-on-surface"}>
                  {"Password"}
                </label>
                <Link href={"/forgot-password"} className={"font-label text-label-md text-on-primary-surface hover:underline"}>
                  {"Forgot password?"}
                </Link>
              </div>
              <div className={"relative flex items-center"}>
                <span aria-hidden={"true"} className={"absolute left-md text-text-secondary pointer-events-none"}>
                  <DesignIcon className={"w-4 h-4"} name={"lock"} />
                </span>
                <Input id={"password-input"} type={"password"} autoComplete={"current-password"} className={"h-11 w-full pl-10 pr-11 rounded border border-border bg-surface text-body-md text-on-surface focus:border-primary focus:ring-2 focus:ring-primary-light focus:outline-none transition-colors duration-state-change"} defaultValue={"••••••••••••"} />
                <Button type={"button"} id={"toggle-pw"} aria-label={"Show password"} className={"absolute right-md text-text-secondary hover:text-on-surface"} variant={"ghost"}>
                  <DesignIcon className={"w-4 h-4"} aria-hidden={"true"} name={"eye"} />
                </Button>
              </div>
            </div>
            <label className={"flex items-center gap-sm cursor-pointer"}>
              <input type={"checkbox"} className={"w-4 h-4 rounded-sm border-border text-primary-dark focus:ring-primary"} defaultChecked />
              <span className={"text-body-md text-on-surface"}>
                {"Remember me on this device"}
              </span>
            </label>
            <Button data-component-id={"button-primary"} data-component-type={"button"} data-component-variant={"primary"} type={"button"} className={"inline-flex items-center justify-center h-11 w-full px-xl rounded bg-primary-dark text-on-primary-dark hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change"} variant={"ghost"}>
              <span data-design-text-token={"label-lg"} className={"font-label text-label-lg"}>
                {"Sign In"}
              </span>
            </Button>
            <div className={"relative flex items-center py-xs"}>
              <div className={"flex-grow border-t border-border"} />
              <span className={"px-md text-body-sm text-text-secondary"}>
                {"or continue with"}
              </span>
              <div className={"flex-grow border-t border-border"} />
            </div>
            <Link data-component-id={"button-secondary"} data-component-type={"button"} data-component-variant={"secondary"} href={"/"} className={"inline-flex items-center justify-center gap-sm h-11 w-full px-xl rounded bg-surface border border-border text-on-surface hover:bg-surface-container transition-colors duration-state-change"}>
              <svg width={"18"} height={"18"} viewBox={"0 0 24 24"} aria-hidden={"true"}>
                <path fill={"#4285F4"} d={"M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"} />
                <path fill={"#34A853"} d={"M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"} />
                <path fill={"#FBBC05"} d={"M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"} />
                <path fill={"#EA4335"} d={"M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"} />
              </svg>
              <span data-design-text-token={"label-lg"} className={"font-label text-label-lg"}>
                {"Continue with Google"}
              </span>
            </Link>
          </div>
          <p className={"text-center text-body-md text-text-secondary"}>
            {" New customer? "}
            <Link href={"/register"} className={"font-label text-label-lg text-on-primary-surface hover:underline"}>
              {"Create an account"}
            </Link>
          </p>
        </Card>
      </main>
    </div>
  )
}
