export const foundOf = (items: number[], ids: number[]): (number | undefined)[] => {
  const found: (number | undefined)[] = []
  for (const id of ids) {
    found.push(
      items.find((item) => {
        return item === id
        console.log(item)
      }),
    )
  }
  return found
}
