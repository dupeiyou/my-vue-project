<template>
  <DefaultLayout>
    <div class="order-list">
      <h2 class="page-title">我的订单</h2>

      <!-- 订单状态标签 -->
      <div class="order-tabs">
        <el-tabs v-model="activeTab">
          <el-tab-pane label="全部" name="all" />
          <el-tab-pane label="待支付" name="pending" />
          <el-tab-pane label="配送中" name="delivering" />
          <el-tab-pane label="已完成" name="completed" />
        </el-tabs>
      </div>

      <!-- 订单列表 -->
      <div class="orders">
        <div v-if="filteredOrders.length === 0" class="order-empty">
          <el-empty description="暂无订单" />
        </div>

        <div v-for="order in filteredOrders" :key="order.id" class="order-card">
          <div class="order-header">
            <div class="order-number">订单号：{{ order.orderNo }}</div>
            <div class="order-status" :class="order.status">
              {{ orderStatusMap[order.status] }}
            </div>
          </div>

          <div class="order-items">
            <div v-for="item in order.items" :key="item.id" class="order-item">
              <img :src="item.image" class="order-item-image" />
              <div class="order-item-info">
                <div class="order-item-name">{{ item.name }}</div>
                <div class="order-item-price">¥{{ item.price }} x {{ item.quantity }}</div>
              </div>
              <div class="order-item-total">¥{{ item.price * item.quantity }}</div>
            </div>
          </div>

          <div class="order-footer">
            <div class="order-total">
              共 {{ order.items.length }} 件商品 实付：¥{{ order.totalAmount }}
            </div>
            <div class="order-actions">
              <el-button v-if="order.status === 'pending'" type="primary" size="small">
                去支付
              </el-button>
              <el-button v-if="order.status === 'completed'" size="small">
                再次购买
              </el-button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </DefaultLayout>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import { useOrderStore } from '@/stores/order'
import { orderStatusMap } from '@/types'

const orderStore = useOrderStore()
orderStore.loadFromLocalStorage()

const activeTab = ref('all')

const filteredOrders = computed(() => {
  if (activeTab.value === 'all') {
    return orderStore.orders
  }
  return orderStore.orders.filter(order => order.status === activeTab.value)
})
</script>

<style scoped>
.order-list {
  background: white;
  border-radius: 12px;
  padding: 20px;
}

.page-title {
  margin: 0 0 20px;
  font-size: 24px;
}

.order-tabs {
  margin-bottom: 20px;
}

.order-card {
  background: #f9f9f9;
  border-radius: 12px;
  margin-bottom: 16px;
  overflow: hidden;
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  background: white;
  border-bottom: 1px solid #eee;
}

.order-number {
  font-size: 14px;
  color: #666;
}

.order-status {
  font-size: 14px;
  font-weight: 500;
}

.order-status.pending {
  color: #ff6b35;
}

.order-status.delivering {
  color: #1890ff;
}

.order-status.completed {
  color: #52c41a;
}

.order-items {
  padding: 16px;
}

.order-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px 0;
  border-bottom: 1px solid #eee;
}

.order-item:last-child {
  border-bottom: none;
}

.order-item-image {
  width: 50px;
  height: 50px;
  border-radius: 8px;
  object-fit: cover;
}

.order-item-info {
  flex: 1;
}

.order-item-name {
  font-weight: 500;
  margin-bottom: 4px;
}

.order-item-price {
  font-size: 12px;
  color: #999;
}

.order-item-total {
  font-weight: bold;
  color: #ff6b35;
}

.order-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  background: white;
  border-top: 1px solid #eee;
}

.order-total {
  font-size: 14px;
  color: #333;
}

.order-empty {
  text-align: center;
  padding: 60px 0;
}
</style>