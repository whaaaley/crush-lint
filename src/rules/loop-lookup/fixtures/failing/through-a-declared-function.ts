export const known = (ids: number[], all: { id: number }[]): boolean[] => {
  function isKnown(id: number): boolean {
    return all.some((each) => each.id === id)
  }
  return ids.map((id) => isKnown(id))
}
