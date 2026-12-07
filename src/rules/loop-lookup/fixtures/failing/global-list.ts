export const passedOf = (names: string[]): (string | undefined)[] => {
  const passed: (string | undefined)[] = []
  for (const name of names) passed.push(process.argv.find((arg) => arg === name))
  return passed
}
