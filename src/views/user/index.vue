<template>
  <div class="page-container user-page">
    <van-nav-bar title="我的" fixed />

    <div class="page-content" style="padding-top: 46px; padding-bottom: 50px;">
      <div class="user-header">
        <img :src="userInfo?.avatar" class="user-avatar" />
        <div class="user-info">
          <div class="user-name">{{ userInfo?.username }}</div>
          <div class="user-level">{{ userInfo?.level }}</div>
        </div>
        <van-icon name="arrow" size="16" color="#fff" />
      </div>

      <div class="order-card">
        <div class="order-header flex-between">
          <span class="order-title">我的订单</span>
          <span class="order-all" @click="goToOrderList('all')">
            全部订单
            <van-icon name="arrow" size="12" />
          </span>
        </div>
        <van-grid :column-num="5" class="order-grid">
          <van-grid-item @click="goToOrderList('pending_payment')">
            <van-icon name="pending-payment" size="24" color="#333" />
            <span class="grid-text">待付款</span>
          </van-grid-item>
          <van-grid-item @click="goToOrderList('pending_ship')">
            <van-icon name="pending-deliver" size="24" color="#333" />
            <span class="grid-text">待发货</span>
          </van-grid-item>
          <van-grid-item @click="goToOrderList('pending_receive')">
            <van-icon name="pending-receive" size="24" color="#333" />
            <span class="grid-text">待收货</span>
          </van-grid-item>
          <van-grid-item @click="goToOrderList('completed')">
            <van-icon name="completed" size="24" color="#333" />
            <span class="grid-text">已完成</span>
          </van-grid-item>
          <van-grid-item @click="goToAddressList">
            <van-icon name="location-o" size="24" color="#333" />
            <span class="grid-text">地址</span>
          </van-grid-item>
        </van-grid>
      </div>

      <van-cell-group inset class="menu-group">
        <van-cell
          title="我的收藏"
          is-link
          icon="star-o"
        />
        <van-cell
          title="我的足迹"
          is-link
          icon="clock-o"
        />
        <van-cell
          title="我的优惠券"
          is-link
          icon="coupon-o"
        />
        <van-cell
          title="收货地址"
          is-link
          icon="location-o"
          @click="goToAddressList"
        />
      </van-cell-group>

      <van-cell-group inset class="menu-group">
        <van-cell
          title="客服中心"
          is-link
          icon="service-o"
        />
        <van-cell
          title="帮助中心"
          is-link
          icon="question-o"
        />
        <van-cell
          title="关于我们"
          is-link
          icon="info-o"
        />
      </van-cell-group>
    </div>

    <Tabbar />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import Tabbar from '@/components/Tabbar.vue'
import { useUserStore } from '@/stores/user'

const router = useRouter()
const userStore = useUserStore()

const userInfo = computed(() => userStore.userInfo)

function goToOrderList(status) {
  router.push({
    path: '/order/list',
    query: { status }
  })
}

function goToAddressList() {
  router.push('/address/list')
}
</script>

<style scoped lang="less">
.user-page {
  background-color: #f5f5f5;
  min-height: 100vh;
}

.user-header {
  background: linear-gradient(135deg, #ff5000 0%, #ff9800 100%);
  padding: 20px 16px;
  display: flex;
  align-items: center;
}

.user-avatar {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  border: 2px solid rgba(255, 255, 255, 0.3);
}

.user-info {
  flex: 1;
  margin-left: 12px;
}

.user-name {
  font-size: 18px;
  font-weight: bold;
  color: #fff;
}

.user-level {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.8);
  margin-top: 4px;
}

.order-card {
  background-color: #fff;
  margin: 12px;
  border-radius: 8px;
  padding: 12px 0;
}

.order-header {
  padding: 0 16px 12px;
  border-bottom: 1px solid #f5f5f5;
}

.order-title {
  font-size: 15px;
  font-weight: bold;
  color: #333;
}

.order-all {
  font-size: 13px;
  color: #666;
  display: flex;
  align-items: center;
}

.order-grid {
  padding-top: 12px;
}

.grid-text {
  font-size: 12px;
  color: #333;
  margin-top: 6px;
}

.menu-group {
  margin-top: 12px;
}
</style>
