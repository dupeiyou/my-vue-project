<template>
  <DefaultLayout>
    <div class="cart-container">
      <h2 class="page-title">我的购物车</h2>

      <div class="cart-content">
        <!-- 购物车列表 -->
        <div class="cart-list">
          <div v-if="cartStore.cartItems.length === 0" class="cart-empty">
            <el-empty description="购物车还是空的，去点餐吧~" />
            <el-button type="primary" @click="$router.push('/')">去点餐</el-button>
          </div>

          <template v-else>
            <div class="cart-header">
              <span>商品信息</span>
              <span>单价</span>
              <span>数量</span>
              <span>小计</span>
              <span>操作</span>
            </div>

            <div class="cart-items">
              <div v-for="item in cartStore.cartItems" :key="item.id" class="cart-item">
                <div class="item-info">
                  <img :src="item.image" :alt="item.name" class="item-image" />
                  <div class="item-name">{{ item.name }}</div>
                </div>

                <div class="item-price">¥{{ item.price }}</div>

                <div class="item-quantity">
                  <el-button size="small" @click="cartStore.updateQuantity(item.id, item.quantity - 1)">-</el-button>
                  <span>{{ item.quantity }}</span>
                  <el-button size="small" @click="cartStore.updateQuantity(item.id, item.quantity + 1)">+</el-button>
                </div>

                <div class="item-subtotal">¥{{ item.price * item.quantity }}</div>

                <div class="item-actions">
                  <el-button link type="danger" @click="cartStore.removeItem(item.id)">删除</el-button>
                </div>
              </div>
            </div>
          </template>
        </div>

        <!-- 价格统计 -->
        <div class="cart-summary" v-if="cartStore.cartItems.length > 0">
          <div class="summary-row">
            <span>商品总价</span>
            <span>¥{{ cartStore.totalPrice }}</span>
          </div>
          <div class="summary-row">
            <span>配送费</span>
            <span>¥5</span>
          </div>
          <div class="summary-row total">
            <span>实付金额</span>
            <span>¥{{ cartStore.totalPrice + 5 }}</span>
          </div>
          <el-button type="primary" size="large" @click="$router.push('/order-confirm')">
            去结算
          </el-button>
        </div>
      </div>
    </div>
  </DefaultLayout>
</template>

<script setup lang="ts">
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import { useCartStore } from '@/stores/cart'

const cartStore = useCartStore()
</script>

<style scoped>
.cart-container {
  background: white;
  border-radius: 12px;
  padding: 20px;
}

.page-title {
  margin: 0 0 20px;
  font-size: 24px;
  color: #333;
}

.cart-content {
  display: flex;
  gap: 24px;
  flex-wrap: wrap;
}

.cart-list {
  flex: 2;
  min-width: 280px;
}

.cart-summary {
  flex: 1;
  min-width: 250px;
  background: #f9f9f9;
  padding: 20px;
  border-radius: 12px;
  height: fit-content;
}

.cart-header {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr 80px;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid #eee;
  color: #999;
  font-size: 14px;
}

.cart-item {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr 80px;
  align-items: center;
  padding: 16px 0;
  border-bottom: 1px solid #eee;
}

.item-info {
  display: flex;
  gap: 12px;
  align-items: center;
}

.item-image {
  width: 60px;
  height: 60px;
  border-radius: 8px;
  object-fit: cover;
}

.item-name {
  font-weight: 500;
}

.item-quantity {
  display: flex;
  align-items: center;
  gap: 12px;
}

.item-subtotal {
  color: #ff6b35;
  font-weight: bold;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  padding: 12px 0;
  border-bottom: 1px solid #eee;
}

.summary-row.total {
  border-bottom: none;
  font-size: 18px;
  font-weight: bold;
  color: #ff6b35;
}

.cart-empty {
  text-align: center;
  padding: 60px 0;
}

@media (max-width: 768px) {
  .cart-header {
    display: none;
  }
  
  .cart-item {
    grid-template-columns: 1fr;
    gap: 12px;
  }
  
  .item-info {
    justify-content: space-between;
  }
}
</style>