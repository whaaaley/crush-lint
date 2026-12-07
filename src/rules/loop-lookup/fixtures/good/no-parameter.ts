export const foundOf = (items: number[], ids: number[]): (number | undefined)[] => {
  const found: (number | undefined)[] = []
  for (const _ of ids) found.push(items.find(() => true))
  return found
}
