export const lowered = (items: number[], names: string[]): string[][] => items.map((item) => names.map((name) => name.toLowerCase()).concat(String(item)))
