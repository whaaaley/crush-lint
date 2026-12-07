export const evensIn = (): number => {
  let count = 0
  let i = 0
  for (; i < 4; i++) {
    if (i % 2 === 0) count++
  }

  return count
}
