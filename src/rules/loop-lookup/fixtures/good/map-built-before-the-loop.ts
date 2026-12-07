type Customer = { id: number; name: string }
export const namesOf = (orders: { customer: number }[], customers: Customer[]): string[] => {
  const nameOf = new Map(customers.map((customer) => [customer.id, customer.name]))
  return orders.map((order) => nameOf.get(order.customer) ?? '')
}
