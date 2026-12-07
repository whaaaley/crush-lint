export const shares = (items: number[], all: number[]): number[] => {
  let kept: number[] = []
  return items.map((item) => {
    kept = all
    return item / all.reduce((sum, each) => sum + each, 0) + kept.length
  })
}
