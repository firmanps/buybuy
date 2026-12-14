import { DesignIcon, DesignImage } from "@/components/design-image-and-icon"
import { OwnerAccountsSidebar } from "@/components/layout/owner-accounts-sidebar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import Link from "next/link"

export function OwnerAdminsUsersView() {
  return (
    <div className={"bg-surface-container text-on-surface font-body antialiased min-h-dvh flex flex-col"}>

      <div className={"flex flex-1 min-h-dvh"} data-stitch-vh={"min-h-dvh===min-h-screen"}>
        <OwnerAccountsSidebar />
        <div className={"flex-1 flex flex-col min-w-0"}>
          <header className={"h-16 bg-surface border-b border-border px-xl flex items-center justify-between gap-lg"}>
            <nav aria-label={"Breadcrumb"} className={"flex items-center gap-sm text-body-md"}>
              <Link href={"/owner"} className={"text-text-secondary hover:text-on-surface"}>
                {"Owner"}
              </Link>
              <DesignIcon className={"w-4 h-4 text-text-secondary"} aria-hidden={"true"} name={"chevron-right"} />
              <span className={"font-label text-label-lg text-on-surface"}>
                {"Admins & Users"}
              </span>
            </nav>
            <Link href={"/owner/profile"} className={"flex items-center gap-sm hover:opacity-80"}>
              <div className={"w-9 h-9 rounded-full bg-primary-dark text-on-primary-dark font-label text-label-md flex items-center justify-center"}>
                {"HW"}
              </div>
              <div className={"hidden sm:flex flex-col"}>
                <span className={"font-label text-label-md text-on-surface leading-tight"}>
                  {"Hendro Wijaya"}
                </span>
                <span className={"font-body text-body-sm text-text-secondary"}>
                  {"Business Owner"}
                </span>
              </div>
            </Link>
          </header>
          <main className={"flex-1 p-xl lg:p-2xl flex flex-col gap-xl"}>
            <div className={"flex flex-wrap items-center justify-between gap-md"}>
              <div>
                <h1 data-design-text-token={"headline-lg"} className={"font-headline text-headline-lg text-on-surface"}>
                  {"Admins & User Accounts"}
                </h1>
                <p className={"text-body-md text-text-secondary"}>
                  {"Manage Store Admin staff accounts (Owner-only) and monitor registered BuyBuy Official Store customers."}
                </p>
              </div>
              <Button type={"button"} className={"inline-flex items-center gap-sm h-11 px-xl rounded bg-primary-dark text-on-primary-dark font-label text-label-lg hover:bg-primary-hover"} variant={"ghost"}>
                <DesignIcon className={"w-4 h-4"} aria-hidden={"true"} name={"user-plus"} />
                <span>
                  {"Create Store Admin"}
                </span>
              </Button>
            </div>
            <div id={"action-toast"} hidden role={"status"} className={"p-lg rounded border border-success bg-success-surface text-on-success-surface flex items-center justify-between gap-md"}>
              <div className={"flex items-center gap-sm"}>
                <DesignIcon className={"w-4 h-4 shrink-0"} aria-hidden={"true"} name={"check-circle-2"} />
                <span id={"toast-message"} className={"font-label text-label-lg"}>
                  {"Account status updated."}
                </span>
              </div>
              <Button type={"button"} aria-label={"Dismiss message"} className={"p-xs rounded hover:bg-surface"} variant={"ghost"}>
                <DesignIcon className={"w-4 h-4"} aria-hidden={"true"} name={"x"} />
              </Button>
            </div>
            <Card data-component-id={"table-interactive"} data-component-type={"table"} data-component-variant={"interactive"} className={"gap-0 py-0 rounded-md border border-border bg-surface overflow-hidden"}>
              <div className={"p-lg border-b border-border flex flex-wrap items-center justify-between gap-md"}>
                <div className={"relative flex items-center w-full sm:w-80"}>
                  <DesignIcon className={"w-4 h-4 text-text-secondary absolute left-md pointer-events-none"} aria-hidden={"true"} name={"search"} />
                  <Input id={"user-search"} type={"search"} placeholder={"Search name or email..."} aria-label={"Search users"} className={"h-11 w-full pl-10 pr-md rounded border border-border bg-surface-container text-body-md text-on-surface placeholder:text-text-secondary focus:bg-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} />
                </div>
                <div className={"flex flex-wrap items-center gap-sm"}>
                  <select id={"role-filter"} aria-label={"Filter by role"} className={"h-11 px-md rounded border border-border bg-surface text-body-md text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"}>
                    <option value={"all"}>
                      {"All Roles"}
                    </option>
                    <option value={"Owner"}>
                      {"Owner"}
                    </option>
                    <option value={"Store Admin"}>
                      {"Store Admin"}
                    </option>
                    <option value={"Customer"}>
                      {"Customer"}
                    </option>
                  </select>
                  <select id={"status-filter"} aria-label={"Filter by status"} className={"h-11 px-md rounded border border-border bg-surface text-body-md text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"}>
                    <option value={"all"}>
                      {"All Statuses"}
                    </option>
                    <option value={"Active"}>
                      {"Active"}
                    </option>
                    <option value={"Suspended"}>
                      {"Suspended"}
                    </option>
                  </select>
                </div>
              </div>
              <div className={"overflow-x-auto"}>
                <Table className={"w-full text-left border-collapse"}>
                  <TableHeader className={"bg-surface-container border-b border-border"}>
                    <TableRow>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"User"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Role"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Verification"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Account Status"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary"}>
                        {"Registered"}
                      </TableHead>
                      <TableHead scope={"col"} className={"px-lg py-md font-label text-label-md text-text-secondary text-right"}>
                        {"Actions"}
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody id={"users-tbody"} className={"divide-y divide-border"}>
                    <TableRow className={"user-row hover:bg-surface-container transition-colors duration-state-change"} data-name={"Hendro Wijaya"} data-email={"hendro.wijaya@buybuy.id"} data-role={"Owner"} data-status={"Active"}>
                      <TableCell className={"px-lg py-md"}>
                        <Link href={"/owner/profile"} className={"flex items-center gap-md group"}>
                          <div className={"w-9 h-9 rounded-full bg-primary-dark text-on-primary-dark font-label text-label-md flex items-center justify-center shrink-0"}>
                            {"HW"}
                          </div>
                          <div>
                            <p className={"font-label text-label-lg text-on-surface group-hover:text-primary-dark"}>
                              {"Hendro Wijaya"}
                            </p>
                            <p className={"text-body-sm text-text-secondary"}>
                              {"hendro.wijaya@buybuy.id"}
                            </p>
                          </div>
                        </Link>
                      </TableCell>
                      <TableCell className={"px-lg py-md"}>
                        <span className={"px-sm py-xs rounded bg-primary-dark text-on-primary-dark font-label text-label-sm"}>
                          {"Owner"}
                        </span>
                      </TableCell>
                      <TableCell className={"px-lg py-md"}>
                        <span className={"px-sm py-xs rounded-full bg-success-surface text-on-success-surface font-label text-label-sm"}>
                          {"Verified"}
                        </span>
                      </TableCell>
                      <TableCell className={"px-lg py-md status-cell"}>
                        <span className={"px-sm py-xs rounded-full bg-success-surface text-on-success-surface font-label text-label-sm"}>
                          {"Active"}
                        </span>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-sm text-text-secondary tabular-nums"}>
                        {"01 Jan 2026"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-right"}>
                        <Link href={"/owner/profile"} className={"h-9 px-md inline-flex items-center rounded border border-border bg-surface text-label-md font-label text-on-surface hover:bg-surface-container"}>
                          {"Profile"}
                        </Link>
                      </TableCell>
                    </TableRow>
                    <TableRow className={"user-row hover:bg-surface-container transition-colors duration-state-change"} data-name={"Budi Santoso"} data-email={"budi.santoso@buybuy.id"} data-role={"Store Admin"} data-status={"Active"}>
                      <TableCell className={"px-lg py-md"}>
                        <Link href={"/owner/accounts/budi-santoso"} className={"flex items-center gap-md group"}>
                          <div className={"w-9 h-9 rounded-full bg-primary-surface text-on-primary-surface font-label text-label-md flex items-center justify-center shrink-0"}>
                            {"BS"}
                          </div>
                          <div>
                            <p className={"font-label text-label-lg text-on-surface group-hover:text-primary-dark"}>
                              {"Budi Santoso"}
                            </p>
                            <p className={"text-body-sm text-text-secondary"}>
                              {"budi.santoso@buybuy.id"}
                            </p>
                          </div>
                        </Link>
                      </TableCell>
                      <TableCell className={"px-lg py-md"}>
                        <span className={"px-sm py-xs rounded bg-primary-surface text-on-primary-surface font-label text-label-sm"}>
                          {"Store Admin"}
                        </span>
                      </TableCell>
                      <TableCell className={"px-lg py-md"}>
                        <span className={"px-sm py-xs rounded-full bg-success-surface text-on-success-surface font-label text-label-sm"}>
                          {"Verified"}
                        </span>
                      </TableCell>
                      <TableCell className={"px-lg py-md status-cell"}>
                        <span className={"px-sm py-xs rounded-full bg-success-surface text-on-success-surface font-label text-label-sm"}>
                          {"Active"}
                        </span>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-sm text-text-secondary tabular-nums"}>
                        {"02 Sep 2026"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-right"}>
                        <div className={"inline-flex items-center gap-xs"}>
                          <Link href={"/owner/accounts/budi-santoso"} className={"h-9 px-md inline-flex items-center rounded border border-border bg-surface text-label-md font-label text-on-surface hover:bg-surface-container"}>
                            {"View"}
                          </Link>
                          <Button type={"button"} className={"h-9 px-md inline-flex items-center rounded border border-border bg-surface text-label-md font-label text-on-error-surface hover:bg-error-surface"} variant={"ghost"}>
                            {"Suspend"}
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                    <TableRow className={"user-row hover:bg-surface-container transition-colors duration-state-change"} data-name={"Nadia Kusuma"} data-email={"nadia.kusuma@buybuy.id"} data-role={"Customer"} data-status={"Active"}>
                      <TableCell className={"px-lg py-md"}>
                        <Link href={"/owner/accounts/budi-santoso"} className={"flex items-center gap-md group"}>
                          <DesignImage src={"https://lh3.googleusercontent.com/aida/ALJJyrA6AJJKGAOLt50BYksmoDC6mDemRrZuTFBSxO-ID9It36HK1V2tDtixbTWHz-dCgjG5vmzwFOZ3PbbPXFzeE7qZMdFa9ej2GCBUf-ghZMU8dxSxytW-LzWKPUTJJDE0ByG3wXxKQEr_4xGWaEu8NWYsf277DvhO3ywsFpMF8-PsIKsVMn9nD7rlFcelrTuqbhv4L_F4CkvbDGGC-dlYE45IGLUCbqPcLWqHFBHHZASh-c86nbs"} alt={"Nadia Kusuma"} className={"w-9 h-9 rounded-full object-cover border border-border"} />
                          <div>
                            <p className={"font-label text-label-lg text-on-surface group-hover:text-primary-dark"}>
                              {"Nadia Kusuma"}
                            </p>
                            <p className={"text-body-sm text-text-secondary"}>
                              {"nadia.kusuma@buybuy.id"}
                            </p>
                          </div>
                        </Link>
                      </TableCell>
                      <TableCell className={"px-lg py-md"}>
                        <span className={"px-sm py-xs rounded bg-surface-container border border-border font-label text-label-sm text-on-surface"}>
                          {"Customer"}
                        </span>
                      </TableCell>
                      <TableCell className={"px-lg py-md"}>
                        <span className={"px-sm py-xs rounded-full bg-success-surface text-on-success-surface font-label text-label-sm"}>
                          {"Verified"}
                        </span>
                      </TableCell>
                      <TableCell className={"px-lg py-md status-cell"}>
                        <span className={"px-sm py-xs rounded-full bg-success-surface text-on-success-surface font-label text-label-sm"}>
                          {"Active"}
                        </span>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-sm text-text-secondary tabular-nums"}>
                        {"14 Aug 2026"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-right"}>
                        <div className={"inline-flex items-center gap-xs"}>
                          <Link href={"/owner/accounts/budi-santoso"} className={"h-9 px-md inline-flex items-center rounded border border-border bg-surface text-label-md font-label text-on-surface hover:bg-surface-container"}>
                            {"View"}
                          </Link>
                          <Button type={"button"} className={"h-9 px-md inline-flex items-center rounded border border-border bg-surface text-label-md font-label text-on-error-surface hover:bg-error-surface"} variant={"ghost"}>
                            {"Suspend"}
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                    <TableRow className={"user-row hover:bg-surface-container transition-colors duration-state-change"} data-name={"Raka Pratama"} data-email={"raka.pratama@gmail.com"} data-role={"Customer"} data-status={"Suspended"}>
                      <TableCell className={"px-lg py-md"}>
                        <Link href={"/owner/accounts/budi-santoso"} className={"flex items-center gap-md group"}>
                          <div className={"w-9 h-9 rounded-full bg-error-surface text-on-error-surface font-label text-label-md flex items-center justify-center shrink-0"}>
                            {"RP"}
                          </div>
                          <div>
                            <p className={"font-label text-label-lg text-on-surface group-hover:text-primary-dark"}>
                              {"Raka Pratama"}
                            </p>
                            <p className={"text-body-sm text-text-secondary"}>
                              {"raka.pratama@gmail.com"}
                            </p>
                          </div>
                        </Link>
                      </TableCell>
                      <TableCell className={"px-lg py-md"}>
                        <span className={"px-sm py-xs rounded bg-surface-container border border-border font-label text-label-sm text-on-surface"}>
                          {"Customer"}
                        </span>
                      </TableCell>
                      <TableCell className={"px-lg py-md"}>
                        <span className={"px-sm py-xs rounded-full bg-warning-surface text-on-warning-surface font-label text-label-sm"}>
                          {"Pending"}
                        </span>
                      </TableCell>
                      <TableCell className={"px-lg py-md status-cell"}>
                        <span className={"px-sm py-xs rounded-full bg-error-surface text-on-error-surface font-label text-label-sm"}>
                          {"Suspended"}
                        </span>
                      </TableCell>
                      <TableCell className={"px-lg py-md text-body-sm text-text-secondary tabular-nums"}>
                        {"19 Nov 2026"}
                      </TableCell>
                      <TableCell className={"px-lg py-md text-right"}>
                        <div className={"inline-flex items-center gap-xs"}>
                          <Link href={"/owner/accounts/budi-santoso"} className={"h-9 px-md inline-flex items-center rounded border border-border bg-surface text-label-md font-label text-on-surface hover:bg-surface-container"}>
                            {"View"}
                          </Link>
                          <Button type={"button"} className={"h-9 px-md inline-flex items-center rounded border border-border bg-surface text-label-md font-label text-on-success-surface hover:bg-success-surface"} variant={"ghost"}>
                            {"Activate"}
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
              <div className={"px-lg py-md border-t border-border flex flex-wrap items-center justify-between gap-md"}>
                <span className={"text-body-sm text-text-secondary tabular-nums"}>
                  {"Showing 1–4 of 1.244 store accounts"}
                </span>
                <div className={"flex items-center gap-xs"}>
                  <Button type={"button"} disabled className={"h-9 px-md rounded border border-border text-label-md font-label text-text-secondary opacity-50"} variant={"ghost"}>
                    {"Previous"}
                  </Button>
                  <Button type={"button"} className={"h-9 px-md rounded bg-primary-dark text-on-primary-dark text-label-md font-label"} variant={"ghost"}>
                    {"1"}
                  </Button>
                  <Button type={"button"} className={"h-9 px-md rounded border border-border text-label-md font-label text-on-surface hover:bg-surface-container"} variant={"ghost"}>
                    {"2"}
                  </Button>
                  <Button type={"button"} className={"h-9 px-md rounded border border-border text-label-md font-label text-on-surface hover:bg-surface-container"} variant={"ghost"}>
                    {"Next"}
                  </Button>
                </div>
              </div>
            </Card>
          </main>
        </div>
      </div>
      <div id={"create-admin-modal"} hidden role={"dialog"} aria-modal={"true"} aria-labelledby={"create-admin-title"} className={"fixed inset-0 z-50 flex items-center justify-center p-lg bg-on-surface/40"}>
        <div className={"w-full max-w-md rounded-md border border-border bg-surface p-xl flex flex-col gap-lg"}>
          <div className={"flex items-start justify-between gap-md"}>
            <div>
              <h2 id={"create-admin-title"} className={"font-title text-title-lg text-on-surface"}>
                {"Create Store Admin"}
              </h2>
              <p className={"text-body-sm text-text-secondary mt-xs"}>
                {"Store Admins manage daily products, orders, and shipments without financial access."}
              </p>
            </div>
            <Button type={"button"} aria-label={"Close dialog"} className={"p-xs rounded hover:bg-surface-container"} variant={"ghost"}>
              <DesignIcon className={"w-4 h-4"} aria-hidden={"true"} name={"x"} />
            </Button>
          </div>
          <div className={"flex flex-col gap-md"}>
            <label className={"flex flex-col gap-xs"}>
              <span className={"font-label text-label-md text-on-surface"}>
                {"Full Name"}
              </span>
              <Input id={"new-admin-name"} type={"text"} placeholder={"e.g. Sari Wulandari"} className={"h-11 px-md rounded border border-border bg-surface text-body-md text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} />
            </label>
            <label className={"flex flex-col gap-xs"}>
              <span className={"font-label text-label-md text-on-surface"}>
                {"Email Address"}
              </span>
              <Input id={"new-admin-email"} type={"email"} placeholder={"sari.wulandari@buybuy.id"} className={"h-11 px-md rounded border border-border bg-surface text-body-md text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} />
            </label>
            <label className={"flex flex-col gap-xs"}>
              <span className={"font-label text-label-md text-on-surface"}>
                {"Temporary Password"}
              </span>
              <Input id={"new-admin-pw"} type={"password"} placeholder={"Minimum 8 characters"} className={"h-11 px-md rounded border border-border bg-surface text-body-md text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"} />
            </label>
          </div>
          <div className={"flex items-center justify-end gap-sm pt-sm border-t border-border"}>
            <Button type={"button"} className={"h-11 px-lg rounded border border-border bg-surface text-on-surface font-label text-label-lg hover:bg-surface-container"} variant={"ghost"}>
              {"Cancel"}
            </Button>
            <Button type={"button"} className={"h-11 px-xl rounded bg-primary-dark text-on-primary-dark font-label text-label-lg hover:bg-primary-hover"} variant={"ghost"}>
              {"Create Admin"}
            </Button>
          </div>
        </div>
      </div>
      <div id={"confirm-modal"} hidden role={"dialog"} aria-modal={"true"} aria-labelledby={"modal-title"} className={"fixed inset-0 z-50 flex items-center justify-center p-lg bg-on-surface/40"}>
        <div className={"w-full max-w-md rounded-md border border-border bg-surface p-xl flex flex-col gap-lg"}>
          <div className={"flex items-start justify-between gap-md"}>
            <h2 id={"modal-title"} className={"font-title text-title-lg text-on-surface"}>
              {"Confirm Action"}
            </h2>
            <Button type={"button"} aria-label={"Close dialog"} className={"p-xs rounded hover:bg-surface-container"} variant={"ghost"}>
              <DesignIcon className={"w-4 h-4"} aria-hidden={"true"} name={"x"} />
            </Button>
          </div>
          <p id={"modal-body"} className={"text-body-md text-text-secondary"} />
          <div className={"flex items-center justify-end gap-sm pt-sm border-t border-border"}>
            <Button type={"button"} className={"h-11 px-lg rounded border border-border bg-surface text-on-surface font-label text-label-lg hover:bg-surface-container"} variant={"ghost"}>
              {"Cancel"}
            </Button>
            <Button type={"button"} id={"modal-confirm-btn"} className={"h-11 px-xl rounded font-label text-label-lg text-on-primary-dark"} variant={"ghost"}>
              {"Confirm"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
