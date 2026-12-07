const down = (n: number): number => (n === 0 ? 0 : down(n - 1))
export const answer = (n: number): number => down(n)
