const consume = (n: number): number => {
  return n + 10
}
const forward = (n: number): number => consume(n)
export const answer = (n: number): number[] => [forward(n), forward(n + 1)]
