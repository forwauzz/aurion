"use client"

import { Menu, X } from "lucide-react"
import { useTranslations } from "next-intl"
import { useState } from "react"

import { LanguageSwitcher } from "@/components/language-switcher"
import { PeriMark } from "@/components/landing/peri-mark"
import { Button } from "@/components/ui/button"
import { Link } from "@/i18n/navigation"
import { SITE } from "@/lib/site"

const SECTIONS = [
  { href: "#continuum", key: "continuum" },
  { href: "#platform", key: "platform" },
  { href: "#workbench", key: "workbench" },
  { href: "#colleague", key: "colleague" },
] as const

export function LandingHeader() {
  const t = useTranslations("common")
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="glass-panel fixed top-0 z-100 w-full border-x-0 border-t-0 border-b border-b-outline-variant/30">
      <div className="mx-auto flex max-w-(--breakpoint-2xl) items-center justify-between gap-unit-6 px-margin-mobile py-unit-4 md:px-margin-desktop md:py-unit-6">

        {/* Wordmark */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-unit-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          aria-label={`${t("brand")} — ${t("nav.home")}`}
        >
          <PeriMark className="h-9 w-9" />
          <span className="font-display text-[19px] leading-none font-bold tracking-tight text-on-surface">
            {t("brand")}
          </span>
        </Link>

        {/* Section nav — desktop */}
        <nav className="hidden items-center gap-unit-8 lg:flex">
          {SECTIONS.map((section) => (
            <a
              key={section.key}
              href={section.href}
              className="font-mono text-[14px] font-medium tracking-tight text-on-surface-variant transition-colors hover:text-primary"
            >
              {t(`nav.${section.key}`)}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-unit-4">
          <Link
            href="/prototype"
            className="hidden font-mono text-[14px] font-medium text-on-surface-variant transition-colors hover:text-primary sm:block"
          >
            {t("nav.login")}
          </Link>

          <div className="hidden h-6 w-px bg-outline-variant/40 sm:block" />

          <LanguageSwitcher />

          <Button
            asChild
            className="hidden h-11 rounded-lg bg-secondary px-unit-6 font-mono text-[14px] font-medium text-on-secondary transition-all hover:bg-secondary/90 active:scale-95 sm:inline-flex"
          >
            <a href={SITE.bookDemoMailto}>{t("nav.requestDemo")}</a>
          </Button>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-on-surface-variant transition-colors hover:text-primary lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="landing-mobile-nav"
            aria-label={menuOpen ? t("nav.closeMenu") : t("nav.openMenu")}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="landing-mobile-nav"
          className="border-t border-outline-variant/30 bg-surface-container-lowest px-margin-mobile py-unit-6 lg:hidden"
        >
          <ul className="flex flex-col gap-unit-2">
            {SECTIONS.map((section) => (
              <li key={section.key}>
                <a
                  href={section.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg px-unit-4 py-unit-3 font-mono text-[15px] text-on-surface-variant transition-colors hover:bg-surface-container hover:text-primary"
                >
                  {t(`nav.${section.key}`)}
                </a>
              </li>
            ))}
            <li className="mt-unit-2 flex flex-col gap-unit-2 border-t border-outline-variant/30 pt-unit-4">
              <Link
                href="/prototype"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-unit-4 py-unit-3 font-mono text-[15px] text-on-surface-variant transition-colors hover:bg-surface-container hover:text-primary sm:hidden"
              >
                {t("nav.login")}
              </Link>
              <Button
                asChild
                className="h-12 rounded-lg bg-secondary font-mono text-[15px] font-medium text-on-secondary hover:bg-secondary/90 sm:hidden"
              >
                <a href={SITE.bookDemoMailto}>{t("nav.requestDemo")}</a>
              </Button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
