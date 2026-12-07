export const known = (ids: number[], all: { id: number }[]): boolean[] =>
  ids.map((id) =>
    all.some((each) => {
      return id === each.id
    }),
  )
