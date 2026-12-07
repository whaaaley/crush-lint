export const partOf = (items: { key: number; values: number[] }[]): (number | undefined)[] => items.map((item) => item.values.find((number) => number === item.key))
