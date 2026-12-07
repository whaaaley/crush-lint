export const known = (ids: number[], all: number[]): boolean[] => ids.map((id) => all.some(async (each) => each === id))
