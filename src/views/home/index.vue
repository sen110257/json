<template>
  <div class="page-container home-page">
    <van-nav-bar title="Vue3商城" fixed>
      <template #left>
        <van-icon name="location-o" size="18" />
        <span class="location-text">深圳</span>
      </template>
      <template #right>
        <van-icon name="search" size="18" />
      </template>
    </van-nav-bar>

    <div class="page-content" style="padding-top: 46px;">
      <van-swipe class="banner-swipe" :autoplay="3000" indicator-color="white">
        <van-swipe-item v-for="banner in banners" :key="banner.id">
          <img :src="banner.image" class="banner-image" @click="goTo(banner.link)" />
        </van-swipe-item>
      </van-swipe>

      <van-grid :column-num="4" class="category-grid" square>
        <van-grid-item
          v-for="category in categories"
          :key="category.id"
          :icon="category.icon"
          :text="category.name"
          @click="goToCategory(category.id)"
        />
      </van-grid>

      <div class="section-title">
        <span class="title-text">为你推荐</span>
      </div>

      <div class="product-list">
        <div
          class="product-item"
          v-for="product in products"
          :key="product.id"
          @click="goToDetail(product.id)"
        >
          <img :src="product.image" class="product-image" />
          <div class="product-info">
            <p class="product-name text-ellipsis-2">{{ product.name }}</p>
            <div class="product-price-wrap">
              <span class="product-price">¥{{ product.price }}</span>
              <span class="product-original-price">¥{{ product.originalPrice }}</span>
            </div>
            <div class="product-sales">
              已售{{ product.sales }}件
            </div>
          </div>
        </div>
      </div>
    </div>

    <Tabbar />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import Tabbar from '@/components/Tabbar.vue'
import { mockBanners, mockCategories, mockProducts } from '@/mock/data'

const router = useRouter()

const banners = ref([])
const categories = ref([])
const products = ref([])

function loadData() {
  banners.value = mockBanners
  categories.value = mockCategories
  products.value = mockProducts
}

function goTo(link) {
  router.push(link)
}

function goToCategory(categoryId) {
  router.push('/category')
}

function goToDetail(productId) {
  router.push('/product/' + productId)
}

onMounted(() => {
  loadData()
})
</script>

<style scoped lang="less">
.home-page {
  background-color: #f5f5f5;
  padding-bottom: 50px;
}

.location-text {
  margin-left: 4px;
  font-size: 14px;
}

.banner-swipe {
  height: 160px;
}

.banner-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.category-grid {
  background-color: #fff;
}

.section-title {
  padding: 16px;
  background-color: #fff;
  margin-top: 8px;
}

.title-text {
  font-size: 16px;
  font-weight: bold;
  color: #333;
}

.product-list {
  display: flex;
  flex-wrap: wrap;
  padding: 8px;
  background-color: #f5f5f5;
}

.product-item {
  width: 50%;
  padding: 8px;
  box-sizing: border-box;
}

.product-image {
  width: 100%;
  aspect-ratio: 1;
  border-radius: 8px;
  object-fit: cover;
}

.product-info {
  padding: 8px 4px;
}

.product-name {
  font-size: 13px;
  color: #333;
  line-height: 1.4;
  height: 36px;
}

.product-price-wrap {
  margin-top: 6px;
  display: flex;
  align-items: baseline;
}

.product-price {
  font-size: 16px;
  font-weight: bold;
  color: #ff5000;
}

.product-original-price {
  font-size: 12px;
  color: #999;
  text-decoration: line-through;
  margin-left: 6px;
}

.product-sales {
  font-size: 11px;
  color: #999;
  margin-top: 4px;
}
</style>
