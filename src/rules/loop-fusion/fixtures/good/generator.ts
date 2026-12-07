function* one(items: number[]): Generator<number> {
  for (const item of items) yield item
}

function* two(items: number[]): Generator<number> {
  for (const item of items) yield -item
}

export const both = (items: number[]): Generator<number>[] => {
  const first = one(items)
  const second = two(items)
  return [first, second]
}
