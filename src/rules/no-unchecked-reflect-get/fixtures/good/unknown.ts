export const read = (node: object): string | null => {
  const name: unknown = Reflect.get(node, 'name')
  return typeof name === 'string' ? name : null
}
