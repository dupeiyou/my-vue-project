<template>
  <DefaultLayout>
    <!-- 分类导航 -->
    <div class="category-nav">
      <div
        v-for="cat in categories"
        :key="cat.id"
        class="category-item"
        :class="{ active: activeCategory === cat.id }"
        @click="activeCategory = cat.id"
      >
        <span class="category-icon">{{ cat.icon }}</span>
        <span>{{ cat.name }}</span>
      </div>
    </div>

    <!-- 商品列表 -->
    <div class="product-grid">
      <ProductCard
        v-for="product in filteredProducts"
        :key="product.id"
        :product="product"
      />
    </div>

    <!-- 购物车悬浮球（移动端） -->
    <div class="cart-float" @click="$router.push('/cart')">
      <el-badge :value="cartStore.totalCount" :hidden="cartStore.totalCount === 0">
        <el-button type="primary" :icon="ShoppingCart" circle size="large" />
      </el-badge>
    </div>
  </DefaultLayout>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { ShoppingCart } from '@element-plus/icons-vue'
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import ProductCard from '@/components/ProductCard.vue'
import { useCartStore } from '@/stores/cart'
import { categories, type Category, type Product } from '@/types'

import Burger1Img from '@/assets/images/burger1.jpg'
import Burger2Img from '@/assets/images/burger2.jpg'
import Pizza1Img from '@/assets/images/pizza1.jpg'
import Sushi1Img from '@/assets/images/sushi1.jpg'
import Drink1Img from '@/assets/images/drink1.jpg'
import Dessert1Img from '@/assets/images/dessert1.jpg'
const cartStore = useCartStore()

// 模拟商品数据
const products = ref<Product[]>([
  {
    id: '1',
    name: '经典牛肉汉堡',
    price: 28,
    image:Burger1Img,
    category: 'burger',
    description: '澳洲进口牛肉，搭配新鲜蔬菜',
    sales: 128
  },
  {
    id: '2',
    name: '夏威夷披萨',
    price: 48,
    image: Pizza1Img,
    category: 'pizza',
    description: '火腿、菠萝、芝士',
    sales: 89
  },
  {
    id: '3',
    name: '三文鱼寿司',
    price: 38,
    image: Sushi1Img,
    category: 'sushi',
    description: '新鲜三文鱼，入口即化',
    sales: 256
  },
  {
    id: '4',
    name: '珍珠奶茶',
    price: 15,
    image: Drink1Img,
    category: 'drink',
    description: 'Q弹珍珠，香浓奶茶',
    sales: 342
  },
  {
    id: '5',
    name: '提拉米苏',
    price: 22,
    image: Dessert1Img,
    category: 'dessert',
    description: '意大利经典甜品',
    sales: 167
  },
  {
    id: '6',
    name: '辣味鸡肉汉堡',
    price: 26,
    image: Burger2Img,
    category: 'burger',
    description: '秘制辣酱，鲜嫩鸡肉',
    sales: 94
  }
])

// 当前选中的分类
const activeCategory = ref<Category>('burger')

// 筛选后的商品
const filteredProducts = computed(() => {
  return products.value.filter(p => p.category === activeCategory.value)
})
</script>

<style scoped>
.category-nav {
  display: flex;
  gap: 8px;
  background: white;
  padding: 12px 16px;
  border-radius: 12px;
  margin-bottom: 20px;
  overflow-x: auto;
}

.category-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 8px 16px;
  border-radius: 24px;
  cursor: pointer;
  transition: all 0.2s;
  white-space: nowrap;
}

.category-item:hover {
  background-color: #f5f5f5;
}

.category-item.active {
  background-color: #ff6b35;
  color: white;
}

.category-icon {
  font-size: 20px;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
}

.cart-float {
  position: fixed;
  bottom: 80px;
  right: 20px;
  z-index: 99;
}

@media (min-width: 768px) {
  .cart-float {
    display: none;
  }
}
</style>