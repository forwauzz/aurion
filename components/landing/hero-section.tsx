import { BrainCircuit, ClipboardPlus } from "lucide-react"
import Image from "next/image"
import { getTranslations } from "next-intl/server"

import { WatchVideoButton } from "@/components/landing/watch-video-button"
import { Button } from "@/components/ui/button"
import { SITE } from "@/lib/site"

export async function HeroSection() {
  const t = await getTranslations("home")

  return (
    <section className="relative mx-auto flex max-w-(--breakpoint-2xl) items-center px-margin-mobile py-unit-12 md:px-margin-desktop md:py-unit-16 lg:min-h-[85vh]">
      <div className="relative z-10 grid items-center gap-unit-12 lg:grid-cols-2 lg:gap-unit-16">

        {/* Copy */}
        <div className="space-y-unit-8">
          <div className="inline-flex items-center gap-unit-2 rounded-full border border-primary/20 bg-primary/10 px-unit-6 py-unit-2 font-mono text-[14px] font-medium text-primary">
            <ClipboardPlus className="h-4 w-4" aria-hidden />
            {t("hero.badge")}
          </div>

          <h1 className="font-display text-[2.125rem] leading-[1.1] font-bold tracking-[-0.02em] text-balance text-on-surface sm:text-[3rem] lg:text-display-lg">
            {t("hero.titleLead")}{" "}
            <span className="text-primary">{t("hero.titleAccent")}</span>
          </h1>

          <p className="max-w-2xl text-body-md text-on-surface-variant lg:text-body-lg">
            {t("hero.subtitle")}
          </p>

          <div className="flex flex-wrap items-center gap-unit-4">
            <Button
              asChild
              className="h-auto rounded-lg bg-secondary px-unit-8 py-unit-4 font-mono text-[15px] font-medium text-on-secondary shadow-xl transition-all hover:bg-secondary/90 active:scale-95"
            >
              <a href={SITE.bookDemoMailto}>{t("hero.scheduleDemo")}</a>
            </Button>
            <WatchVideoButton />
          </div>

          <div className="flex items-center gap-unit-4 pt-unit-6">
            <p className="font-mono text-[14px] whitespace-nowrap text-outline">
              {t("hero.trustedBy")}
            </p>
            <div className="h-px flex-grow bg-outline-variant/40" />
          </div>
        </div>

        {/* Visual */}
        <div className="relative">
          {/* Ambient glow — signals active AI processing behind the frame */}
          <div
            className="absolute -inset-8 rounded-full bg-linear-to-tr from-primary/10 to-secondary/10 blur-[100px]"
            aria-hidden
          />

          <div className="card-shadow relative overflow-hidden rounded-medical border border-outline-variant/30 bg-surface-container-lowest">
            <Image
              src="/hero-digital-twin.jpg"
              alt={t("hero.imageAlt")}
              width={1376}
              height={768}
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="aspect-16/9 w-full object-cover"
            />

            {/*
              Ask Peri callout — the assistant speaking mid-encounter.
              Overlays the image from sm up; below that it sits under the image,
              where it would otherwise cover nearly half the 16:9 frame.
            */}
            <div className="glass-panel flex items-center gap-unit-4 rounded-xl p-unit-4 sm:absolute sm:right-unit-6 sm:bottom-unit-6 sm:left-unit-6">
              <div className="ai-pulse flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-on-primary">
                <BrainCircuit className="h-6 w-6" aria-hidden />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-[14px] font-bold text-primary">
                  {t("hero.callout.name")}
                </p>
                <p className="text-[13px] leading-snug text-on-surface-variant">
                  {t("hero.callout.quote")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
