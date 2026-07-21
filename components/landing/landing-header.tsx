"use client"

import { Menu, X } from "lucide-react"
import Image from "next/image"
import { useTranslations } from "next-intl"
import { useState } from "react"

import { LanguageSwitcher } from "@/components/language-switcher"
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
          className="flex min-h-11 shrink-0 items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          aria-label={`${t("brand")} — ${t("nav.home")}`}
        >
          {/* Icon + wordmark lockup, tagline omitted so it stays legible at nav height */}
          <Image
            src="/peritwin-nav.png"
            alt={t("brand")}
            width={901}
            height={250}
            priority
            className="h-11 w-auto md:h-14 lg:h-16"
          />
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
            className="-mr-unit-2 flex h-11 w-11 items-center justify-center rounded-lg text-on-surface-variant transition-colors hover:text-primary lg:hidden"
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
