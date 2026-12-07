export const foundOf = (first: number[], lists: number[][], ids: number[]): (number | undefined)[] => {
  const found: (number | undefined)[] = []
  var list = first
  for (const id of ids) {
    var list = lists[id] ?? first
    found.push(list.find((item) => item === id))
  }
  return found
}
