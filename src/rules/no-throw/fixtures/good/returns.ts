export const parse = (raw: string): number | Error => {
  if (!raw) return new Error('empty')
  return Number(raw)
}
