const isBig = (a: number): boolean => a > 2

export const big = (n: number): boolean => isBig(n) || n > 1000000000000000000000000000000000000
