<template>
  <div class="tabbar-container">
    <van-tabbar v-model="active" route>
      <van-tabbar-item to="/home" icon="home-o" class="tabbar-item">
        <span class="tabbar-text">首页</span>
      </van-tabbar-item>
      <van-tabbar-item to="/category" icon="apps-o" class="tabbar-item">
        <span class="tabbar-text">分类</span>
      </van-tabbar-item>
      <van-tabbar-item to="/cart" icon="shopping-cart-o" :badge="cartTotalCount" class="tabbar-item">
        <span class="tabbar-text">购物车</span>
      </van-tabbar-item>
      <van-tabbar-item to="/user" icon="user-o" class="tabbar-item">
        <span class="tabbar-text">我的</span>
      </van-tabbar-item>
    </van-tabbar>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useCartStore } from '@/stores/cart'

const route = useRoute()
const cartStore = useCartStore()

const active = computed(() => {
  const path = route.path
  if (path === '/home') return 0
  if (path === '/category') return 1
  if (path === '/cart') return 2
  if (path === '/user') return 3
  return 0
})

const cartTotalCount = computed(() => {
  return cartStore.totalCount > 0 ? cartStore.totalCount : ''
})
</script>

<style scoped lang="less">
.tabbar-container {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 100;
  background-color: #fff;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.05);
}

:deep(.van-tabbar) {
  height: 56px;
  padding: 4px 0;
  background-color: #fff;
  border: none;
  display: flex;
  width: 100%;
}

:deep(.van-tabbar-item) {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 0;
  width: 25%;
  max-width: 25%;
  flex: none;
  position: relative;
  box-sizing: border-box;
}

:deep(.van-tabbar-item__icon) {
  font-size: 22px;
  margin-bottom: 2px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.tabbar-text {
  font-size: 11px;
  line-height: 1.2;
  text-align: center;
}

:deep(.van-tabbar-item--active) {
  .van-tabbar-item__icon,
  .tabbar-text {
    color: #ff5000;
  }
}

:deep(.van-badge) {
  position: absolute;
  top: -4px;
  right: calc(50% - 16px);
  transform: scale(0.8);
}
</style>
