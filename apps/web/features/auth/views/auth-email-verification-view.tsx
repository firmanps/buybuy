import { DesignIcon } from "@/components/design-image-and-icon"
import { AuthHeader } from "@/components/layout/auth-header"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp"
import Link from "next/link"

export function AuthEmailVerificationView() {

  return (
    <div className={"bg-surface-container text-on-surface font-body antialiased min-h-dvh flex flex-col"}>
      <AuthHeader />
      <main className={"flex-1 flex items-center justify-center p-lg lg:p-2xl"}>
        <Card id="otp-card" className={"py-0 w-full max-w-[440px] bg-surface border border-border rounded-md p-xl lg:p-2xl flex flex-col gap-xl text-center"}>
          <div className={"flex flex-col gap-xs items-center"}>
            <span className={"w-12 h-12 rounded-full bg-primary-surface text-on-primary-surface flex items-center justify-center mb-xs"}>
              <DesignIcon className={"w-6 h-6"} aria-hidden={"true"} name={"mail-check"} />
            </span>
            <h1 className={"font-headline text-headline-md text-on-surface"}>
              {"Verify your email"}
            </h1>
            <p className={"font-body text-body-md text-text-secondary"}>
              {"Enter the 6-digit verification code sent to "}
              <strong className={"text-on-surface"}>
                {"nadia.kusuma@mail.id"}
              </strong>
              {"."}
            </p>
          </div>
          <div className="flex flex-col gap-lg">
            <InputOTP aria-label="6-digit verification code" maxLength={6} pattern="[0-9]*" defaultValue="482915" autoComplete="one-time-code">
              <InputOTPGroup className="grid w-full grid-cols-6 gap-sm">
                {Array.from({ length: 6 }, (_, index) => (
                  <InputOTPSlot key={index} index={index} className="h-12 w-full rounded! border bg-surface font-mono text-title-lg" />
                ))}
              </InputOTPGroup>
            </InputOTP>
            <Button type="button" className={"inline-flex items-center justify-center h-11 w-full px-xl rounded bg-primary-dark text-on-primary-dark hover:bg-primary-hover font-label text-label-lg"} variant={"ghost"}>
              {"Verify Email"}
            </Button>
          </div>
          <div className={"text-body-sm text-text-secondary flex items-center justify-center gap-xs"}>
            <span id={"otp-timer"}>
              {"Resend available in 00:45"}
            </span>
            <Button type={"button"} className={"font-label text-label-md text-primary-dark hover:underline"} variant={"ghost"}>
              {"Resend Code"}
            </Button>
          </div>
        </Card>
        <Card id="otp-success" hidden className={"py-0 w-full max-w-[440px] bg-surface border border-border rounded-md p-2xl flex flex-col items-center text-center gap-lg"}>
          <span className={"w-14 h-14 rounded-full bg-success-surface text-on-success-surface flex items-center justify-center"}>
            <DesignIcon className={"w-8 h-8"} aria-hidden={"true"} name={"check-circle-2"} />
          </span>
          <h1 className={"font-headline text-headline-md text-on-surface"}>
            {"Email Verified!"}
          </h1>
          <p className={"text-body-md text-text-secondary"}>
            {"Your BuyBuy customer account is ready. Sign in to start shopping."}
          </p>
          <Link href={"/login"} className={"inline-flex items-center justify-center h-11 w-full px-xl rounded bg-primary-dark text-on-primary-dark hover:bg-primary-hover font-label text-label-lg"}>
            {"Continue to Sign In"}
          </Link>
        </Card>
      </main>
    </div>
  )
}
