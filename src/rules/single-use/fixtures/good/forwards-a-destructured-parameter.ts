declare const consume: (a: { n: number }) => number
const forward = ({ n }: { n: number }): number => consume({ n })
export const first = (n: number): number => forward({ n })
export const second = (n: number): number => forward({ n })
