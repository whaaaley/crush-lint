export const enabledOf = (items: number[], enabled: () => boolean): number[] => items.map((item) => (enabled() ? item : 0))
