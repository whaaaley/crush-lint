export const known = (ids: number[], all: number[]): boolean[] =>
  ids.map((id) =>
    all.some(function* (each): Generator<never, boolean> {
      return each === id
    }),
  )
