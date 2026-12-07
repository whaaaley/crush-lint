export const ranked = (items: number[], totals: number[], log: (n: number) => void): void => {
  for (const item of items) totals.push(item)
  const last = totals.length
  for (const item of items) log(item / last)
}
