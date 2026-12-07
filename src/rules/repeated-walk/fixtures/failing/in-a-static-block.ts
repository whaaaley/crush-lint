declare const items: number[]
declare const one: (n: number) => void
export class Holder {
  static {
    items.forEach(one)
    items.forEach(one)
  }
}
