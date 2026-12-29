/** A length of time as Claude Code writes it (`1m 4s`), with Arabic units. */
export const timeSpan = (ms: number): string => {
  const all = Math.floor(ms / 1000)
  const parts = [
    [Math.floor(all / 3600), 'س'],
    [Math.floor((all % 3600) / 60), 'د'],
    [all % 60, 'ث'],
  ] as const
  const first = parts.findIndex(([value]) => value > 0)

  return parts
    .slice(first === -1 ? 2 : first)
    .map(([value, unit]) => `${value} ${unit}`)
    .join(' ')
}

/** The time of day on this computer's clock, such as `10:56 م`. */
export const timeOfDay = (date: Date): string => {
  const hours = date.getHours()
  const minutes = String(date.getMinutes()).padStart(2, '0')

  return `${hours % 12 || 12}:${minutes} ${hours < 12 ? 'ص' : 'م'}`
}
