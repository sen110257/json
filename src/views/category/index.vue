<template>
  <div class="page-container category-page">
    <van-nav-bar title="商品分类" fixed />
    
    <div class="category-content" style="padding-top: 46px;">
      <van-sidebar v-model="activeCategory" class="category-sidebar">
        <van-sidebar-item
          v-for="category in categories"
          :key="category.id"
          :title="category.name"
          @click="selectCategory(category.id)"
        />
      </van-sidebar>

      <div class="category-right">
        <div class="product-grid" v-if="filteredProducts.length > 0">
          <div
            class="product-item"
            v-for="product in filteredProducts"
            :key="product.id"
            @click="goToDetail(product.id)"
          >
            <img :src="product.image" class="product-image" />
            <p class="product-name text-ellipsis">{{ product.name }}</p>
            <p class="product-price">¥{{ product.price }}</p>
          </div>
        </div>
        <div class="empty-state" v-else>
          <van-empty description="暂无商品" />
        </div>
      </div>
    </div>

    <Tabbar />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import Tabbar from '@/components/Tabbar.vue'
import { mockCategories, mockProducts } from '@/mock/data'

const router = useRouter()

const categories = ref([])
const products = ref([])
const activeCategory = ref(0)
const selectedCategoryId = ref(null)

const filteredProducts = computed(() => {
  if (!selectedCategoryId.value) {
    return products.value
  }
  return products.value.filter(item => item.categoryId === selectedCategoryId.value)
})

function loadData() {
  categories.value = mockCategories
  products.value = mockProducts
}

function selectCategory(categoryId) {
  selectedCategoryId.value = categoryId
}

function goToDetail(productId) {
  router.push('/product/' + productId)
}

onMounted(() => {
  loadData()
})
</script>

<style scoped lang="less">
.category-page {
  background-color: #fff;
  padding-bottom: 50px;
  height: 100vh;
}

.category-content {
  display: flex;
  height: calc(100vh - 50px);
}

.category-sidebar {
  width: 100px;
  height: 100%;
  overflow-y: auto;
}

.category-right {
  flex: 1;
  overflow-y: auto;
  padding: 12px;
}

.product-grid {
  display: flex;
  flex-wrap: wrap;
}

.product-item {
  width: 33.33%;
  padding: 8px;
  box-sizing: border-box;
  text-align: center;
}

.product-image {
  width: 80px;
  height: 80px;
  border-radius: 8px;
  object-fit: cover;
}

.product-name {
  font-size: 12px;
  color: #333;
  margin-top: 6px;
}

.product-price {
  font-size: 14px;
  color: #ff5000;
  font-weight: bold;
  margin-top: 4px;
}

.empty-state {
  margin-top: 100px;
}
</style>
