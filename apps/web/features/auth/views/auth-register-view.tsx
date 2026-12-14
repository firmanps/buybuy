import { AuthHeader } from "@/components/layout/auth-header"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import Link from "next/link"

export function AuthRegisterView() {
  return (
    <div className={"bg-surface-container text-on-surface font-body antialiased min-h-dvh flex flex-col"}>
      <AuthHeader />
      <main className={"flex-1 flex items-center justify-center p-lg lg:p-2xl"}>
        <Card className={"py-0 w-full max-w-[440px] bg-surface border border-border rounded-md p-xl lg:p-2xl flex flex-col gap-xl"}>
          <div className={"flex flex-col gap-xs text-center items-center"}>
            <h1 className={"font-headline text-headline-md text-on-surface"}>
              {"Create your customer account"}
            </h1>
            <p className={"font-body text-body-md text-text-secondary"}>
              {"Shop BuyBuy Official Store, track deliveries, and manage saved addresses."}
            </p>
          </div>
          <div id={"reg-error"} hidden className={"p-md rounded border border-error bg-error-surface text-on-error-surface text-body-sm"}>
            {" Passwords must match and be at least 6 characters. "}
          </div>
          <div id={"reg-form"} className={"flex flex-col gap-lg"}>
            <label className={"flex flex-col gap-xs"}>
              <span className={"font-label text-label-md text-on-surface"}>
                {"Full Name"}
              </span>
              <Input id={"reg-name"} type={"text"} required placeholder={"e.g., Nadia Kusuma"} className={"h-11 w-full px-md rounded border border-border bg-surface text-body-md text-on-surface placeholder:text-text-secondary focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} />
            </label>
            <label className={"flex flex-col gap-xs"}>
              <span className={"font-label text-label-md text-on-surface"}>
                {"Email Address"}
              </span>
              <Input id={"reg-email"} type={"email"} required placeholder={"you@example.com"} className={"h-11 w-full px-md rounded border border-border bg-surface text-body-md text-on-surface placeholder:text-text-secondary focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} />
            </label>
            <label className={"flex flex-col gap-xs"}>
              <span className={"font-label text-label-md text-on-surface"}>
                {"Password"}
              </span>
              <Input id={"reg-pw"} type={"password"} required placeholder={"Minimum 6 characters"} className={"h-11 w-full px-md rounded border border-border bg-surface text-body-md text-on-surface placeholder:text-text-secondary focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} />
            </label>
            <label className={"flex flex-col gap-xs"}>
              <span className={"font-label text-label-md text-on-surface"}>
                {"Confirm Password"}
              </span>
              <Input id={"reg-pw2"} type={"password"} required placeholder={"Re-enter your password"} className={"h-11 w-full px-md rounded border border-border bg-surface text-body-md text-on-surface placeholder:text-text-secondary focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} />
            </label>
            <Button type={"button"} className={"inline-flex items-center justify-center h-11 w-full px-xl rounded bg-primary-dark text-on-primary-dark hover:bg-primary-hover font-label text-label-lg"} variant={"ghost"}>
              {"Create Account"}
            </Button>
          </div>
          <p className={"text-center text-body-md text-text-secondary"}>
            {" Already have an account? "}
            <Link href={"/login"} className={"font-label text-label-lg text-on-primary-surface hover:underline"}>
              {"Sign In"}
            </Link>
          </p>
        </Card>
      </main>
    </div>
  )
}
