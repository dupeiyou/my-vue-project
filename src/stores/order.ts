import { defineStore } from 'pinia'
import type { Order, CartItem, Address } from '@/types'

export const useOrderStore = defineStore('order', {
  state: () => ({
    orders: [] as Order[]
  }),
  
  getters: {
    // 根据状态筛选订单
    getOrdersByStatus: (state) => (status: string): Order[] => {
      if (status === 'all') return state.orders
      return state.orders.filter(order => order.status === status)
    }
  },
  
  actions: {
    // 创建订单
    createOrder(items: CartItem[], totalAmount: number, address: Address) {
      const newOrder: Order = {
        id: Date.now().toString(),
        orderNo: `ORD${Date.now()}`,
        items: [...items],
        totalAmount,
        status: 'pending',
        createTime: Date.now(),
        address
      }
      
      this.orders.unshift(newOrder)
      this.saveToLocalStorage()
      return newOrder
    },
    
    // 保存到 localStorage
    saveToLocalStorage() {
      localStorage.setItem('orders', JSON.stringify(this.orders))
    },
    
    // 从 localStorage 加载
    loadFromLocalStorage() {
      const saved = localStorage.getItem('orders')
      if (saved) {
        this.orders = JSON.parse(saved)
      }
    }
  }
})