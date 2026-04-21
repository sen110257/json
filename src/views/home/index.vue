<template>
  <div class="page-container home-page">
    <div class="top-nav-bar">
      <div class="nav-left">
        <van-icon name="location-o" size="18" color="#fff" />
        <span class="location-text">深圳</span>
      </div>
      <div class="search-bar" @click="goToSearch">
        <van-icon name="search" size="16" color="#999" />
        <span class="search-placeholder">搜索商品</span>
      </div>
      <div class="nav-right">
        <van-icon name="message-o" size="20" color="#fff" />
      </div>
    </div>

    <div class="page-content" style="padding-top: 50px;">
      <van-swipe 
        class="banner-swipe" 
        :autoplay="3000" 
        indicator-color="white"
        :show-indicators="true"
        :loop="true"
      >
        <van-swipe-item v-for="banner in banners" :key="banner.id">
          <img :src="banner.image" class="banner-image" @click="goTo(banner.link)" />
        </van-swipe-item>
      </van-swipe>

      <div class="category-section">
        <van-grid :column-num="5" class="category-grid" square>
          <van-grid-item
            v-for="category in categories"
            :key="category.id"
            :icon="category.icon"
            :text="category.name"
            @click="goToCategory(category.id)"
          />
        </van-grid>
      </div>

      <div class="section-wrapper">
        <div class="section-header flex-between">
          <div class="header-left">
            <span class="section-dot"></span>
            <span class="section-title">为你推荐</span>
          </div>
          <van-icon name="arrow" size="14" color="#999" />
        </div>

        <div class="product-container">
          <div
            class="featured-product"
            v-if="featuredProduct"
            @click="goToDetail(featuredProduct.id)"
          >
            <img :src="featuredProduct.image" class="featured-image" />
            <div class="featured-info">
              <p class="featured-name text-ellipsis">{{ featuredProduct.name }}</p>
              <div class="featured-price-wrap">
                <span class="featured-price">¥{{ featuredProduct.price }}</span>
                <span class="featured-original">¥{{ featuredProduct.originalPrice }}</span>
              </div>
              <div class="featured-sales">
                已售{{ featuredProduct.sales }}件
              </div>
            </div>
          </div>

          <div class="grid-products">
            <div
              class="grid-product-item"
              v-for="product in gridProducts"
              :key="product.id"
              @click="goToDetail(product.id)"
            >
              <img :src="product.image" class="grid-product-image" />
              <div class="grid-product-info">
                <p class="grid-product-name text-ellipsis-2">{{ product.name }}</p>
                <div class="grid-product-price-wrap">
                  <span class="grid-product-price">¥{{ product.price }}</span>
                </div>
                <div class="grid-product-sales">
                  已售{{ product.sales }}件
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="section-wrapper" v-if="moreProducts.length > 0">
        <div class="section-header flex-between">
          <div class="header-left">
            <span class="section-dot"></span>
            <span class="section-title">更多好物</span>
          </div>
          <van-icon name="arrow" size="14" color="#999" />
        </div>

        <div class="double-products">
          <div
            class="double-product-item"
            v-for="product in moreProducts"
            :key="product.id"
            @click="goToDetail(product.id)"
          >
            <img :src="product.image" class="double-product-image" />
            <div class="double-product-info">
              <p class="double-product-name text-ellipsis-2">{{ product.name }}</p>
              <div class="double-product-price-wrap">
                <span class="double-product-price">¥{{ product.price }}</span>
                <span class="double-product-original">¥{{ product.originalPrice }}</span>
              </div>
              <div class="double-product-sales">
                已售{{ product.sales }}件
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="bottom-spacer"></div>
    <Tabbar />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import Tabbar from '@/components/Tabbar.vue'
import { mockBanners, mockCategories, mockProducts } from '@/mock/data'

const router = useRouter()

const banners = ref([])
const categories = ref([])
const products = ref([])

const featuredProduct = computed(() => products.value[0] || null)

const gridProducts = computed(() => {
  return products.value.slice(1, 3)
})

const moreProducts = computed(() => {
  return products.value.slice(3)
})

function loadData() {
  banners.value = mockBanners
  categories.value = mockCategories.slice(0, 5)
  products.value = mockProducts
}

function goTo(link) {
  router.push(link)
}

function goToSearch() {
  router.push('/search')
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
  min-height: 100vh;
}

