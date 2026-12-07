export const withUpdate = (items: number[], log: (item: number) => void): void => {
  items.forEach(log)
  items.push(1)
  items.forEach(log)
}
