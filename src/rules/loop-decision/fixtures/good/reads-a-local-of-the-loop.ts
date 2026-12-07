export const bigOf = (items: number[]): number[] =>
  items.map((item) => {
    const isBig = item > 10
    return isBig ? item : 0
  })
