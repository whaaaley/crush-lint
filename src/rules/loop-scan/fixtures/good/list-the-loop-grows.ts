export const growingTotals = (items: number[], others: number[]): number[] =>
  items.map((item) => {
    others.push(item)
    return others.reduce((sum, other) => sum + other, 0)
  })
