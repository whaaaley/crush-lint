export const isOwn = (node: object, id: object): boolean => Reflect.get(node, 'id') === id
