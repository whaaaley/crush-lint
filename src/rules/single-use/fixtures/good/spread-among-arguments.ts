const add = (a: number, b: number): number => a + b

export const summed = (pair: [number]): number => add(...pair, 1)
