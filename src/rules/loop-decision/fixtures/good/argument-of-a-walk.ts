export const pickedOf = (items: number[], isLoud: boolean): number[] => items.map(isLoud ? (item) => item * 2 : (item) => item)
