export const foundOf = (items: number[], ids: number[], matches: (item: number) => boolean): (number | undefined)[] => {
  const found: (number | undefined)[] = []
  for (const _ of ids) found.push(items.find(matches))
  return found
}
