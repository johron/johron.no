import type { MetadataRoute } from "next"

const baseUrl = "https://johron.no"
const locales = ["nn", "en"] as const
const routes = ["", "/om", "/meir", "/kontakt", "/arbeid/moose"]

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  return locales.flatMap((locale) =>
    routes.map((route) => {
      const languages = Object.fromEntries(
        locales.map((alternateLocale) => [
          alternateLocale,
          `${baseUrl}/${alternateLocale}${route}`,
        ]),
      )

      return {
        url: `${baseUrl}/${locale}${route}`,
        lastModified,
        changeFrequency: route === "" ? "monthly" as const : "yearly" as const,
        priority: route === "" ? 1 : route === "/arbeid/moose" ? 0.7 : 0.8,
        alternates: { languages },
      }
    }),
  )
}
