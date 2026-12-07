const consumed = (n: number): number => {
  return n + 10
}
const forwarded = (n: number): number => consumed(n)
