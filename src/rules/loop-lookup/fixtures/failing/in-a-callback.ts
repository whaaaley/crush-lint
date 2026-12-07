type Order = { customer: number }
type Customer = { id: number; name: string }
export const namesOf = (orders: Order[], customers: Customer[]): (Customer | undefined)[] => orders.map((order) => customers.find((customer) => customer.id === order.customer))
