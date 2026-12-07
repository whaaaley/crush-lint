export const priceOf = (prices: number[]): number => prices.reduce((sum, price) => sum + price, 0)
export const countOf = (prices: number[]): number => prices.reduce((sum) => sum + 1, 0)
export const totalsOf = (prices: number[]): number[] => {
  const price = priceOf(prices)
  const count = countOf(prices)
  return [price, count]
}
