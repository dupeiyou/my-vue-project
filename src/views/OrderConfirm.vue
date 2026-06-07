<template>
  <DefaultLayout>
    <div class="order-confirm">
      <h2 class="page-title">确认订单</h2>

      <div class="order-content">
        <div class="order-info">
          <!-- 收货信息 -->
          <div class="section">
            <h3>收货信息</h3>
            <el-form :model="addressForm" label-width="80px">
              <el-form-item label="收货人">
                <el-input v-model="addressForm.name" placeholder="请输入姓名" />
              </el-form-item>
              <el-form-item label="联系电话">
                <el-input v-model="addressForm.phone" placeholder="请输入电话" />
              </el-form-item>
              <el-form-item label="详细地址">
                <el-input v-model="addressForm.address" placeholder="请输入详细地址" />
              </el-form-item>
            </el-form>
          </div>

          <!-- 商品清单 -->
          <div class="section">
            <h3>商品清单</h3>
            <div class="order-items">
              <div v-for="item in cartStore.cartItems" :key="item.id" class="order-item">
                <img :src="item.image" class="order-item-image" />
                <div class="order-item-info">
                  <div class="order-item-name">{{ item.name }}</div>
                  <div class="order-item-price">¥{{ item.price }} x {{ item.quantity }}</div>
                </div>
                <div class="order-item-total">¥{{ item.price * item.quantity }}</div>
              </div>
            </div>
          </div>
        </div>

        <!-- 订单统计 -->
        <div class="order-summary">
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
          <el-button type="primary" size="large" @click="submitOrder">提交订单</el-button>
        </div>
      </div>
    </div>
  </DefaultLayout>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import { useCartStore } from '@/stores/cart'
import { useOrderStore } from '@/stores/order'

const router = useRouter()
const cartStore = useCartStore()
const orderStore = useOrderStore()

const addressForm = reactive({
  name: '',
  phone: '',
  address: ''
})

const submitOrder = () => {
  if (!addressForm.name || !addressForm.phone || !addressForm.address) {
    ElMessage.warning('请填写完整的收货信息')
    return
  }
  
  orderStore.createOrder(
    cartStore.cartItems,
    cartStore.totalPrice + 5,
    { ...addressForm }
  )
  
  cartStore.clearCart()
  ElMessage.success('订单提交成功！')
  router.push('/orders')
}
</script>

<style scoped>
.order-confirm {
  background: white;
  border-radius: 12px;
  padding: 20px;
}

.page-title {
  margin: 0 0 20px;
  font-size: 24px;
}

.order-content {
  display: flex;
  gap: 24px;
  flex-wrap: wrap;
}

.order-info {
  flex: 2;
  min-width: 280px;
}

.section {
  margin-bottom: 24px;
  padding: 16px;
  background: #f9f9f9;
  border-radius: 12px;
}

.section h3 {
  margin: 0 0 16px;
  font-size: 18px;
}

.order-items {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.order-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px;
  background: white;
  border-radius: 8px;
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

.order-summary {
  flex: 1;
  min-width: 250px;
  background: #f9f9f9;
  padding: 20px;
  border-radius: 12px;
  height: fit-content;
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
</style>