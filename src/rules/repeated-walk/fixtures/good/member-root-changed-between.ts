export const twice = (state: { items: number[] }, next: { items: number[] }): number[][] => {
  const first = state.items.map((item) => item + 1)
  state = next
  const second = state.items.map((item) => item * 2)
  return [first, second]
}
