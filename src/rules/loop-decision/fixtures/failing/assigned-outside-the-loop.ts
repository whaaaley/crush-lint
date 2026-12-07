export const shown = (items: number[], isLoud: boolean): number[] => {
  let isShown = false
  isShown = isLoud
  return items.map((item) => (isShown ? item : 0))
}
