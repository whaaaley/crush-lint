export const known = (ids: number[], all: number[], log: (n: number) => void): boolean[] =>
  ids.map((id) =>
    all.some((each) => {
      log(each)
      return each === id
    }),
  )
