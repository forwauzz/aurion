import Image from "next/image"
import { getTranslations } from "next-intl/server"

export async function WearableSection() {
  const t = await getTranslations("home")

  return (
    <section id="platform" className="scroll-mt-24 bg-surface py-unit-12 md:py-unit-16">
      <div className="mx-auto max-w-(--breakpoint-2xl) px-margin-mobile md:px-margin-desktop">
        <div className="card-shadow flex flex-col items-center gap-unit-12 rounded-[2rem] border border-outline-variant/20 bg-surface-container-lowest p-unit-8 md:p-unit-16 lg:flex-row lg:gap-unit-16">

          <div className="flex-1 space-y-unit-6">
            <h2 className="font-display text-[1.875rem] leading-tight sm:text-[2.25rem] font-bold tracking-[-0.02em] text-on-surface lg:text-display-lg">
              {t("wearable.title")}
            </h2>
            <p className="text-[1.125rem] leading-relaxed sm:text-[1.25rem] text-on-surface-variant lg:text-headline-md lg:leading-relaxed">
              {t("wearable.bodyLead")}{" "}
              <span className="font-bold text-secondary">{t("wearable.bodyAccent")}</span>{" "}
              {t("wearable.bodyRest")}
            </p>
          </div>

          {/* Live stream panel */}
          <div className="w-full flex-1 rounded-medical border border-outline-variant/20 bg-surface-container-low p-unit-6 md:p-unit-12">
            <div className="space-y-unit-6">
              <div className="flex items-center justify-between gap-unit-4">
                <span className="font-mono text-[13px] font-bold tracking-widest text-outline uppercase">
                  {t("wearable.streamLabel")}
                </span>
                <span className="flex items-center gap-unit-2 font-mono text-[13px] text-emerald-600">
                  <span className="ai-pulse block h-2.5 w-2.5 rounded-full bg-emerald-500" aria-hidden />
                  {t("wearable.streamStatus")}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-unit-4 rounded-xl border border-outline-variant/20 bg-surface-container-lowest p-unit-4">
                <div className="relative aspect-4/3 overflow-hidden rounded-xl border border-outline-variant/20">
                  <Image
                    src="/wearable-or-surgeon.jpg"
                    alt={t("wearable.imageAltPrimary")}
                    fill
                    sizes="(max-width: 1024px) 45vw, 22vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-4/3 overflow-hidden rounded-xl border border-outline-variant/20">
                  <Image
                    src="/wearable-clinic-surgeon.jpg"
                    alt={t("wearable.imageAltSecondary")}
                    fill
                    sizes="(max-width: 1024px) 45vw, 22vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <p className="text-center text-[15px] leading-relaxed text-on-surface-variant italic">
                {t("wearable.streamCaption")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
