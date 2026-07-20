import { AnimateIn } from "@/components/animate-in"
import { ColleagueSection } from "@/components/landing/colleague-section"
import { ContinuumSection } from "@/components/landing/continuum-section"
import { HeroSection } from "@/components/landing/hero-section"
import { IntelligenceSection } from "@/components/landing/intelligence-section"
import { LandingFooter } from "@/components/landing/landing-footer"
import { PhilosophySection } from "@/components/landing/philosophy-section"
import { WearableSection } from "@/components/landing/wearable-section"
import { WorkbenchSection } from "@/components/landing/workbench-section"

export default function Home() {
  return (
    <>
      <main className="overflow-x-hidden pt-24 md:pt-32">

        {/* Personalized Clinical Intelligence. Ask Peri. */}
        <HeroSection />

        {/* ER → clinic → pre-op → OR → post-op */}
        <AnimateIn direction="up" threshold={0.06} duration={900}>
          <ContinuumSection />
        </AnimateIn>

        {/* How the twin sees and hears */}
        <AnimateIn direction="up" threshold={0.06} duration={850}>
          <WearableSection />
        </AnimateIn>

        {/* What it learns */}
        <AnimateIn direction="up" threshold={0.08}>
          <IntelligenceSection />
        </AnimateIn>

        {/* Where you work with it */}
        <WorkbenchSection />

        {/* What it is to you */}
        <AnimateIn direction="up" threshold={0.08}>
          <ColleagueSection />
        </AnimateIn>

        {/* Why it exists */}
        <AnimateIn direction="up" threshold={0.08}>
          <PhilosophySection />
        </AnimateIn>
      </main>

      <LandingFooter />
    </>
  )
}
