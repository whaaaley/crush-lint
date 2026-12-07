export const totalsOf = (prices: number[]): number[] => {
  let sum = 0
  let count = 0
  for (const price of prices) {
    sum += price
    count += 1
  }

  return [sum, count]
}
