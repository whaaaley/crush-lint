export const twice = (items: number[], forEach: 'forEach', one: (n: number) => void): void => {
  items[forEach](one)
  items[forEach](one)
}
