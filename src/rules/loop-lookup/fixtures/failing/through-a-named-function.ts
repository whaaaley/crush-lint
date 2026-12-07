type Customer = { id: number; name: string }
export const namesOf = (orders: { customer: number }[], customers: Customer[]): (Customer | undefined)[] => {
  const customerOf = (id: number): Customer | undefined => customers.find((customer) => customer.id === id)
  return orders.map((order) => customerOf(order.customer))
}
