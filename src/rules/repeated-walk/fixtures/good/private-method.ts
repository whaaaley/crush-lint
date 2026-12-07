export class Totals {
  #items: number[] = []

  #log(): void {
    console.log(this.#items.length)
  }

  both(): void {
    this.#log()
    this.#log()
  }
}
