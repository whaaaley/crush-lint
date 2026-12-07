export const deep = (all: number[]): boolean => {
  const visit = (id: number): boolean => all.some((each) => each === id) && visit(id + 1)
  return visit(0)
}
