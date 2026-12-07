const isNumber = (value: unknown): value is number => typeof value === 'number'
export const answer = (value: unknown): boolean => isNumber(value)
