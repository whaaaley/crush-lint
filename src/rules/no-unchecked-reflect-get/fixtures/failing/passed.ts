declare const use: (value: string) => void
export const read = (node: object): void => use(Reflect.get(node, 'name'))
