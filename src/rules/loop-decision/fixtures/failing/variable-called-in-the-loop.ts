export const checkedOf = (items: number[], check: (() => boolean) | undefined): number[] => items.map((item) => (check ? (check(), item) : 0))
