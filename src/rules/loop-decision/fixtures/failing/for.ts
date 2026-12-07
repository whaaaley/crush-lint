export const firstOf = (count: number, isOdd: boolean): number[] => {
  const found: number[] = []
  for (let i = 0; i < count; i++) found.push(isOdd ? i * 2 + 1 : i * 2)
  return found
}
