import { DesignIcon } from "@/components/design-image-and-icon"
import { AuthHeader } from "@/components/layout/auth-header"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import Link from "next/link"

export function AuthResetPasswordView() {
  return (
    <div className={"bg-surface-container text-on-surface font-body antialiased min-h-dvh flex flex-col"}>
      <AuthHeader />
      <main className={"flex-1 flex items-center justify-center p-lg lg:p-2xl"}>
        <Card id={"rp-card"} className={"py-0 w-full max-w-[440px] bg-surface border border-border rounded-md p-xl lg:p-2xl flex flex-col gap-xl"}>
          <div className={"flex flex-col gap-xs text-center items-center"}>
            <h1 className={"font-headline text-headline-md text-on-surface"}>
              {"Set a new password"}
            </h1>
            <p className={"font-body text-body-md text-text-secondary"}>
              {"Choose a strong password for your BuyBuy account."}
            </p>
          </div>
          <div id={"rp-error"} hidden className={"p-md rounded border border-error bg-error-surface text-on-error-surface text-body-sm"}>
            {" Passwords must match and be at least 6 characters. "}
          </div>
          <div id={"rp-form"} className={"flex flex-col gap-lg"}>
            <label className={"flex flex-col gap-xs"}>
              <span className={"font-label text-label-md text-on-surface"}>
                {"New Password"}
              </span>
              <Input id={"rp-pw1"} type={"password"} required placeholder={"Minimum 6 characters"} className={"h-11 w-full px-md rounded border border-border bg-surface text-body-md text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} />
            </label>
            <label className={"flex flex-col gap-xs"}>
              <span className={"font-label text-label-md text-on-surface"}>
                {"Confirm New Password"}
              </span>
              <Input id={"rp-pw2"} type={"password"} required placeholder={"Re-enter new password"} className={"h-11 w-full px-md rounded border border-border bg-surface text-body-md text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} />
            </label>
            <Button type={"button"} className={"inline-flex items-center justify-center h-11 w-full px-xl rounded bg-primary-dark text-on-primary-dark hover:bg-primary-hover font-label text-label-lg"} variant={"ghost"}>
              {"Reset Password"}
            </Button>
          </div>
        </Card>
        <Card id={"rp-success"} hidden className={"py-0 w-full max-w-[440px] bg-surface border border-border rounded-md p-2xl flex flex-col items-center text-center gap-lg"}>
          <span className={"w-14 h-14 rounded-full bg-success-surface text-on-success-surface flex items-center justify-center"}>
            <DesignIcon className={"w-8 h-8"} aria-hidden={"true"} name={"check-circle-2"} />
          </span>
          <h1 className={"font-headline text-headline-md text-on-surface"}>
            {"Password Reset Successful"}
          </h1>
          <p className={"text-body-md text-text-secondary"}>
            {"Your password has been updated. You can now sign in with your new password."}
          </p>
          <Link href={"/login"} className={"inline-flex items-center justify-center h-11 w-full px-xl rounded bg-primary-dark text-on-primary-dark hover:bg-primary-hover font-label text-label-lg"}>
            {"Back to Sign In"}
          </Link>
        </Card>
      </main>
    </div>
  )
}
