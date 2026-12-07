export class Store {
  #items: number[] = []

  #find(match: (item: number) => boolean): number | undefined {
    return this.#items.find(match)
  }

  all(ids: number[]): (number | undefined)[] {
    const found: (number | undefined)[] = []
    for (const id of ids) found.push(this.#find((item) => item === id))
    return found
  }
}
