export const foundOf = (items, ids) => {
  function Finder(id) {
    this.found = items.find((item) => item === id)
  }

  const found = []
  for (const id of ids) found.push(new Finder(id).found)
  return found
}
