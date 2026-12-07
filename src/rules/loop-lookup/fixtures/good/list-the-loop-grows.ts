export const uniqueOf = (items: { id: number }[]): { id: number }[] => {
  const kept: { id: number }[] = []
  for (const item of items) {
    if (!kept.some((each) => each.id === item.id)) kept.push(item)
  }

  return kept
}
