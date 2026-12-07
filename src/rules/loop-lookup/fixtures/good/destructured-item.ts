export const known = (ids: number[], all: { id: number }[]): boolean[] => ids.map((own) => all.some(({ id }) => id === own))
