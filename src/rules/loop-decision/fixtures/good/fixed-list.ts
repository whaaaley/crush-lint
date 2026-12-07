export const small = (isLoud: boolean): string[] => [1, 2].map((item) => (isLoud ? `${item}!` : `${item}`))
