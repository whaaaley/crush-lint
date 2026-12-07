export const firstAbove = (items: number[], choices: number[]): (number | undefined)[] => items.map((item) => choices.find((choice) => choice > item))
