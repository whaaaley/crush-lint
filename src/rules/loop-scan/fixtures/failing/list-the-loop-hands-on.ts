declare const log: { write: (all: number[]) => void }
export const shares = (items: number[], all: number[]): number[] =>
  items.map((item) => {
    log.write(all)
    return item / all.reduce((sum, each) => sum + each, 0)
  })
