export const twice = (lists: Record<'a' | 'b', number[]>, key: 'a' | 'b', one: (n: number) => void): void => {
  lists[key].forEach(one)
  lists[key].forEach(one)
}
