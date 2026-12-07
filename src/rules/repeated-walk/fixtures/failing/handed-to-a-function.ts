declare const walk: (items: number[], read: (n: number) => void) => void
export const twice = (items: number[], log: (n: number) => void): void => {
  walk(items, (item) => log(item))
  walk(items, (item) => log(item + 1))
}
