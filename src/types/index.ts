// 菜品分类类型
export type Category = 'burger' | 'pizza' | 'sushi' | 'drink' | 'dessert'

// 分类配置
export const categories: { id: Category; name: string; icon: string }[] = [
  { id: 'burger', name: '汉堡', icon: '🍔' },
  { id: 'pizza', name: '披萨', icon: '🍕' },
  { id: 'sushi', name: '寿司', icon: '🍣' },
  { id: 'drink', name: '饮品', icon: '🥤' },
  { id: 'dessert', name: '甜品', icon: '🍰' }
]

// 商品信息
export interface Product {
  id: string
  name: string
  price: number
  image: string
  category: Category
  description: string
  sales: number
}

// 购物车商品
export interface CartItem {
  id: string
  productId: string
  name: string
  price: number
  image: string
  quantity: number
}

// 订单状态
export type OrderStatus = 'pending' | 'paid' | 'delivering' | 'completed' | 'cancelled'

// 订单状态文本映射
export const orderStatusMap: Record<OrderStatus, string> = {
  pending: '待支付',
  paid: '已支付',
  delivering: '配送中',
  completed: '已完成',
  cancelled: '已取消'
}

// 收货地址
export interface Address {
  name: string
  phone: string
  address: string
}

// 订单信息
export interface Order {
  id: string
  orderNo: string
  items: CartItem[]
  totalAmount: number
  status: OrderStatus
  createTime: number
  address: Address
}