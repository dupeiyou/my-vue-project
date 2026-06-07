<template>
  <div class="app-layout">
    <!-- 头部导航 -->
    <header class="app-header">
      <div class="header-container">
        <div class="logo" @click="$router.push('/')">
          🍔 美食点餐系统
        </div>
        <div class="header-actions">
          <el-badge :value="cartStore.totalCount" :hidden="cartStore.totalCount === 0">
            <el-button :icon="ShoppingCart" circle @click="$router.push('/cart')" />
          </el-badge>
          <el-button :icon="User" circle @click="$router.push('/orders')" />
        </div>
      </div>
    </header>

    <!-- 主内容区 -->
    <main class="app-main">
      <slot />
    </main>

    <!-- 底部 -->
    <footer class="app-footer">
      <div class="footer-container">
        <span>© 2024 美食点餐系统</span>
        <span>关于我们 | 联系我们</span>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ShoppingCart, User } from '@element-plus/icons-vue'
import { useCartStore } from '@/stores/cart'

const cartStore = useCartStore()
</script>

<style scoped>
.app-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.app-header {
  background-color: #ff6b35;
  color: white;
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.header-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  height: 60px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  font-size: 20px;
  font-weight: bold;
  cursor: pointer;
}

.header-actions {
  display: flex;
  gap: 12px;
}

.app-main {
  flex: 1;
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  width: 100%;
}

.app-footer {
  background-color: #333;
  color: #999;
  padding: 20px;
  text-align: center;
}

.footer-container {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
}
</style>