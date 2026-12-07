export const sumOf = (items: number[], isDouble: boolean): number => {
  let sum = 0
  for (const item of items) {
    if (isDouble) sum += item * 2
    else sum += item
  }

  return sum
}
