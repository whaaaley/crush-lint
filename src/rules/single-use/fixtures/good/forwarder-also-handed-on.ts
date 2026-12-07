declare const consume: (a: number) => number
const forward = (a: number): number => consume(a)

export const first = (n: number): number => forward(n)
export const all = (ns: number[]): number[] => ns.map(forward)
