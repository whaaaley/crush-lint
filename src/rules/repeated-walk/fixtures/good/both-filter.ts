export const twice = (items: number[], one: (n: number) => boolean, two: (n: number) => boolean): void => {
  items.filter(one)
  items.filter(two)
}
