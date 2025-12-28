const DEFAULT_SITE_URL = "https://hoanglongcandy.com"

function normalizeSiteUrl(url: string): string {
  const trimmed = url.trim()
  if (!trimmed) return DEFAULT_SITE_URL
  return trimmed.endsWith("/") ? trimmed.slice(0, -1) : trimmed
}

export const SITE_NAME = "HoangLongCandy"
export const SITE_URL = normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL ?? DEFAULT_SITE_URL)
export const SITE_ORIGIN = new URL(SITE_URL).origin
export const TWITTER_HANDLE = process.env.NEXT_PUBLIC_TWITTER_HANDLE ?? "@hoanglongcandy"