.top-nav-bar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  height: 50px;
  background: linear-gradient(135deg, #ff5000 0%, #ff9800 100%);
  display: flex;
  align-items: center;
  padding: 0 12px;
}

.nav-left {
  display: flex;
  align-items: center;
  margin-right: 12px;
}

.location-text {
  margin-left: 4px;
  font-size: 14px;
  color: #fff;
}

.search-bar {
  flex: 1;
  height: 32px;
  background-color: #fff;
  border-radius: 16px;
  display: flex;
  align-items: center;
  padding: 0 12px;
}

.search-placeholder {
  margin-left: 6px;
  font-size: 14px;
  color: #999;
}

.nav-right {
  margin-left: 12px;
}

.banner-swipe {
  height: 160px;
  margin: 12px;
  border-radius: 12px;
  overflow: hidden;
}

.banner-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.category-section {
  background-color: #fff;
  margin: 0 12px 12px;
  border-radius: 12px;
  padding: 12px 0;
}

.category-grid {
  background-color: transparent;
}

.section-wrapper {
  background-color: #fff;
  margin: 0 12px 12px;
  border-radius: 12px;
  overflow: hidden;
}

.section-header {
  padding: 14px 16px;
  display: flex;
  align-items: center;
}

.header-left {
  display: flex;
  align-items: center;
}

.section-dot {
  width: 4px;
  height: 16px;
  background: linear-gradient(180deg, #ff5000 0%, #ff9800 100%);
  border-radius: 2px;
  margin-right: 8px;
}

.section-title {
  font-size: 15px;
  font-weight: bold;
  color: #333;
}

.product-container {
  padding: 0 12px 12px;
}

.featured-product {
  display: flex;
  padding: 12px;
  background-color: #fafafa;
  border-radius: 8px;
  margin-bottom: 12px;
  min-width: 0;
}

.featured-image {
  width: 120px;
  height: 120px;
  border-radius: 8px;
  object-fit: cover;
  flex-shrink: 0;
}

.featured-info {
  margin-left: 12px;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-width: 0;
}

.featured-name {
  font-size: 14px;
  color: #333;
  line-height: 1.5;
  height: 42px;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  word-break: break-all;
}

.featured-price-wrap {
  display: flex;
  align-items: baseline;
}

.featured-price {
  font-size: 18px;
  font-weight: bold;
  color: #ff5000;
}

.featured-original {
  font-size: 12px;
  color: #999;
  text-decoration: line-through;
  margin-left: 6px;
}

.featured-sales {
  font-size: 12px;
  color: #999;
}

.grid-products {
  display: flex;
  gap: 12px;
}

.grid-product-item {
  flex: 1;
  background-color: #fafafa;
  border-radius: 8px;
  overflow: hidden;
  min-width: 0;
}

.grid-product-image {
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
}

.grid-product-info {
  padding: 8px;
  min-width: 0;
}

.grid-product-name {
  font-size: 12px;
  color: #333;
  line-height: 1.4;
  height: 34px;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  word-break: break-all;
}

.grid-product-price-wrap {
  margin-top: 4px;
}

.grid-product-price {
  font-size: 14px;
  font-weight: bold;
  color: #ff5000;
}

.grid-product-sales {
  font-size: 11px;
  color: #999;
  margin-top: 2px;
}

.double-products {
  display: flex;
  flex-wrap: wrap;
  padding: 0 12px 12px;
  gap: 12px;
}

.double-product-item {
  width: calc(50% - 6px);
  background-color: #fafafa;
  border-radius: 8px;
  overflow: hidden;
  min-width: 0;
}

.double-product-image {
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
}

.double-product-info {
  padding: 8px;
  min-width: 0;
}

.double-product-name {
  font-size: 12px;
  color: #333;
  line-height: 1.4;
  height: 34px;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  word-break: break-all;
}

.double-product-price-wrap {
  margin-top: 4px;
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
}

.double-product-price {
  font-size: 14px;
  font-weight: bold;
  color: #ff5000;
}

.double-product-original {
  font-size: 11px;
  color: #999;
  text-decoration: line-through;
  margin-left: 4px;
}

.double-product-sales {
  font-size: 11px;
  color: #999;
  margin-top: 2px;
}

.bottom-spacer {
  height: 60px;
}

.flex-between {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.text-ellipsis {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.text-ellipsis-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
