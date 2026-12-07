export const twice = (items: number[], one: (n: number) => void, two: (n: number) => void): void => {
  items.forEach(one)
  function helper(n: number): void {
    two(n)
  }
  items.forEach(helper)
}
