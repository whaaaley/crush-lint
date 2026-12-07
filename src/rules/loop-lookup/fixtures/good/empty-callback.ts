export const foundOf = (items: number[], ids: number[]): (number | undefined)[] => {
  const found: (number | undefined)[] = []
  for (const _ of ids) found.push(items.find((_item) => {}))
  return found
}
