export const label = 'none'
const down = (n: number): number => (n === 0 ? 0 : down(n - 1))
