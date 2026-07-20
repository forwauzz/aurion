import {
  CalendarCheck,
  Siren,
  Stethoscope,
  Syringe,
  TrendingUp,
  type LucideIcon,
} from "lucide-react"
import { getTranslations } from "next-intl/server"

import { Link } from "@/i18n/navigation"
import { cn } from "@/lib/utils"

type Stage = { title: string; body: string; cta?: string }

/**
 * Visual treatment per stage. Order matches `home.continuum.stages`.
 * `featured` is the OR/Procedure card — the moment PeriTwin is most active,
 * so it carries the filled primary surface and the only CTA in the row.
 */
const STAGE_STYLES: Array<{
  icon: LucideIcon
  iconClass: string
  dotClass: string
  featured?: boolean
}> = [
  { icon: Siren, iconClass: "bg-error/10 text-error", dotClass: "bg-primary ring-4 ring-primary/20" },
  { icon: Stethoscope, iconClass: "bg-primary/10 text-primary", dotClass: "bg-primary/40" },
  { icon: CalendarCheck, iconClass: "bg-secondary/10 text-secondary", dotClass: "bg-primary/60" },
  { icon: Syringe, iconClass: "bg-on-primary/20 text-on-primary", dotClass: "bg-primary ring-4 ring-primary/20", featured: true },
  { icon: TrendingUp, iconClass: "bg-tertiary/10 text-tertiary", dotClass: "bg-primary" },
]

export async function ContinuumSection() {
  const t = await getTranslations("home")
  const stages = t.raw("continuum.stages") as Stage[]

  return (
    <section
      id="continuum"
      className="scroll-mt-24 bg-surface-container-low py-unit-12 md:py-unit-16"
    >
      <div className="mx-auto max-w-(--breakpoint-2xl) px-margin-mobile md:px-margin-desktop">
        <div className="mb-unit-16 text-center">
          <h2 className="mb-unit-6 font-display text-[1.75rem] leading-tight sm:text-[2rem] font-semibold tracking-[-0.01em] text-on-surface lg:text-headline-lg">
            {t("continuum.title")}
          </h2>
          <p className="mx-auto max-w-3xl text-body-md text-on-surface-variant lg:text-body-lg">
            {t("continuum.subtitle")}
          </p>
        </div>

        <div className="relative">
          {/* Connector — data carried unbroken across the journey */}
          <div
            className="journey-line absolute top-1/2 left-0 hidden h-1 w-full -translate-y-1/2 opacity-20 lg:block"
            aria-hidden
          />

          <ul className="relative z-10 grid grid-cols-1 gap-unit-6 sm:grid-cols-2 lg:grid-cols-5">
            {stages.map((stage, index) => {
              const style = STAGE_STYLES[index]
              const Icon = style.icon

              return (
                <li key={stage.title} className="group">
                  <div
                    className={cn(
                      // Row layout on phones keeps five stages from becoming five
                      // full-height cards; switches to the centred stack at sm+.
                      "card-shadow flex h-full flex-row items-center gap-unit-4 rounded-2xl border p-unit-6 text-left transition-transform sm:flex-col sm:justify-center sm:p-unit-8 sm:text-center sm:hover:-translate-y-2",
                      style.featured
                        ? "border-primary bg-primary text-on-primary"
                        : "border-outline-variant/30 bg-surface-container-lowest",
                    )}
                  >
                    <div
                      className={cn(
                        "flex h-12 w-12 shrink-0 items-center justify-center rounded-full transition-transform sm:mb-unit-6 sm:h-16 sm:w-16 sm:group-hover:scale-110",
                        style.iconClass,
                      )}
                    >
                      <Icon className="h-6 w-6 sm:h-8 sm:w-8" aria-hidden />
                    </div>

                    {/* `sm:contents` dissolves this wrapper so the sm+ column layout is unchanged. */}
                    <div className="min-w-0 sm:contents">
                      <h3 className="font-display text-[1.125rem] leading-snug font-semibold sm:text-[1.25rem]">
                        {stage.title}
                      </h3>

                      <p
                        className={cn(
                          "mt-unit-1 text-[14px] leading-relaxed sm:mt-unit-2 sm:text-[15px]",
                          style.featured ? "text-on-primary/80" : "text-on-surface-variant",
                        )}
                      >
                        {stage.body}
                      </p>

                      {stage.cta && (
                        <Link
                          href="/waitlist"
                          className="mt-unit-4 inline-flex min-h-11 items-center rounded-lg bg-surface-container-lowest px-unit-6 font-mono text-[14px] font-medium text-primary transition-colors hover:bg-surface-container-lowest/90 sm:mt-unit-6 lg:min-h-0 lg:py-unit-2"
                        >
                          {stage.cta}
                        </Link>
                      )}
                    </div>
                  </div>

                  {/* Progress node on the connector line */}
                  <div className="mt-unit-6 hidden justify-center lg:flex" aria-hidden>
                    <span className={cn("block h-4 w-4 rounded-full", style.dotClass)} />
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
