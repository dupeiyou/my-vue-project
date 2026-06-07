import { defineStore } from 'pinia'
import type { CartItem, Product } from '@/types'

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [] as CartItem[]
  }),
  
  getters: {
    // 购物车商品总数
    totalCount: (state): number => {
      return state.items.reduce((sum, item) => sum + item.quantity, 0)
    },
    
    // 购物车总价
    totalPrice: (state): number => {
      return state.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
    },
    
    // 购物车列表
    cartItems: (state): CartItem[] => {
      return state.items
    }
  },
  
  actions: {
    // 添加商品到购物车
    addToCart(product: Product) {
      const existingItem = this.items.find(item => item.productId === product.id)
      
      if (existingItem) {
        existingItem.quantity++
      } else {
        this.items.push({
          id: Date.now().toString(),
          productId: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity: 1
        })
      }
      
      this.saveToLocalStorage()
    },
    
    // 更新数量
    updateQuantity(id: string, quantity: number) {
      const item = this.items.find(item => item.id === id)
      if (item && quantity > 0) {
        item.quantity = quantity
      } else if (item && quantity <= 0) {
        this.removeItem(id)
      }
      this.saveToLocalStorage()
    },
    
    // 删除商品
    removeItem(id: string) {
      this.items = this.items.filter(item => item.id !== id)
      this.saveToLocalStorage()
    },
    
    // 清空购物车
    clearCart() {
      this.items = []
      this.saveToLocalStorage()
    },
    
    // 保存到 localStorage
    saveToLocalStorage() {
      localStorage.setItem('cart', JSON.stringify(this.items))
    },
    
    // 从 localStorage 加载
    loadFromLocalStorage() {
      const saved = localStorage.getItem('cart')
      if (saved) {
        this.items = JSON.parse(saved)
      }
    }
  }
})