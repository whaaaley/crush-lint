export const markedOf = (items: number[], key: string): Record<string, number> => {
  const record: Record<string, number> = {}
  for (const item of items) record[key] = key ? item : 0
  return record
}
