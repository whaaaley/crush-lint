export const parse = (raw: string): number => {
  if (!raw) throw new Error('empty')
  return Number(raw)
}
