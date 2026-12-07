export const known = (ids: unknown[], all: { id: unknown }[]): boolean[] => ids.map((id) => all.some((each) => each.id == id))
