export const shown = (items: number[], isLoud: boolean): number[][] => items.map((item) => [1, 2].map((by) => (isLoud ? item * by : by)))
