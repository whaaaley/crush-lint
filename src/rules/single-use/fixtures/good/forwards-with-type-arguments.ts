declare const consume: <T>(a: T) => T
const forward = (a: number): number => consume<number>(a)
export const first = (n: number): number => forward(n)
export const second = (n: number): number => forward(n)
