export const afterFirst = (items: number[]): number[] => {
  let seen = false
  const rest: number[] = []
  for (const item of items) {
    if (seen) rest.push(item)
    seen = true
  }

  return rest
}
