export const known = (ids: number[], all: { id: number }[]): boolean[] => {
  const isKnown = (id: number): boolean => all.some((each) => each.id === id)
  const isNew = (id: number): boolean => !isKnown(id)
  return ids.map((id) => isNew(id))
}
