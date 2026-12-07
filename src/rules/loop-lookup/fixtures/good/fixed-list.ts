const fixed = [1, 2, 3]
export const inFixed = (items: number[]): (number | undefined)[] => items.map((item) => fixed.find((number) => number === item))
