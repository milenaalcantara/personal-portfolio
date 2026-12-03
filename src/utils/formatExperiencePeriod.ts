import type { ExperiencePeriod } from '@/models/experience'

function formatMonth(
  value: string,
  locale: string,
): string {
  const date = new Date(`${value}-01T00:00:00Z`)

  return new Intl.DateTimeFormat(locale, {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date)
}

export function formatExperiencePeriod(
  period: ExperiencePeriod,
  locale = 'pt-BR',
  presentLabel = 'Atual',
): string {
  const start = formatMonth(period.start, locale)

  const end = period.end
    ? formatMonth(period.end, locale)
    : presentLabel

  return `${start} — ${end}`
}