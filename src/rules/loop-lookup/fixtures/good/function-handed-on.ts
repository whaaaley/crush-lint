declare const run: (check: (id: number) => boolean) => boolean
export const known = (ids: number[], all: { id: number }[]): boolean[] => {
  const isKnown = (id: number): boolean => all.some((each) => each.id === id)
  return ids.map((id) => run(isKnown) && id > 0)
}
