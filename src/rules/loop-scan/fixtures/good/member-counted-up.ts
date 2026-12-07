export const above = (items: number[], all: number[], state: { least: number }): number[][] =>
  items.map(() => {
    state.least++
    return all.filter((each) => each > state.least)
  })
