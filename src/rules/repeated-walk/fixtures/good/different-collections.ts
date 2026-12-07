export const twice = (left: number[], right: number[], one: (n: number) => void): void => {
  left.forEach(one)
  right.forEach(one)
}
