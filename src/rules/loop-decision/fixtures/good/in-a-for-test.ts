export const count = (isLong: boolean): number => {
  let sum = 0
  for (let i = 0; isLong ? i < 9 : i < 3; i++) sum += i
  return sum
}
