<template>
  <van-tabbar v-model="active" route>
    <van-tabbar-item to="/home" icon="home-o">首页</van-tabbar-item>
    <van-tabbar-item to="/category" icon="apps-o">分类</van-tabbar-item>
    <van-tabbar-item to="/cart" icon="shopping-cart-o" :badge="cartTotalCount">
      购物车
    </van-tabbar-item>
    <van-tabbar-item to="/user" icon="user-o">我的</van-tabbar-item>
  </van-tabbar>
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

<style scoped>
</style>
