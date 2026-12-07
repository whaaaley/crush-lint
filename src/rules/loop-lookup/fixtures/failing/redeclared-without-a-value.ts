export const foundOf = (first: number[], ids: number[]): (number | undefined)[] => {
  const found: (number | undefined)[] = []
  var list = first
  for (const id of ids) {
    var list: number[]
    found.push(list.find((item) => item === id))
  }
  return found
}
