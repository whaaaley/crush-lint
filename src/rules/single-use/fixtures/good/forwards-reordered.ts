declare const consume: (a: number, b: number) => number
const forward = (a: number, b: number): number => consume(b, a)
export const first = (n: number): number => forward(n, 1)
export const second = (n: number): number => forward(1, n)
