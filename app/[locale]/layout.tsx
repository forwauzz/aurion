import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { NextIntlClientProvider } from "next-intl"
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server"

import { LandingHeader } from "@/components/landing/landing-header"
import { LocaleHtmlAttributes } from "@/components/locale-html-attributes"
import { routing } from "@/i18n/routing"
import { SITE } from "@/lib/site"

type Props = {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "metadata" })

  return {
    title: t("title"),
    description: t("description"),
    publisher: SITE.companyLegalName,
    openGraph: {
      siteName: SITE.productName,
      title: t("title"),
      description: t("description"),
      locale,
      images: [
        {
          url: "/peritwin-logo.png",
          width: 1491,
          height: 1055,
          alt: `${SITE.productName} — ${SITE.companyLegalName}`,
        },
      ],
    },
    generator: "v0.app",
    icons: {
      icon: [
        {
          url: "/icon-16x16",
          sizes: "16x16",
          type: "image/png",
        },
        {
          url: "/icon-32x32",
          sizes: "32x32",
          type: "image/png",
        },
        {
          url: "/icon.svg",
          type: "image/svg+xml",
        },
      ],
      apple: [
        {
          url: "/apple-touch-icon",
          sizes: "180x180",
          type: "image/png",
        },
      ],
    },
    manifest: "/manifest.webmanifest",
  }
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params

  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) {
    notFound()
  }

  setRequestLocale(locale)
  const messages = await getMessages()

  return (
    <NextIntlClientProvider messages={messages} locale={locale}>
      <LocaleHtmlAttributes />
      <LandingHeader />
      {children}
    </NextIntlClientProvider>
  )
} 