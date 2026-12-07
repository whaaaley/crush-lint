export const nameOf = (node: object): string => String(Reflect.get(node, 'name'))
