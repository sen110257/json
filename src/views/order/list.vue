<template>
  <div class="page-container order-list-page">
    <van-nav-bar
      title="订单列表"
      fixed
      left-arrow
      @click-left="goBack"
    />

    <van-tabs v-model:active="activeTab" sticky offset-top="46">
      <van-tab title="全部" name="all" />
      <van-tab title="待付款" name="pending_payment" />
      <van-tab title="待发货" name="pending_ship" />
      <van-tab title="待收货" name="pending_receive" />
      <van-tab title="已完成" name="completed" />
    </van-tabs>

    <div class="order-list" v-if="currentOrders.length > 0">
      <div
        class="order-card"
        v-for="order in currentOrders"
        :key="order.id"
        @click="goToDetail(order.id)"
      >
        <div class="order-header">
          <span class="order-no">订单号: {{ order.orderNo }}</span>
          <span class="order-status" :class="order.status">{{ order.statusText }}</span>
        </div>
        
        <div class="order-goods">
          <div
            class="goods-item"
            v-for="item in order.items"
            :key="item.id"
          >
            <img :src="item.image" class="goods-image" />
            <div class="goods-info">
              <p class="goods-name text-ellipsis-2">{{ item.name }}</p>
              <div class="goods-bottom">
                <span class="goods-price">¥{{ item.price }}</span>
                <span class="goods-count">x{{ item.quantity }}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="order-footer">
          <span class="order-count">共{{ order.items.length }}件商品</span>
          <span class="order-amount">
            合计: <span class="amount-text">¥{{ order.totalAmount }}</span>
          </span>
        </div>

        <div class="order-actions" v-if="order.status !== 'completed' && order.status !== 'cancelled'">
          <template v-if="order.status === 'pending_payment'">
            <van-button size="small" plain @click.stop="cancelOrder(order.id)">取消订单</van-button>
            <van-button size="small" type="danger" @click.stop="payOrder(order.id)">去付款</van-button>
          </template>
          <template v-else-if="order.status === 'pending_receive'">
            <van-button size="small" plain @click.stop="goToLogistics(order.id)">查看物流</van-button>
            <van-button size="small" type="primary" @click.stop="receiveOrder(order.id)">确认收货</van-button>
          </template>
          <template v-else-if="order.status === 'pending_ship'">
            <van-button size="small" plain>提醒发货</van-button>
          </template>
        </div>
      </div>
    </div>

    <div class="empty-state" v-else>
      <van-empty description="暂无订单" />
      <van-button type="primary" @click="goToHome">去逛逛</van-button>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { showConfirmDialog, showToast } from 'vant'
import { useOrderStore } from '@/stores/order'

const route = useRoute()
const router = useRouter()
const orderStore = useOrderStore()

const activeTab = ref(route.query.status || 'all')

const currentOrders = computed(() => {
  return orderStore.getOrders(activeTab.value)
})

function goBack() {
  router.back()
}

function goToHome() {
  router.push('/home')
}

function goToDetail(orderId) {
  router.push('/order/detail/' + orderId)
}

function goToLogistics(orderId) {
  router.push('/logistics/' + orderId)
}

function cancelOrder(orderId) {
  showConfirmDialog({
    title: '提示',
    message: '确定取消该订单吗？'
  }).then(() => {
    orderStore.cancelOrder(orderId)
    showToast('已取消订单')
  }).catch(() => {})
}

function payOrder(orderId) {
  showConfirmDialog({
    title: '支付',
    message: '确定支付该订单吗？'
  }).then(() => {
    orderStore.payOrder(orderId)
    showToast('支付成功')
  }).catch(() => {})
}

function receiveOrder(orderId) {
  showConfirmDialog({
    title: '提示',
    message: '确定已收到商品吗？'
  }).then(() => {
    orderStore.receiveOrder(orderId)
    showToast('确认收货成功')
  }).catch(() => {})
}

onMounted(() => {
  if (route.query.status) {
    activeTab.value = route.query.status
  }
})
</script>

<style scoped lang="less">
.order-list-page {
  background-color: #f5f5f5;
  min-height: 100vh;
}

.order-list {
  padding: 12px;
}

.order-card {
  background-color: #fff;
  border-radius: 8px;
  margin-bottom: 12px;
  overflow: hidden;
}

.order-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  border-bottom: 1px solid #f5f5f5;
}

.order-no {
  font-size: 13px;
  color: #666;
}

.order-status {
  font-size: 14px;
  font-weight: bold;
}

.order-status.pending_payment {
  color: #ff9800;
}

.order-status.pending_ship {
  color: #2196f3;
}

.order-status.pending_receive {
  color: #4caf50;
}

.order-status.completed {
  color: #999;
}

.order-status.cancelled {
  color: #999;
}

.order-goods {
  padding: 12px 16px;
}

.goods-item {
  display: flex;
  padding: 8px 0;
}

.goods-image {
  width: 70px;
  height: 70px;
  border-radius: 6px;
  object-fit: cover;
}

.goods-info {
  flex: 1;
  margin-left: 12px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.goods-name {
  font-size: 13px;
  color: #333;
  line-height: 1.5;
}

.goods-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.goods-price {
  font-size: 14px;
  font-weight: bold;
  color: #ff5000;
}

.goods-count {
  font-size: 13px;
  color: #999;
}

.order-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  border-top: 1px solid #f5f5f5;
}

.order-count {
  font-size: 13px;
  color: #666;
}

.order-amount {
  font-size: 13px;
  color: #333;
}

.amount-text {
  font-size: 16px;
  font-weight: bold;
  color: #ff5000;
}

.order-actions {
  display: flex;
  justify-content: flex-end;
  padding: 12px 16px;
  border-top: 1px solid #f5f5f5;
  gap: 12px;
}

.empty-state {
  text-align: center;
  padding-top: 100px;
}
</style>
