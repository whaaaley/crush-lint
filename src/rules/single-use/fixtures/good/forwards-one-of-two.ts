declare const consume: (a: number, b: number) => number
const forward = (a: number, _b: number): number => consume(a, 1)
export const first = (n: number): number => forward(n, 2)
export const second = (n: number): number => forward(n, 3)
