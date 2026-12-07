export const total = (items: number[], isAll: boolean): number => {
  let sum = 0
  for (const item of isAll ? items : []) sum += item
  return sum
}
