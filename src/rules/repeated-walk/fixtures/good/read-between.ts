export const twice = (items: number[], one: (n: number) => void, two: (n: number) => void): void => {
  items.forEach(one)
  console.log(items.length)
  items.forEach(two)
}
