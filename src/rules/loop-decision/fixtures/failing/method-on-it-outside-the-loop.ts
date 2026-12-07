export const entriesOf = (list: { items: number[] } | null, other: object): boolean[] => {
  const found: boolean[] = []
  for (const item of list?.items.values() ?? []) found.push(list === other ? item > 0 : item < 0)
  return found
}
