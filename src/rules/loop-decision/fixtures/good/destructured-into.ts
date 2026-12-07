export const states = (pairs: boolean[][]): number[] => {
  let isOn = false
  const found: number[] = []
  for (const pair of pairs) {
    if (isOn) found.push(1)
    for ([isOn = false] of [pair]) found.push(2)
  }

  return found
}
