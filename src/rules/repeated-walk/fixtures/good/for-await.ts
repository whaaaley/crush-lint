export const twice = async (items: AsyncIterable<number>, one: (n: number) => void): Promise<void> => {
  for await (const item of items) one(item)
  for await (const item of items) one(item)
}
