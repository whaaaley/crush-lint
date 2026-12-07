declare const store: { consume: (a: number) => number }
const forward = (a: number): number => store.consume(a)
export const first = (n: number): number => forward(n)
export const second = (n: number): number => forward(n)
