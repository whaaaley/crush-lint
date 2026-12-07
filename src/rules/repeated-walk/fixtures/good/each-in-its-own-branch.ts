export const either = (items: number[], isFirst: boolean, isSecond: boolean, one: (n: number) => void): void => {
  if (isFirst) for (const item of items) one(item)
  if (isSecond) {
    for (const item of items) one(-item)
  }
}
