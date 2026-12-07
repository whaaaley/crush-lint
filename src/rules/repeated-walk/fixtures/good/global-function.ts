export const copies = (items: number[]): number[][] => {
  const first = structuredClone(items)
  const second = structuredClone(items)
  return [first, second]
}
