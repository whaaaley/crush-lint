export const matchesOf = (items: number[], ids: number[]): boolean[][] => {
  const matches: boolean[][] = []
  for (const id of ids) matches.push(items.map((item) => item === id))
  return matches
}
