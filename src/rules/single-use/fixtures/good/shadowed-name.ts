const add = (n: number): number => n + 1
export const answer = (add: (n: number) => number): number => add(1)
export const adders = [add]
