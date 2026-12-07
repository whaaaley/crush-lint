declare const log: (items: number[]) => void
export const twice = (items: number[]): void => {
  log(items)
  log(items)
}
