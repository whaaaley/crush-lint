const add = async (n: number): Promise<number> => n + 6
export const answer = (n: number): Promise<number> => add(n)
