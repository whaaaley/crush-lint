export const read = (node: object): void => {
  const name = Reflect.get(node, 'name')
  console.log(name)
}
