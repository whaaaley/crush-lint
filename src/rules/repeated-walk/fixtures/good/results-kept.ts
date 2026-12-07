export const twoResults = (items: number[]): number[][] => {
  const doubles = items.map((item) => item * 2)
  const triples = items.map((item) => item * 3)
  return [doubles, triples]
}
