declare const helpers: { walk: (items: number[], read: (n: number) => void) => void }
export const twice = (items: number[], log: (n: number) => void): void => {
  helpers.walk(items, (item) => log(item))
  helpers.walk(items, (item) => log(item + 1))
}
