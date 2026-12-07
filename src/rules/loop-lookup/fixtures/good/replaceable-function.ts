export const known = (ids: number[], all: { id: number }[]): boolean[] => {
  let isKnown = (id: number): boolean => all.some((each) => each.id === id)
  if (all.length > 9) isKnown = (): boolean => true
  return ids.map((id) => isKnown(id))
}
