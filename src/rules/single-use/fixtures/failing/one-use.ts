const isBig = (n: number): boolean => n > 10
export const label = (n: number): string => (isBig(n) ? 'heavy' : 'light')
