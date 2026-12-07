export const makers = (items: number[], isLoud: boolean): (() => string)[] => items.map((item) => () => (isLoud ? `${item}!` : `${item}`))
