export const toggles = (items: number[], options: { verbose: boolean }, emit: (n: number) => void): void => {
  for (const item of items) {
    options.verbose = !options.verbose
    if (options.verbose) emit(item)
  }
}
