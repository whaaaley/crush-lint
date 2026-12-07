const same = <T>(a: T): T => a

export const kept = (n: number): number => same<number>(n)
