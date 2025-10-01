import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { v4 as uuidv4 } from 'uuid'

export interface Order {
  id: string
  orderNumber: string
  userEmail: string
  userName: string
  items: Array<{
    id: string
    name: string
    price: number
    quantity: number
    image: string
  }>
  total: number
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled'
  shippingAddress: {
    street: string
    city: string
    state: string
    zipCode: string
    country: string
  }
  createdAt: string
  estimatedDelivery?: string
  trackingNumber?: string
}

interface OrderStore {
  orders: Order[]
  createOrder: (orderData: Omit<Order, 'id' | 'orderNumber' | 'status' | 'createdAt'>) => Order
  getOrderByNumber: (orderNumber: string) => Order | undefined
  getOrdersByEmail: (email: string) => Order[]
  updateOrderStatus: (orderNumber: string, status: Order['status']) => void
  updateTracking: (orderNumber: string, trackingNumber: string) => void
}

export const useOrderStore = create<OrderStore>()(
  persist(
    (set, get) => ({
      orders: [],
      
      createOrder: (orderData) => {
        const orderNumber = `LJ${Date.now().toString().slice(-8)}`
        const order: Order = {
          id: uuidv4(),
          orderNumber,
          status: 'pending',
          createdAt: new Date().toISOString(),
          ...orderData
        }
        
        set({
          orders: [...get().orders, order]
        })
        
        return order
      },
      
      getOrderByNumber: (orderNumber) => {
        return get().orders.find(order => order.orderNumber === orderNumber)
      },
      
      getOrdersByEmail: (email) => {
        return get().orders.filter(order => order.userEmail === email)
      },
      
      updateOrderStatus: (orderNumber, status) => {
        set({
          orders: get().orders.map(order =>
            order.orderNumber === orderNumber
              ? { ...order, status }
              : order
          )
        })
      },
      
      updateTracking: (orderNumber, trackingNumber) => {
        set({
          orders: get().orders.map(order =>
            order.orderNumber === orderNumber
              ? { 
                  ...order, 
                  trackingNumber,
                  status: 'shipped' as const,
                  estimatedDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
                }
              : order
          )
        })
      }
    }),
    {
      name: 'order-storage',
    }
  )
)
