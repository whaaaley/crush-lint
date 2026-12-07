const findIn = (items: number[], id: number): number | undefined => items.find((item) => item === id)

export const foundOf = (lists: number[][]): (number | undefined)[] => {
  const found: (number | undefined)[] = []
  for (const list of lists) found.push(findIn(list, 1))
  return found
}
