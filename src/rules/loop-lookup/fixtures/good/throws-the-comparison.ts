export const checkedOf = (items: number[], ids: number[]): (number | undefined)[] => {
  const checked: (number | undefined)[] = []
  for (const id of ids) {
    checked.push(
      items.find((item) => {
        throw item === id
      }),
    )
  }
  return checked
}
