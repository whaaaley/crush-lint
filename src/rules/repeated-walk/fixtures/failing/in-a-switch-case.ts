export const twice = (kind: string, items: number[], one: (n: number) => void, two: (n: number) => void): void => {
  switch (kind) {
    case 'both':
      items.forEach(one)
      items.forEach(two)
  }
}
