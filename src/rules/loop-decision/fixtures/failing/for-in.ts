export const keysOf = (record: Record<string, number>, isUpper: boolean): string[] => {
  const keys: string[] = []
  for (const key in record) keys.push(isUpper ? key.toUpperCase() : key)
  return keys
}
