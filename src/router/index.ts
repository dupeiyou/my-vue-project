import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/Home.vue')
    },
    {
      path: '/cart',
      name: 'cart',
      component: () => import('@/views/Cart.vue')
    },
    {
      path: '/order-confirm',
      name: 'orderConfirm',
      component: () => import('@/views/OrderConfirm.vue')
    },
    {
      path: '/orders',
      name: 'orders',
      component: () => import('@/views/OrderList.vue')
    }
  ]
})

export default router