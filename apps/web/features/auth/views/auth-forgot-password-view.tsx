import { DesignIcon } from "@/components/design-image-and-icon"
import { AuthHeader } from "@/components/layout/auth-header"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import Link from "next/link"

export function AuthForgotPasswordView() {
  return (
    <div className={"bg-surface-container text-on-surface font-body antialiased min-h-dvh flex flex-col"}>
      <AuthHeader />
      <main className={"flex-1 flex items-center justify-center p-lg lg:p-2xl"}>
        <Card id={"fp-card"} className={"py-0 w-full max-w-[440px] bg-surface border border-border rounded-md p-xl lg:p-2xl flex flex-col gap-xl"}>
          <div className={"flex flex-col gap-xs text-center items-center"}>
            <span className={"w-12 h-12 rounded-full bg-primary-surface text-on-primary-surface flex items-center justify-center mb-xs"}>
              <DesignIcon className={"w-6 h-6"} aria-hidden={"true"} name={"key-round"} />
            </span>
            <h1 className={"font-headline text-headline-md text-on-surface"}>
              {"Forgot your password?"}
            </h1>
            <p className={"font-body text-body-md text-text-secondary"}>
              {"Enter your registered email and we will send password reset instructions."}
            </p>
          </div>
          <div id={"fp-form"} className={"flex flex-col gap-lg"}>
            <label className={"flex flex-col gap-xs"}>
              <span className={"font-label text-label-md text-on-surface"}>
                {"Email Address"}
              </span>
              <Input type={"email"} required className={"h-11 w-full px-md rounded border border-border bg-surface text-body-md text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} defaultValue={"nadia.kusuma@mail.id"} />
            </label>
            <Button type={"button"} className={"inline-flex items-center justify-center h-11 w-full px-xl rounded bg-primary-dark text-on-primary-dark hover:bg-primary-hover font-label text-label-lg"} variant={"ghost"}>
              {"Send Reset Instructions"}
            </Button>
          </div>
        </Card>
        <Card id={"fp-sent"} hidden className={"py-0 w-full max-w-[440px] bg-surface border border-border rounded-md p-2xl flex flex-col items-center text-center gap-lg"}>
          <span className={"w-14 h-14 rounded-full bg-primary-surface text-on-primary-surface flex items-center justify-center"}>
            <DesignIcon className={"w-8 h-8"} aria-hidden={"true"} name={"mail"} />
          </span>
          <h1 className={"font-headline text-headline-md text-on-surface"}>
            {"Check Your Inbox"}
          </h1>
          <p className={"text-body-md text-text-secondary"}>
            {"We sent a password reset link to "}
            <strong className={"text-on-surface"}>
              {"nadia.kusuma@mail.id"}
            </strong>
            {". Follow the link to set a new password."}
          </p>
          <Link href={"/reset-password"} className={"inline-flex items-center justify-center h-11 w-full px-xl rounded bg-primary-dark text-on-primary-dark hover:bg-primary-hover font-label text-label-lg"}>
            {"Proceed to Reset Password"}
          </Link>
        </Card>
      </main>
    </div>
  )
}
