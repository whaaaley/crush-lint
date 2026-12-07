function one(items: number[], log: (n: number) => void): void {
  for (const item of items) log(item)
}

function two(items: number[], log: (n: number) => void): void {
  for (const item of items) log(-item)
}

export const both = (items: number[], log: (n: number) => void): void => {
  one(items, log)
  two(items, log)
}
