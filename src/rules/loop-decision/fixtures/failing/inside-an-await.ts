export const doubledOf = async (items: number[], isDouble: boolean): Promise<number[]> => {
  const out: number[] = []
  for (const item of items) out.push(await (isDouble ? item * 2 : item))
  return out
}
