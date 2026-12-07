export class Totals {
  items: number[] = []

  twice(one: (n: number) => void, two: (n: number) => void): void {
    this.items.forEach(one)
    this.items.forEach(two)
  }
}
